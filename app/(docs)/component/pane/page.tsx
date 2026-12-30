import type { Metadata } from "next"
import Link from "next/link"

import { PaneDemo } from "@/app/demos/pane-docs"
import {
  DocsArticle,
  DocsProse,
  DocsSection,
  DocsTable,
} from "@/components/site/docs-article"
import { getCatalogItem, installCommand } from "@/lib/catalog"

export const metadata: Metadata = {
  title: "Pane — Mercury",
  description:
    "Detail beside a list, table, or canvas, with a header that shrinks into a bar as you scroll.",
}

const toc = [
  { id: "overview", title: "Overview" },
  { id: "modes", title: "Modes" },
  { id: "header", title: "Header" },
  { id: "api", title: "API" },
]

export default function PanePage() {
  const item = getCatalogItem("pane")
  if (!item) return null

  return (
    <DocsArticle install={installCommand(item.slug)} lede={item.description} title={item.title} toc={toc}>
      <DocsSection id="modes" title="Modes">
        <DocsProse>
          <code>push</code> takes room from the content, and floats when that
          would leave less than 320px. <code>float</code>{" "}
          sits over it and leaves it usable. <code>cover</code> is a{" "}
          <Link href="/component/sheet">Sheet</Link>. Below{" "}
          <code>breakpoints.md</code> every mode is a bottom sheet.
        </DocsProse>
        <PaneDemo />
      </DocsSection>

      <DocsSection id="header" title="Header">
        <DocsProse>
          Scroll the pane. The title and media shrink into a 52px bar, the tabs
          pin under it, and the controls stay where they are. It never rests
          halfway. Reduced motion switches between the two sizes.
        </DocsProse>
      </DocsSection>

      <DocsSection id="api" title="API">
        <DocsProse>
          Put the content and the <code>Pane</code> inside{" "}
          <code>PaneLayout</code>. Escape closes the pane and returns focus to
          where it came from.
        </DocsProse>
        <DocsTable
          headers={["Prop", "Type", "Default"]}
          rows={[
            [<code key="p">open, onOpenChange</code>, "boolean, (open) => void", "—"],
            [<code key="p">label</code>, "string, for screen readers", "—"],
            [<code key="p">mode</code>, '"push" | "float" | "cover"', <code key="d">push</code>],
            [<code key="p">defaultSize</code>, "width in px", <code key="d">440</code>],
            [<code key="p">minSize, maxSize</code>, "width in px", <code key="d">360, 640</code>],
          ]}
        />
        <DocsProse>
          <code>PaneHeader</code> takes <code>title</code>, <code>media</code>,{" "}
          <code>description</code>, and <code>actions</code>. Its children are
          buttons that leave with the large header. <code>PaneTabs</code> takes
          the selected <code>value</code>. <code>PaneBody</code> holds the rest.
        </DocsProse>
      </DocsSection>
    </DocsArticle>
  )
}
