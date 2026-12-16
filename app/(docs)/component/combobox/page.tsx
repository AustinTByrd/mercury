import type { Metadata } from "next"

import { ComboboxDemo } from "@/app/demos/combobox-docs"
import { CodeBlock } from "@/components/site/code-block"
import {
  DocsArticle,
  DocsProse,
  DocsSection,
  DocsTable,
} from "@/components/site/docs-article"
import { getCatalogItem, installCommand } from "@/lib/catalog"

export const metadata: Metadata = {
  title: "Combobox — Mercury",
  description:
    "Base UI searchable select whose menu lifts two surface steps off its substrate, with Lisse smooth corners and filtering built in.",
}

const toc = [
  { id: "overview", title: "Overview" },
  { id: "anatomy", title: "Anatomy" },
  { id: "api", title: "API" },
]

const usageSample = `import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxInputGroup,
  ComboboxItem,
  ComboboxList,
  ComboboxTrigger,
} from "@/components/ui/combobox"

<Combobox items={fruits}>
  <ComboboxInputGroup>
    <ComboboxInput placeholder="Search…" />
    <ComboboxTrigger aria-label="Open options" />
  </ComboboxInputGroup>
  <ComboboxContent>
    <ComboboxEmpty>No matches.</ComboboxEmpty>
    <ComboboxList>
      {(item) => (
        <ComboboxItem key={item.value} value={item}>
          {item.label}
        </ComboboxItem>
      )}
    </ComboboxList>
  </ComboboxContent>
</Combobox>`

export default function ComboboxPage() {
  const item = getCatalogItem("combobox")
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
          Pair <code>ComboboxInput</code> with <code>ComboboxTrigger</code>{" "}
          inside <code>ComboboxInputGroup</code>. Pass <code>items</code> to{" "}
          <code>Combobox</code> and render rows from <code>ComboboxList</code>.
        </DocsProse>
        <ComboboxDemo />
        <CodeBlock>{usageSample}</CodeBlock>
      </DocsSection>
      <DocsSection id="api" title="API">
        <DocsTable
          headers={["Export", "Role"]}
          rows={[
            [<code key="r">Combobox</code>, "Root. Owns value, items, and filtering."],
            [
              <code key="g">ComboboxInputGroup</code>,
              "Bordered field wrapping the input and trigger.",
            ],
            [<code key="i">ComboboxInput</code>, "Search field that filters the list."],
            [<code key="t">ComboboxTrigger</code>, "Opens the menu beside the input."],
            [
              <code key="c">ComboboxContent</code>,
              "Positioned popup on the surface ladder.",
            ],
            [
              <code key="l">ComboboxList</code>,
              "Renders items; pass a function child per row.",
            ],
            [<code key="it">ComboboxItem</code>, "One selectable option."],
            [<code key="e">ComboboxEmpty</code>, "Shown when filtering matches nothing."],
            [<code key="v">ComboboxValue</code>, "Optional read-only selected label."],
          ]}
        />
      </DocsSection>
    </DocsArticle>
  )
}