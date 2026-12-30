"use client"

import * as React from "react"
import { flushSync } from "react-dom"

import {
  Canvas,
  canvasBounds,
  CanvasPlane,
  useCanvas,
  useCanvasValue,
  type CanvasState,
} from "@/components/ui/canvas"
import { Image } from "@/components/ui/image"
import {
  createLightboxHandle,
  Lightbox,
  LightboxGallery,
  LightboxTrigger,
} from "@/components/ui/lightbox"

import type { CanvasImage } from "./data"
import { createLayout, type Direction, type Tile } from "./layout"

/** On a phone, two columns fit. */
const columnWidthFor = (state: CanvasState) => (state.width < 640 ? 176 : 280)
/** Images load this far outside the view, so they are ready when they arrive. */
const OVERSCAN = 240
const SNAP = 120

const DIRECTIONS: Record<string, Direction | undefined> = {
  ArrowUp: "up",
  ArrowDown: "down",
  ArrowLeft: "left",
  ArrowRight: "right",
}

/** The area to draw, in steps, so small moves do not render again. */
function readArea(state: CanvasState) {
  const view = canvasBounds(state)
  const left = Math.floor((view.x - OVERSCAN) / SNAP) * SNAP
  const top = Math.floor((view.y - OVERSCAN) / SNAP) * SNAP
  const right = Math.ceil((view.x + view.width + OVERSCAN) / SNAP) * SNAP
  const bottom = Math.ceil((view.y + view.height + OVERSCAN) / SNAP) * SNAP
  return [left, top, right - left, bottom - top].join(" ")
}

const center = (tile: Tile) => ({ x: tile.x + tile.width / 2, y: tile.y + tile.height / 2 })

function closest(tiles: Tile[], area: string) {
  const [x, y, width, height] = area.split(" ").map(Number)
  let best = { key: "", distance: Infinity }
  for (const tile of tiles) {
    const from = center(tile)
    const distance = Math.hypot(from.x - x - width / 2, from.y - y - height / 2)
    if (distance < best.distance) best = { key: tile.key, distance }
  }
  return best.key
}

type LightboxHandle = ReturnType<typeof createLightboxHandle>

const TileButton = React.memo(
  function TileButton({
    tile,
    image,
    handle,
    tabbable,
    sharp,
    onFocus,
    onMove,
    onPress,
  }: {
    tile: Tile
    image: CanvasImage
    handle: LightboxHandle
    tabbable: boolean
    /** Zoomed in far enough to need the full size. */
    sharp: boolean
    onFocus: (tile: Tile, byKeyboard: boolean) => void
    onMove: (tile: Tile, direction: Direction) => void
    onPress: (tile: Tile) => void
  }) {
    return (
      <div
        className="absolute top-0 left-0 rounded-lg has-focus-visible:outline-2 has-focus-visible:outline-offset-3 has-focus-visible:outline-foreground"
        style={{
          width: tile.width,
          height: tile.height,
          transform: `translate(${tile.x}px, ${tile.y}px)`,
        }}
      >
        <LightboxTrigger
          className="size-full"
          data-tile={tile.key}
          handle={handle}
          index={tile.image}
          onFocus={(event) => onFocus(tile, event.currentTarget.matches(":focus-visible"))}
          onKeyDown={(event) => {
            const direction = DIRECTIONS[event.key]
            // With Shift, the canvas moves instead.
            if (!direction || event.shiftKey) return
            event.preventDefault()
            onMove(tile, direction)
          }}
          onPointerDown={() => onPress(tile)}
          tabIndex={tabbable ? 0 : -1}
        >
          {({ imageRef }) => (
            <Image
              alt={image.alt}
              bordered={false}
              className="size-full"
              draggable={false}
              loading="eager"
              lowSrc={image.lowSrc}
              ref={imageRef}
              sizes={`${sharp ? tile.width * 2 : tile.width / 2}px`}
              src={image.thumb}
              srcSet={`${image.thumb} ${image.thumbWidth}w, ${image.src} ${image.width}w`}
            />
          )}
        </LightboxTrigger>
      </div>
    )
  },
  (before, after) =>
    before.tile.key === after.tile.key &&
    before.tile.width === after.tile.width &&
    before.image === after.image &&
    before.handle === after.handle &&
    before.tabbable === after.tabbable &&
    before.sharp === after.sharp &&
    before.onFocus === after.onFocus
)

