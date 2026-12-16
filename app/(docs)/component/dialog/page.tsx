import type { Metadata } from "next"

import { DialogAnatomyDemo } from "@/app/demos/dialog-docs"
import {
  DocsArticle,
  DocsProse,
  DocsSection,
  DocsTable,
} from "@/components/site/docs-article"
import { getCatalogItem, installCommand } from "@/lib/catalog"

export const metadata: Metadata = {
  title: "Dialog — Mercury",
  description:
    "Base UI dialog that lifts four surface steps off its substrate and uses Lisse smooth corners.",
}

const toc = [
  { id: "overview", title: "Overview" },
  { id: "anatomy", title: "Anatomy" },
  { id: "api", title: "API" },
]

export default function DialogPage() {
  const item = getCatalogItem("dialog")
  if (!item) return null

  return (
    <DocsArticle
      install={installCommand(item.slug)}
      lede={item.description}
      title={item.title}
      toc={toc}
    >
      <DocsSection id="anatomy" title="Anatomy">
        <DocsProse>
          Centered modal on the same surface ladder as Sheet. Toggle the
          content close control, an optional footer close, modal mode, and
          outside dismiss.
        </DocsProse>
        <DialogAnatomyDemo />
      </DocsSection>

      <DocsSection id="api" title="API">
        <DocsProse>
          Mercury props on <code>DialogContent</code> and{" "}
          <code>DialogFooter</code>, plus Base UI root options on{" "}
          <code>Dialog</code>.
        </DocsProse>
        <DocsTable
          headers={["Prop", "Type", "Default"]}
          rows={[
            [
              <code key="p">showCloseButton</code>,
              <code key="t">boolean</code>,
              <code key="d">true</code>,
            ],
            [
              <code key="p">DialogFooter showCloseButton</code>,
              <code key="t">boolean</code>,
              <code key="d">false</code>,
            ],
            [
              <code key="p">modal</code>,
              <code key="t">
                boolean | &quot;trap-focus&quot;
              </code>,
              <code key="d">true</code>,
            ],
            [
              <code key="p">disablePointerDismissal</code>,
              <code key="t">boolean</code>,
              <code key="d">false</code>,
            ],
          ]}
        />
      </DocsSection>
    </DocsArticle>
  )
}
