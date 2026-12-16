import type { Metadata } from "next"

import { CheckboxGroupDemo } from "@/app/demos/checkbox-group-docs"
import {
  DocsArticle,
  DocsProse,
  DocsSection,
  DocsTable,
} from "@/components/site/docs-article"
import { getCatalogItem, installCommand } from "@/lib/catalog"

export const metadata: Metadata = {
  title: "Checkbox group — Mercury",
  description:
    "Checkbox rows with Fluid Hover and contiguous selections that merge into one background. Each row uses a filled check.",
}

const toc = [
  { id: "overview", title: "Overview" },
  { id: "anatomy", title: "Anatomy" },
  { id: "api", title: "API" },
]

export default function CheckboxGroupPage() {
  const item = getCatalogItem("checkbox-group")
  if (!item) return null

  return (
    <DocsArticle install={installCommand(item.slug)} lede={item.description} title={item.title} toc={toc}>
      <DocsSection id="anatomy" title="Anatomy">
        <DocsProse>
          The parent owns the checked set. Pass <code>checkedIndices</code> so
          neighbours can merge. Space toggles.
        </DocsProse>
        <CheckboxGroupDemo />
      </DocsSection>
      <DocsSection id="api" title="API">
        <DocsTable
          headers={["Prop", "Values", "Default"]}
          rows={[
            [
              <code key="p">checkedIndices</code>,
              <code key="v">{`Set<number>`}</code>,
              "—",
            ],
          ]}
        />
        <DocsProse>
          <code>CheckboxItem</code> takes <code>label</code>,{" "}
          <code>index</code>, <code>checked</code>, and <code>onToggle</code>.
        </DocsProse>
      </DocsSection>
    </DocsArticle>
  )
}
