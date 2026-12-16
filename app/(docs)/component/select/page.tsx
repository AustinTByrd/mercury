import type { Metadata } from "next"
import Link from "next/link"

import { SelectDemo } from "@/app/demos/select-docs"
import {
  DocsArticle,
  DocsProse,
  DocsSection,
  DocsTable,
} from "@/components/site/docs-article"
import { getCatalogItem, installCommand } from "@/lib/catalog"

export const metadata: Metadata = {
  title: "Select — Mercury",
  description:
    "Base UI select that lifts two surface steps off its substrate, with Lisse smooth corners. One option, no search.",
}

const toc = [
  { id: "overview", title: "Overview" },
  { id: "anatomy", title: "Anatomy" },
  { id: "api", title: "API" },
]

export default function SelectPage() {
  const item = getCatalogItem("select")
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
          Put <code>SelectValue</code> inside <code>SelectTrigger</code>, then
          list options in <code>SelectContent</code>. Need search? Use{" "}
          <Link href="/component/combobox">Combobox</Link>.
        </DocsProse>
        <SelectDemo />
      </DocsSection>
      <DocsSection id="api" title="API">
        <DocsTable
          headers={["Export", "Role"]}
          rows={[
            [
              <code key="r">Select</code>,
              "Root. Owns value and open state.",
            ],
            [
              <code key="t">SelectTrigger</code>,
              <>
                Opens the menu. <code>size</code> is{" "}
                <code>&quot;sm&quot;</code> or <code>&quot;default&quot;</code>.
              </>,
            ],
            [
              <code key="v">SelectValue</code>,
              "Shows the selected label, or a placeholder.",
            ],
            [
              <code key="c">SelectContent</code>,
              "Positioned popup on the surface ladder.",
            ],
            [
              <code key="i">SelectItem</code>,
              "One option. Pass a string value.",
            ],
            [
              <code key="g">SelectGroup / SelectLabel</code>,
              "Optional labeled groups inside the menu.",
            ],
            [
              <code key="s">SelectSeparator</code>,
              "Hairline between groups or items.",
            ],
          ]}
        />
      </DocsSection>
    </DocsArticle>
  )
}
