import type { Metadata } from "next"

import { CheckboxDemo } from "@/app/demos/checkbox-docs"
import {
  DocsArticle,
  DocsProse,
  DocsSection,
  DocsTable,
} from "@/components/site/docs-article"
import { getCatalogItem, installCommand } from "@/lib/catalog"

export const metadata: Metadata = {
  title: "Checkbox — Mercury",
  description:
    "A hairline square. Checked, it fills with foreground and a surface-colored Heroicons check. Pair with Field.",
}

const toc = [
  { id: "overview", title: "Overview" },
  { id: "anatomy", title: "Anatomy" },
  { id: "api", title: "API" },
]

export default function CheckboxPage() {
  const item = getCatalogItem("checkbox")
  if (!item) return null

  return (
    <DocsArticle install={installCommand(item.slug)} lede={item.description} title={item.title} toc={toc}>
      <DocsSection id="anatomy" title="Anatomy">
        <DocsProse>
          16px. <code>indeterminate</code> is the select-all over a partial set.
          Clicking it reports <code>true</code>.
        </DocsProse>
        <CheckboxDemo />
      </DocsSection>
      <DocsSection id="api" title="API">
        <DocsProse>
          Accepts every Base UI <code>Checkbox</code> prop, plus:
        </DocsProse>
        <DocsTable
          headers={["Prop", "Values", "Default"]}
          rows={[
            [<code key="p">checked</code>, "boolean", "—"],
            [
              <code key="p">defaultChecked</code>,
              "boolean",
              <code key="d">false</code>,
            ],
            [
              <code key="p">indeterminate</code>,
              "boolean",
              <code key="d">false</code>,
            ],
            [
              <code key="p">onCheckedChange</code>,
              "(checked: boolean) => void",
              "—",
            ],
          ]}
        />
      </DocsSection>
    </DocsArticle>
  )
}
