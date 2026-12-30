import type { Metadata } from "next"
import Link from "next/link"

import { CanvasWorkspacePreview } from "@/app/demos/canvas-workspace-docs"
import {
  DocsArticle,
  DocsProse,
  DocsSection,
  DocsTable,
} from "@/components/site/docs-article"
import { getCatalogItem, installCommand } from "@/lib/catalog"

export const metadata: Metadata = {
  title: "Canvas workspace — Mercury",
  description:
    "A full screen canvas with controls in the corners, three views, and a pane that slides over.",
}

const toc = [
  { id: "overview", title: "Overview" },
  { id: "preview", title: "Preview" },
  { id: "corners", title: "The corners" },
  { id: "views", title: "Views" },
  { id: "pane", title: "The pane" },
  { id: "your-data", title: "Your data" },
  { id: "keyboard", title: "Keyboard" },
]

export default function CanvasWorkspaceTemplatePage() {
  const item = getCatalogItem("canvas-workspace")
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
          Drag the board, press a painting, and scroll the pane.{" "}
          <Link href="/preview/canvas-workspace">Open it full screen</Link>.
        </DocsProse>
        <CanvasWorkspacePreview />
      </DocsSection>

      <DocsSection id="corners" title="The corners">
        <DocsTable
          headers={["Corner", "What is there"]}
          rows={[
            ["Top left", "The main menu: collections, light and dark, and home"],
            ["Bottom left", "The switcher between views"],
            ["Top right", "Search, and a button that copies a link to what you see"],
            ["Bottom right", "Tools for the current view: filter, arrangement, zoom, full screen"],
          ]}
        />
        <DocsProse>
          Controls are 48px tall, or 44px on small screens, where labels give way to
          icons. They come from <Link href="/component/canvas-shell">Canvas shell</Link>.
        </DocsProse>
      </DocsSection>

      <DocsSection id="views" title="Views">
        <DocsProse>
          The board arranges paintings by year, by subject, or at their true size next
          to each other. The gallery is the wall from{" "}
          <Link href="/templates/image-canvas">Image canvas</Link>, and the story is a page
          of writing whose paintings open beside it.
        </DocsProse>
        <DocsProse>
          Each view stays where you left it. The view and the open painting are in the
          URL, so a link opens the same thing, and Back closes the pane.
        </DocsProse>
      </DocsSection>

      <DocsSection id="pane" title="The pane">
        <DocsProse>
          It floats over the canvas, and its header shrinks into a bar as you scroll.
          The board moves over so the painting you pressed stays in sight. On a phone it is
          a sheet. See <Link href="/component/pane">Pane</Link>.
        </DocsProse>
      </DocsSection>

      <DocsSection id="your-data" title="Your data">
        <DocsProse>
          The command adds a page at <code>/workspace</code>. The sample paintings load from
          this site and are in the public domain. Replace them before you ship.
        </DocsProse>
        <DocsTable
          headers={["File", "What to change"]}
          rows={[
            [<code key="f">workspace/data.ts</code>, "The items, collections, and subjects"],
            [<code key="f">image-canvas/data.ts</code>, "The images they use"],
            [<code key="f">workspace/arrange.ts</code>, "How the board places things"],
            [<code key="f">workspace/story.tsx</code>, "The writing"],
            [<code key="f">workspace/work-pane.tsx</code>, "What the pane shows"],
            [<code key="f">workspace/workspace.tsx</code>, "The views, and what is in each corner"],
          ]}
        />
        <DocsProse>
          Notes written in the pane are kept in memory and are gone after a reload. Save
          them where your app keeps its data.
        </DocsProse>
      </DocsSection>

      <DocsSection id="keyboard" title="Keyboard">
        <DocsTable
          headers={["Key", "What it does"]}
          rows={[
            ["Command or Control with K", "Search"],
            ["Arrow keys", "Move to the next painting in that direction"],
            ["Shift with arrow keys", "Move the canvas"],
            ["Enter", "Open the painting and move into the pane"],
            ["Escape", "Close the pane and return to the painting"],
            ["Plus, minus, 0", "Zoom in, zoom out, back to 100%"],
          ]}
        />
      </DocsSection>
    </DocsArticle>
  )
}
