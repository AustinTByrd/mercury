import type { Metadata } from "next"

import { SheetDragHandleDemo } from "@/app/demos/sheet-docs"
import {
  DocsArticle,
  DocsProse,
  DocsSection,
  DocsSubsection,
  DocsTable,
} from "@/components/site/docs-article"
import { getCatalogItem, installCommand } from "@/lib/catalog"

export const metadata: Metadata = {
  title: "Sheet — Mercury",
  description:
    "Base UI sheet that lifts four surface steps off its substrate, inset 8px from the window edge with smooth corners all round and an optional cursor-following drag handle.",
}

const toc = [
  { id: "overview", title: "Overview" },
  {
    id: "anatomy",
    title: "Anatomy",
    items: [
      { id: "drag-handle", title: "Drag handle" },
    ],
  },
  { id: "api", title: "API" },
]

export default function SheetPage() {
  const item = getCatalogItem("sheet")
  if (!item) return null

  return (
    <DocsArticle install={installCommand(item.slug)} lede={item.description} title={item.title} toc={toc}>
      <DocsSection id="anatomy" title="Anatomy">
        <DocsSubsection id="drag-handle" title="Drag handle">
          <DocsProse>
            The grip follows the pointer on the free edge. Touch keeps it
            centered. Reduced motion snaps.
          </DocsProse>
          <DocsProse>
            <code>resizable</code> drags between <code>minSize</code> and{" "}
            <code>maxSize</code>. Double-click resets.{" "}
            <code>showDragHandle</code> alone dismisses toward the docked edge.
          </DocsProse>
          <SheetDragHandleDemo />
        </DocsSubsection>
      </DocsSection>

      <DocsSection id="api" title="API">
        <DocsProse>
          Drag handle props on <code>SheetContent</code>. The handle renders
          automatically when <code>resizable</code> or{" "}
          <code>showDragHandle</code> is set; <code>SheetDragHandle</code> is
          also exported for custom layouts.
        </DocsProse>
        <DocsTable
          headers={["Prop", "Type", "Default"]}
          rows={[
            [
              <code key="p">side</code>,
              <code key="t">
                &quot;top&quot; | &quot;right&quot; | &quot;bottom&quot; |
                &quot;left&quot;
              </code>,
              <code key="d">&quot;right&quot;</code>,
            ],
            [
              <code key="p">resizable</code>,
              <code key="t">boolean</code>,
              <code key="d">false</code>,
            ],
            [
              <code key="p">showDragHandle</code>,
              <code key="t">boolean</code>,
              <code key="d">resizable</code>,
            ],
            [
              <code key="p">defaultSize</code>,
              <code key="t">number</code>,
              <code key="d">384 / 320</code>,
            ],
            [
              <code key="p">minSize</code>,
              <code key="t">number</code>,
              <code key="d">280 / 180</code>,
            ],
            [
              <code key="p">maxSize</code>,
              <code key="t">number</code>,
              <code key="d">680 / 560</code>,
            ],
            [
              <code key="p">onSizeChange</code>,
              <code key="t">(size: number) =&gt; void</code>,
              <code key="d">—</code>,
            ],
            [
              <code key="p">showCloseButton</code>,
              <code key="t">boolean</code>,
              <code key="d">true</code>,
            ],
          ]}
        />
      </DocsSection>
    </DocsArticle>
  )
}
