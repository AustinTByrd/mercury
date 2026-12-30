"use client"

import * as React from "react"
import {
  CalendarIcon,
  ChevronDownIcon,
  FunnelIcon,
  RectangleGroupIcon,
  ScaleIcon,
} from "@heroicons/react/16/solid"

import { useMercury } from "@/components/mercury-provider"
import { Button } from "@/components/ui/button"
import {
  Canvas,
  CANVAS_ZOOM_STEP,
  CanvasPlane,
  useCanvas,
  useCanvasValue,
} from "@/components/ui/canvas"
import {
  CanvasBar,
  CanvasButton,
  CanvasCorner,
  CanvasFullscreen,
  CanvasZoom,
} from "@/components/ui/canvas-shell"
import { Empty } from "@/components/ui/empty"
import { Image } from "@/components/ui/image"
import {
  Menu,
  MenuContent,
  MenuItem,
  MenuRadioGroup,
  MenuRadioItem,
  MenuSeparator,
  MenuTrigger,
} from "@/components/ui/menu"

import {
  arrange,
  neighbor,
  SCALE,
  type Arrangement,
  type Board as BoardLayout,
  type Direction,
  type Place,
} from "./arrange"
import { subjectLabel, SUBJECTS, type Subject, type Work } from "./data"

export type SubjectFilter = Subject | "all"

const ARRANGEMENTS: { value: Arrangement; label: string; icon: React.ReactNode }[] = [
  { value: "year", label: "By year", icon: <CalendarIcon /> },
  { value: "subject", label: "By subject", icon: <RectangleGroupIcon /> },
  { value: "size", label: "True size", icon: <ScaleIcon /> },
]

const DIRECTIONS: Record<string, Direction | undefined> = {
  ArrowUp: "up",
  ArrowDown: "down",
  ArrowLeft: "left",
  ArrowRight: "right",
}

/** Going to a painting smaller than this on screen zooms in until it is this wide. */
const READABLE = 240
/** Space the controls take at the top and bottom. */
const MARGIN = { top: 112, right: 40, bottom: 104, left: 40 }

function WorkButton({
  work,
  place,
  open,
  tabbable,
  detail,
  captioned,
  outline,
  onFocus,
  onMove,
  onOpen,
}: {
  work: Work
  place: Place
  open: boolean
  tabbable: boolean
  /** The zoom in steps of a quarter, for picking an image size. */
  detail: number
  /** Zoomed in far enough to read. */
  captioned: boolean
  /** Thicker as the canvas zooms out, so it looks the same on screen. */
  outline: number
  onFocus: (place: Place, byKeyboard: boolean) => void
  onMove: (place: Place, direction: Direction) => void
  onOpen: (id: string, byKeyboard: boolean) => void
}) {
  const { image } = work
  return (
    <div
      className="absolute top-0 left-0 transition-[translate,opacity] duration-(--duration-standard) ease-(--ease-standard) motion-reduce:transition-none starting:opacity-0"
      style={{ width: place.width, translate: `${place.x}px ${place.y}px` }}
    >
      <button
        aria-label={`${work.title}, ${work.artist}, ${work.date}`}
        aria-pressed={open}
        className="block w-full cursor-pointer rounded-lg outline-foreground outline-none focus-visible:outline-solid aria-pressed:outline-solid"
        data-work={work.id}
        onClick={(event) => onOpen(work.id, event.detail === 0)}
        onFocus={(event) => onFocus(place, event.currentTarget.matches(":focus-visible"))}
        onKeyDown={(event) => {
          const direction = DIRECTIONS[event.key]
          // With Shift, the canvas moves instead.
          if (!direction || event.shiftKey) return
          event.preventDefault()
          onMove(place, direction)
        }}
        style={{ outlineWidth: outline, outlineOffset: outline }}
        tabIndex={tabbable ? 0 : -1}
        type="button"
      >
        <Image
          alt=""
          className="w-full rounded-lg"
          draggable={false}
          height={image.height}
          loading="eager"
          lowSrc={image.lowSrc}
          sizes={`${Math.round(place.width * detail)}px`}
          src={image.thumb}
          srcSet={`${image.thumb} ${image.thumbWidth}w, ${image.src} ${image.width}w`}
          style={{ aspectRatio: image.width / image.height }}
          width={image.width}
        />
      </button>
      <div
        aria-hidden="true"
        className="w-full min-w-32 pt-2 text-sm transition-opacity duration-(--duration-fast) data-hidden:opacity-0"
        data-hidden={captioned ? undefined : ""}
      >
        <p className="truncate">{work.title}</p>
        <p className="truncate text-muted-foreground">{work.date}</p>
      </div>
    </div>
  )
}

