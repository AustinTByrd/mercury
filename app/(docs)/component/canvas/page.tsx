import type { Metadata } from "next"
import Link from "next/link"

import { CanvasDemo } from "@/app/demos/canvas-docs"
import {
  DocsArticle,
  DocsProse,
  DocsSection,
  DocsTable,
} from "@/components/site/docs-article"
import { getCatalogItem, installCommand } from "@/lib/catalog"

export const metadata: Metadata = {
  title: "Canvas — Mercury",
  description:
    "A surface that moves in every direction, by drag, scroll, pinch, or arrow keys.",
}

const toc = [
  { id: "overview", title: "Overview" },
  { id: "example", title: "Example" },
  { id: "moving", title: "Moving around" },
  { id: "hooks", title: "Hooks" },
  { id: "api", title: "API" },
]

export default function CanvasPage() {
  const item = getCatalogItem("canvas")
  if (!item) return null

  return (
    <DocsArticle install={installCommand(item.slug)} lede={item.description} title={item.title} toc={toc}>
      <DocsSection id="example" title="Example">
        <DocsProse>
          Put things on <code>CanvasPlane</code> and move them into place with a
          translate. The origin starts in the center of the view. For a full
          screen of images that never ends, start from the{" "}
          <Link href="/templates/image-canvas">Image canvas</Link> template.
        </DocsProse>
        <CanvasDemo />
      </DocsSection>

      <DocsSection id="moving" title="Moving around">
        <DocsTable
          headers={["Input", "What it does"]}
          rows={[
            ["Drag", "Moves the canvas. Let go while moving and it glides to a stop"],
            ["Scroll", "Moves the canvas. With Shift, sideways"],
            ["Pinch, or Control or Command with scroll", "Zooms around the pointer"],
            ["Arrow keys", "Move the canvas. With Shift, farther"],
            ["Plus, minus, 0", "Zoom in, zoom out, back to 100%"],
          ]}
        />
        <DocsProse>
          Letting go of a drag never clicks what was under it. Reduced motion
          turns off the glide and jumps instead of easing.
        </DocsProse>
      </DocsSection>

      <DocsSection id="hooks" title="Hooks">
        <DocsProse>
          <code>useCanvas</code> moves the view from inside the canvas:{" "}
          <code>panBy</code>, <code>zoomBy</code>, <code>centerOn</code>,{" "}
          <code>reveal</code>, and <code>fit</code>. Each takes <code>smooth</code>. The
          last two take a <code>margin</code>, which can be different on each side to
          keep clear of a pane.
        </DocsProse>
        <DocsProse>
          <code>useCanvasValue</code> reads the view. The canvas moves without
          rendering, and this renders again only when the value you return
          changes. Use it with <code>canvasBounds</code> to draw only what shows.
        </DocsProse>
      </DocsSection>

      <DocsSection id="api" title="API">
        <DocsTable
          headers={["Prop", "Type", "Default"]}
          rows={[
            [<code key="p">label</code>, "string, for screen readers", "—"],
            [<code key="p">minZoom, maxZoom</code>, "number", <code key="d">0.5, 2</code>],
            [<code key="p">defaultView</code>, "{ x, y, zoom }", <code key="d">0, 0, 1</code>],
            [<code key="p">scroll</code>, "boolean. Turn it off when the page around it scrolls", <code key="d">true</code>],
          ]}
        />
        <DocsProse>
          Zoom buttons and other controls come from{" "}
          <Link href="/component/canvas-shell">Canvas shell</Link>.
        </DocsProse>
      </DocsSection>
    </DocsArticle>
  )
}
