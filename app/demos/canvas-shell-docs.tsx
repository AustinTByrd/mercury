"use client"

import * as React from "react"
import { ChevronDownIcon, MagnifyingGlassIcon, PlusIcon } from "@heroicons/react/16/solid"

import { PlaygroundFigure } from "@/components/site/playground"
import { Canvas, CanvasPlane } from "@/components/ui/canvas"
import {
  CanvasButton,
  CanvasCorner,
  CanvasShell,
  CanvasSwitcher,
  CanvasZoom,
} from "@/components/ui/canvas-shell"
import { Image } from "@/components/ui/image"
import { Menu, MenuContent, MenuItem, MenuTrigger } from "@/components/ui/menu"
import { DOCS_PAINTINGS } from "@/lib/docs-paintings"

const VIEWS = [
  { value: "board", label: "Board" },
  { value: "list", label: "List" },
] as const

const code = `<CanvasShell>
  <CanvasCorner at="top-left">
    <Menu>
      <MenuTrigger render={<CanvasButton display end={<ChevronDownIcon />} label="Paintings" />} />
      <MenuContent sideOffset={8}>…</MenuContent>
    </Menu>
  </CanvasCorner>
  <CanvasCorner at="top-right">
    <CanvasButton icon={<MagnifyingGlassIcon />} label="Search" showLabel="wide" />
    <CanvasButton icon={<PlusIcon />} label="Add painting" showLabel="never" />
  </CanvasCorner>
  <Canvas className="size-full" label="Board">
    <CanvasPlane>…</CanvasPlane>
    <CanvasCorner at="bottom-right">
      <CanvasZoom />
    </CanvasCorner>
  </Canvas>
  <CanvasCorner at="bottom-left">
    <CanvasSwitcher label="Views" onValueChange={setView} value={view} views={VIEWS} />
  </CanvasCorner>
</CanvasShell>`

export function CanvasShellDemo() {
  const [view, setView] = React.useState<(typeof VIEWS)[number]["value"]>("board")
  return (
    <PlaygroundFigure code={code}>
      <CanvasShell className="h-[30rem] w-full rounded-xl">
        <CanvasCorner at="top-left">
          <Menu>
            <MenuTrigger
              render={<CanvasButton display end={<ChevronDownIcon />} label="Paintings" />}
            />
            <MenuContent sideOffset={8}>
              <MenuItem>Paintings</MenuItem>
              <MenuItem>Drawings</MenuItem>
            </MenuContent>
          </Menu>
        </CanvasCorner>
        <CanvasCorner at="top-right">
          <CanvasButton icon={<MagnifyingGlassIcon />} label="Search" showLabel="wide" />
          <CanvasButton icon={<PlusIcon />} label="Add painting" showLabel="never" />
        </CanvasCorner>
        <Canvas className="size-full" label="Board" scroll={false}>
          <CanvasPlane>
            {DOCS_PAINTINGS.slice(0, 3).map((painting, index) => (
              <div
                className="absolute"
                key={painting.id}
                style={{ width: 200, transform: `translate(${index * 224 - 324}px, -80px)` }}
              >
                <Image
                  alt={painting.alt}
                  className="rounded-lg"
                  draggable={false}
                  height={painting.height}
                  lowSrc={painting.lowSrc}
                  src={painting.thumb}
                  style={{ aspectRatio: painting.width / painting.height }}
                  width={painting.width}
                />
              </div>
            ))}
          </CanvasPlane>
          <CanvasCorner at="bottom-right">
            <CanvasZoom />
          </CanvasCorner>
        </Canvas>
        <CanvasCorner at="bottom-left">
          <CanvasSwitcher label="Views" onValueChange={setView} value={view} views={VIEWS} />
        </CanvasCorner>
      </CanvasShell>
    </PlaygroundFigure>
  )
}
