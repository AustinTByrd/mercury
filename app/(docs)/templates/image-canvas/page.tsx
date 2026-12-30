import type { Metadata } from "next"
import Link from "next/link"

import { ImageCanvasPreview } from "@/app/demos/image-canvas-docs"
import {
  DocsArticle,
  DocsProse,
  DocsSection,
  DocsTable,
} from "@/components/site/docs-article"
import { getCatalogItem, installCommand } from "@/lib/catalog"

export const metadata: Metadata = {
  title: "Image canvas — Mercury",
  description:
    "A full screen of images that repeats in every direction, and opens each one in Lightbox.",
}

const toc = [
  { id: "overview", title: "Overview" },
  { id: "preview", title: "Preview" },
  { id: "repeating", title: "How it repeats" },
  { id: "your-images", title: "Your images" },
  { id: "keyboard", title: "Keyboard" },
]

export default function ImageCanvasTemplatePage() {
  const item = getCatalogItem("image-canvas")
  if (!item) return null

  return (
    <DocsArticle
      install={installCommand(item.slug)}
      lede={item.description}
      title={item.title}
      toc={toc}
      wide
    >
      <DocsSection id="preview" title="Preview">
        <DocsProse>
          Drag, scroll, or pinch, and press a painting to open it.{" "}
          <Link href="/preview/image-canvas">Open it full screen</Link>.
        </DocsProse>
        <ImageCanvasPreview />
      </DocsSection>

      <DocsSection id="repeating" title="How it repeats">
        <DocsProse>
          Every column is the same list of images, starting further along than the
          column before it. Copies stay far apart, and only the images near the
          view are on the page, so it can go on forever.
        </DocsProse>
        <DocsProse>
          If you move to another image in{" "}
          <Link href="/component/lightbox">Lightbox</Link>, the canvas follows, and
          closing lands on the one you were looking at.
        </DocsProse>
      </DocsSection>

      <DocsSection id="your-images" title="Your images">
        <DocsProse>
          The command adds a page at <code>/gallery</code> and its parts in{" "}
          <code>components/image-canvas</code>. The sample paintings load from this
          site and are in the public domain. Replace them before you ship.
        </DocsProse>
        <DocsTable
          headers={["File", "What to change"]}
          rows={[
            [<code key="f">data.ts</code>, "The images. Each needs its real width and height, and a small version around 480px"],
            [<code key="f">image-canvas.tsx</code>, "The column width, and what pressing an image does"],
            [<code key="f">layout.ts</code>, "The space between images, and how they repeat"],
          ]}
        />
        <DocsProse>
          With about 20 images or more, copies rarely share a screen. To place
          things yourself instead, use <Link href="/component/canvas">Canvas</Link>.
        </DocsProse>
      </DocsSection>

      <DocsSection id="keyboard" title="Keyboard">
        <DocsTable
          headers={["Key", "What it does"]}
          rows={[
            ["Arrow keys", "Move to the next image in that direction"],
            ["Shift with arrow keys", "Move the canvas"],
            ["Enter", "Open the image"],
            ["Escape", "Close it and return to the canvas"],
            ["Plus, minus, 0", "Zoom in, zoom out, back to 100%"],
          ]}
        />
      </DocsSection>
    </DocsArticle>
  )
}