function Works({
  works,
  board,
  openId,
  located,
  paneSize,
  farthest,
  onOpen,
}: {
  works: Work[]
  board: BoardLayout
  /** How far out the first look can zoom. What doesn't fit runs off the edges. */
  farthest: number
  openId: string | null
  /** Goes up each time the open work should come back into view. */
  located: number
  paneSize: number
  onOpen: (id: string, byKeyboard: boolean) => void
}) {
  const canvas = useCanvas()
  const { isMobile } = useMercury()
  const ref = React.useRef<HTMLDivElement>(null)
  const fitted = React.useRef<{ board: BoardLayout; isMobile: boolean } | null>(null)
  const wentTo = React.useRef(0)
  const [currentId, setCurrentId] = React.useState<string | null>(null)
  const detail = useCanvasValue((state) => Math.ceil(state.zoom * 4) / 4)
  const captioned = useCanvasValue((state) => state.zoom >= 0.7)
  const outline = useCanvasValue((state) => Math.max(2, Math.round(2.5 / state.zoom)))

  const places = React.useMemo(
    () => new Map(board.places.map((place) => [place.id, place])),
    [board]
  )
  const tabStop = [openId, currentId].find((id) => id && places.has(id)) ?? board.places[0]?.id
  // The pane covers the right side, except on a phone, where it covers everything.
  const right = MARGIN.right + (openId && !isMobile ? paneSize : 0)

  React.useEffect(() => {
    const first = fitted.current === null
    if (fitted.current?.board !== board || fitted.current.isMobile !== isMobile) {
      fitted.current = { board, isMobile }
      canvas.fit(board.bounds, { margin: MARGIN, minZoom: farthest, smooth: !first })
      // Too tall to fit, it starts at the top. On a phone it starts at the left as well.
      const start = isMobile ? board.bounds : { ...board.bounds, x: 0, width: 0 }
      canvas.reveal(start, { margin: MARGIN, smooth: !first })
    }
    const place = openId ? places.get(openId) : undefined
    const going = wentTo.current !== located
    wentTo.current = located
    if (!place) return
    const margin = { ...MARGIN, right }
    if (going && place.width * canvas.getState().zoom < READABLE / 2) {
      canvas.fit(place, { margin, maxZoom: READABLE / place.width, smooth: !first })
    } else {
      canvas.reveal(place, { margin, smooth: !first })
    }
  }, [board, canvas, farthest, isMobile, located, openId, places, right])

  return (
    <CanvasPlane>
      <div ref={ref}>
        {board.headings.map((heading) => (
          <h2
            className="absolute top-0 left-0 font-display text-5xl whitespace-nowrap"
            key={heading.text}
            style={{ translate: `${heading.x}px ${heading.y}px` }}
          >
            {heading.text}
          </h2>
        ))}
        {works.map((work) => {
          const place = places.get(work.id)
          if (!place) return null
          return (
            <WorkButton
              captioned={captioned}
              key={work.id}
              onFocus={(focused, byKeyboard) => {
                setCurrentId(focused.id)
                if (byKeyboard) canvas.reveal(focused, { margin: { ...MARGIN, right }, smooth: true })
              }}
              onMove={(from, direction) => {
                const next = neighbor(board.places, from, direction)
                if (!next) return
                ref.current
                  ?.querySelector<HTMLElement>(`[data-work="${next.id}"]`)
                  ?.focus({ preventScroll: true })
              }}
              onOpen={onOpen}
              open={work.id === openId}
              outline={outline}
              place={place}
              detail={detail}
              tabbable={work.id === tabStop}
              work={work}
            />
          )
        })}
      </div>
    </CanvasPlane>
  )
}

const LENGTHS = [
  { cm: 1000, label: "10 meters" },
  { cm: 100, label: "1 meter" },
  { cm: 10, label: "10 centimeters" },
]

/** How long a real distance is at the current zoom. */
function Ruler() {
  const cm = useCanvasValue(
    ({ zoom }) => LENGTHS.find((length) => length.cm * SCALE * zoom <= 200)?.cm ?? 10
  )
  const width = useCanvasValue(({ zoom }) => Math.round(cm * SCALE * zoom))
  return (
    <CanvasCorner at="bottom-left" className="bottom-20 lg:bottom-24">
      <CanvasBar>
        <div className="flex items-center gap-3 px-3.5 text-sm">
          <div className="h-2 border-x border-b border-current" style={{ width }} />
          {LENGTHS.find((length) => length.cm === cm)?.label}
        </div>
      </CanvasBar>
    </CanvasCorner>
  )
}