function Tiles({ images, label }: { images: CanvasImage[]; label: string }) {
  const canvas = useCanvas()
  const ref = React.useRef<HTMLDivElement>(null)
  const columnWidth = useCanvasValue(columnWidthFor)
  const layout = React.useMemo(() => createLayout(images, { columnWidth }), [columnWidth, images])
  const area = useCanvasValue(readArea)
  const sharp = useCanvasValue((state) => state.zoom > 1)
  const [{ column, row }, setCurrent] = React.useState({ column: 0, row: 0 })
  const current = layout.tileAt(column, row)
  // An image can be on screen twice, and Lightbox closes onto one trigger per
  // image. The current tile gets the real handle and other copies get a spare.
  const [handle] = React.useState(createLightboxHandle)
  const [spare] = React.useState(createLightboxHandle)

  const tiles = React.useMemo(() => {
    const [x, y, width, height] = area.split(" ").map(Number)
    return layout.tilesIn({ x, y, width, height })
  }, [area, layout])

  const inView = tiles.some((tile) => tile.key === current.key)
  // Focus stays on the current tile, so it stays mounted out of view.
  const shown = inView ? tiles : [...tiles, current]
  // After the current tile is dragged away, Tab enters at the middle of the view.
  const tabStop = inView ? current.key : closest(tiles, area)

  const owners = new Map([[current.image, current.key]])
  for (const tile of tiles) if (!owners.has(tile.image)) owners.set(tile.image, tile.key)

  const onFocus = React.useCallback(
    (tile: Tile, byKeyboard: boolean) => {
      setCurrent(tile)
      if (byKeyboard) canvas.reveal(tile, { margin: 64, smooth: true })
    },
    [canvas]
  )

  const onMove = React.useCallback(
    (tile: Tile, direction: Direction) => {
      const next = layout.neighbor(tile, direction)
      // It may not be on the page yet, and focus needs it there.
      flushSync(() => setCurrent(next))
      ref.current
        ?.querySelector<HTMLElement>(`[data-tile="${next.key}"]`)
        ?.focus({ preventScroll: true })
    },
    [layout]
  )

  return (
    <>
      <CanvasPlane>
        <div ref={ref}>
          {shown.map((tile) => (
            <TileButton
              handle={owners.get(tile.image) === tile.key ? handle : spare}
              image={images[tile.image]}
              key={tile.key}
              onFocus={onFocus}
              onMove={onMove}
              onPress={setCurrent}
              sharp={sharp}
              tabbable={tile.key === tabStop}
              tile={tile}
            />
          ))}
        </div>
      </CanvasPlane>
      {/* Beside the tiles, not around them: inside it they would ignore the handle. */}
      <Lightbox
        handle={handle}
        loop
        onValueChange={(index) => {
          if (index === current.image) return
          // The canvas follows behind the viewer, so closing lands on this image.
          const { x, y, zoom } = canvas.getState()
          const next = layout.nearest(index, { x: -x / zoom, y: -y / zoom })
          setCurrent(next)
          canvas.centerOn(center(next))
        }}
      >
        <LightboxGallery aria-label={label} items={images} />
      </Lightbox>
    </>
  )
}

/** Images that repeat in every direction. Press one to open it. Children float over them. */
export function ImageWall({
  images,
  label,
  children,
}: {
  images: CanvasImage[]
  /** Names the wall for screen readers. */
  label: string
  children?: React.ReactNode
}) {
  return (
    <Canvas className="size-full" label={label} tabIndex={-1}>
      <Tiles images={images} label={label} />
      {children}
    </Canvas>
  )
}
