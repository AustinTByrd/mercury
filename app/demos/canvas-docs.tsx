"use client"

import { PlaygroundFigure } from "@/components/site/playground"
import { Canvas, CanvasPlane } from "@/components/ui/canvas"
import { CanvasCorner, CanvasZoom } from "@/components/ui/canvas-shell"
import { Image } from "@/components/ui/image"
import { DOCS_PAINTINGS } from "@/lib/docs-paintings"

const PLACES = [
  { x: -120, y: -110, width: 240 },
  { x: 150, y: -60, width: 260 },
  { x: -330, y: -150, width: 180 },
  { x: -400, y: 120, width: 250 },
  { x: -120, y: 100, width: 220 },
  { x: 130, y: 150, width: 240 },
]

const code = `<Canvas className="h-96" label="Paintings" scroll={false}>
  <CanvasPlane>
    <div className="absolute" style={{ width: 260, transform: "translate(150px, -60px)" }}>
      <Image alt="The Birth of Venus" className="rounded-lg" src="/birth-of-venus.webp" />
    </div>
  </CanvasPlane>
  <CanvasCorner at="bottom-right">
    <CanvasZoom />
  </CanvasCorner>
</Canvas>`

export function CanvasDemo() {
  return (
    <PlaygroundFigure code={code}>
      <Canvas className="h-96 w-full" label="Paintings" scroll={false}>
        <CanvasPlane>
          {DOCS_PAINTINGS.map((painting, index) => {
            const { x, y, width } = PLACES[index]
            return (
              <div
                className="absolute"
                key={painting.id}
                style={{ width, transform: `translate(${x}px, ${y}px)` }}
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
            )
          })}
        </CanvasPlane>
        <CanvasCorner at="bottom-right">
          <CanvasZoom />
        </CanvasCorner>
      </Canvas>
    </PlaygroundFigure>
  )
}