function SubjectMenu({
  value,
  onValueChange,
}: {
  value: SubjectFilter
  onValueChange: (value: SubjectFilter) => void
}) {
  return (
    <Menu>
      <MenuTrigger
        render={
          <CanvasButton
            end={<ChevronDownIcon />}
            icon={<FunnelIcon />}
            label={value === "all" ? "All subjects" : subjectLabel(value)}
            showLabel="wide"
          />
        }
      />
      <MenuContent align="end" side="top" sideOffset={8}>
        <MenuRadioGroup onValueChange={onValueChange} value={value}>
          <MenuRadioItem closeOnClick value="all">
            All subjects
          </MenuRadioItem>
          {SUBJECTS.map((subject) => (
            <MenuRadioItem closeOnClick key={subject.value} value={subject.value}>
              {subject.label}
            </MenuRadioItem>
          ))}
        </MenuRadioGroup>
      </MenuContent>
    </Menu>
  )
}

function ArrangeMenu({
  value,
  onValueChange,
  board,
}: {
  value: Arrangement
  onValueChange: (value: Arrangement) => void
  board: BoardLayout
}) {
  const canvas = useCanvas()
  const { isMobile } = useMercury()
  const selected = ARRANGEMENTS.find((option) => option.value === value) ?? ARRANGEMENTS[0]
  const zoom = (factor: number) => canvas.zoomBy(factor, undefined, { smooth: true })
  return (
    <Menu>
      <MenuTrigger
        render={
          <CanvasButton
            end={<ChevronDownIcon />}
            icon={selected.icon}
            label={selected.label}
            showLabel="wide"
          />
        }
      />
      <MenuContent align="end" side="top" sideOffset={8}>
        <MenuRadioGroup onValueChange={onValueChange} value={value}>
          {ARRANGEMENTS.map((option) => (
            <MenuRadioItem closeOnClick key={option.value} value={option.value}>
              {option.label}
            </MenuRadioItem>
          ))}
        </MenuRadioGroup>
        <MenuSeparator />
        <MenuItem inset onClick={() => canvas.fit(board.bounds, { margin: MARGIN, smooth: true })}>
          Show everything
        </MenuItem>
        {/* The zoom buttons don't fit on a phone, and not everyone can pinch. */}
        {isMobile ? (
          <>
            <MenuItem closeOnClick={false} inset onClick={() => zoom(CANVAS_ZOOM_STEP)}>
              Zoom in
            </MenuItem>
            <MenuItem closeOnClick={false} inset onClick={() => zoom(1 / CANVAS_ZOOM_STEP)}>
              Zoom out
            </MenuItem>
          </>
        ) : null}
      </MenuContent>
    </Menu>
  )
}

export function Board({
  works,
  subject,
  onSubjectChange,
  openId,
  located,
  paneSize,
  onOpen,
}: {
  works: Work[]
  subject: SubjectFilter
  onSubjectChange: (subject: SubjectFilter) => void
  openId: string | null
  located: number
  paneSize: number
  onOpen: (id: string, byKeyboard: boolean) => void
}) {
  const { isMobile } = useMercury()
  const [arrangement, setArrangement] = React.useState<Arrangement>("year")
  const shown = React.useMemo(
    () => works.filter((work) => subject === "all" || work.subject === subject),
    [subject, works]
  )
  const board = React.useMemo(() => arrange(shown, arrangement, SUBJECTS), [arrangement, shown])

  return (
    <Canvas
      className="size-full"
      defaultView={{ zoom: 0.6 }}
      label="Board"
      maxZoom={3}
      minZoom={0.1}
      tabIndex={-1}
    >
      <Works
        board={board}
        farthest={arrangement === "size" ? 0.25 : 0.6}
        located={located}
        onOpen={onOpen}
        openId={openId}
        paneSize={paneSize}
        works={shown}
      />
      {shown.length === 0 ? (
        <div className="absolute inset-0 grid place-items-center">
          <Empty
            actions={
              <Button
                onClick={(event) => {
                  // The button is about to go, so focus moves to the canvas.
                  event.currentTarget.closest<HTMLElement>("[data-slot=canvas]")?.focus()
                  onSubjectChange("all")
                }}
              >
                Show all subjects
              </Button>
            }
            description="Nothing in this collection has that subject."
            title="No paintings here"
          />
        </div>
      ) : null}
      {arrangement === "size" && shown.length > 0 ? <Ruler /> : null}
      <CanvasCorner at="bottom-right">
        <SubjectMenu onValueChange={onSubjectChange} value={subject} />
        <ArrangeMenu board={board} onValueChange={setArrangement} value={arrangement} />
        {isMobile ? null : (
          <>
            <CanvasZoom />
            <CanvasFullscreen />
          </>
        )}
      </CanvasCorner>
    </Canvas>
  )
}
