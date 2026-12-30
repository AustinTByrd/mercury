import type { Metadata } from "next"
import Link from "next/link"

import { CanvasShellDemo } from "@/app/demos/canvas-shell-docs"
import {
  DocsArticle,
  DocsProse,
  DocsSection,
  DocsTable,
} from "@/components/site/docs-article"
import { getCatalogItem, installCommand } from "@/lib/catalog"

export const metadata: Metadata = {
  title: "Canvas shell — Mercury",
  description: "Floating controls for the corners of a full screen canvas.",
}

const toc = [
  { id: "overview", title: "Overview" },
  { id: "example", title: "Example" },
  { id: "placement", title: "What goes where" },
  { id: "pane", title: "With a pane" },
  { id: "api", title: "API" },
]

export default function CanvasShellPage() {
  const item = getCatalogItem("canvas-shell")
  if (!item) return null

  return (
    <DocsArticle install={installCommand(item.slug)} lede={item.description} title={item.title} toc={toc}>
      <DocsSection id="example" title="Example">
        <DocsProse>
          The shell fills the screen. For a whole app built this way, start from the{" "}
          <Link href="/templates/canvas-workspace">Canvas workspace</Link> template.
        </DocsProse>
        <CanvasShellDemo />
      </DocsSection>

      <DocsSection id="placement" title="What goes where">
        <DocsProse>
          Keep each corner to one job, so people find it in the same place in every view:
          the main menu in the top left, views in the bottom left, search and actions in
          the top right, and tools for the current view in the bottom right.
        </DocsProse>
        <DocsProse>
          Controls that move the view, such as <code>CanvasZoom</code>, go in a{" "}
          <code>CanvasCorner</code> inside <Link href="/component/canvas">Canvas</Link>.
          The rest go beside it.
        </DocsProse>
      </DocsSection>

      <DocsSection id="pane" title="With a pane">
        <DocsProse>
          Put a <Link href="/component/pane">Pane</Link> with <code>mode=&quot;float&quot;</code>{" "}
          in the shell and pass <code>paneOpen</code>. The controls on the right fade out, and
          the keyboard skips them until it closes.
        </DocsProse>
      </DocsSection>

      <DocsSection id="api" title="API">
        <DocsTable
          headers={["Part", "What it does"]}
          rows={[
            [<code key="p">CanvasShell</code>, "Fills the screen. Takes paneOpen"],
            [<code key="p">CanvasCorner</code>, "Holds controls in a corner. Takes at, such as top-left"],
            [<code key="p">CanvasButton</code>, "A floating button. Takes icon, label, end, and showLabel: always, wide, or never"],
            [<code key="p">CanvasBar</code>, "One pill around several controls"],
            [<code key="p">CanvasSwitcher</code>, "Moves between views. Takes views, value, and onValueChange"],
            [<code key="p">CanvasZoom</code>, "Zoom out, the current zoom, and zoom in"],
            [<code key="p">CanvasFullscreen</code>, "Fills the screen. Hidden where the browser can't"],
          ]}
        />
      </DocsSection>
    </DocsArticle>
  )
}
