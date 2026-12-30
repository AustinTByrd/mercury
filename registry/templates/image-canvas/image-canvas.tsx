"use client"

import { CanvasCorner, CanvasFullscreen, CanvasZoom } from "@/components/ui/canvas-shell"
import { Empty } from "@/components/ui/empty"

import { IMAGES, type CanvasImage } from "./data"
import { ImageWall } from "./image-wall"

/** A full screen wall of images, with zoom in the corner. */
export function ImageCanvas({
  images = IMAGES,
  label = "Paintings",
}: {
  images?: CanvasImage[]
  /** The page heading, for screen readers. */
  label?: string
}) {
  return (
    <main className="h-dvh bg-background">
      <h1 className="sr-only">{label}</h1>
      {images.length > 0 ? (
        <ImageWall images={images} label={label}>
          <CanvasCorner at="bottom-right">
            <CanvasZoom />
            <CanvasFullscreen />
          </CanvasCorner>
        </ImageWall>
      ) : (
        <div className="grid h-full place-items-center">
          <Empty description="Images you add show up here." title="No images yet" />
        </div>
      )}
    </main>
  )
}
