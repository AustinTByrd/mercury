import type { Metadata } from "next"

import { RadioGroupDemo } from "@/app/demos/radio-group-docs"
import {
  DocsArticle,
  DocsProse,
  DocsSection,
  DocsTable,
} from "@/components/site/docs-article"
import { getCatalogItem, installCommand } from "@/lib/catalog"

export const metadata: Metadata = {
  title: "Radio group — Mercury",
  description:
    "Radio rows styled like Checkbox group: Fluid Hover, a muted selection fill, and a filled control with a surface-colored dot. One option at a time.",
}

const toc = [
  { id: "overview", title: "Overview" },
  { id: "anatomy", title: "Anatomy" },
  { id: "api", title: "API" },
]

export default function RadioGroupPage() {
  const item = getCatalogItem("radio-group")
  if (!item) return null

  return (
    <DocsArticle install={installCommand(item.slug)} lede={item.description} title={item.title} toc={toc}>
      <DocsSection id="anatomy" title="Anatomy">
        <DocsProse>
          Arrows move and select in one step. Home and End jump to the ends.
        </DocsProse>
        <RadioGroupDemo />
      </DocsSection>
      <DocsSection id="api" title="API">
        <DocsTable
          headers={["Prop", "Values", "Default"]}
          rows={[
            [<code key="p">selectedIndex</code>, "number", "—"],
            [<code key="p">value</code>, "string", "—"],
            [
              <code key="p">onValueChange</code>,
              "(value: string) =&gt; void",
              "—",
            ],
          ]}
        />
        <DocsProse>
          <code>RadioItem</code> takes <code>label</code>, <code>index</code>,
          and either <code>selected</code> with <code>onSelect</code>, or a{" "}
          <code>value</code> when the group is value-controlled.
        </DocsProse>
      </DocsSection>
    </DocsArticle>
  )
}
