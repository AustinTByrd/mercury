"use client"

import * as React from "react"

import { Button } from "@/components/ui/button"

/** Still until pressed. A live canvas would catch the page's scroll. */
export function ImageCanvasPreview() {
  const [live, setLive] = React.useState(false)
  const frame = React.useRef<HTMLIFrameElement>(null)

  return (
    <div className="relative h-[600px] overflow-hidden rounded-xl border border-border">
      <iframe
        className="size-[125%] max-w-none origin-top-left scale-80 bg-background"
        inert={!live}
        ref={frame}
        src="/preview/image-canvas"
        title="Image canvas template"
      />
      {live ? null : (
        <div className="absolute inset-0 grid place-items-center">
          <Button
            onClick={() => {
              setLive(true)
              requestAnimationFrame(() => frame.current?.focus())
            }}
            variant="primary"
          >
            Try it here
          </Button>
        </div>
      )}
    </div>
  )
}
