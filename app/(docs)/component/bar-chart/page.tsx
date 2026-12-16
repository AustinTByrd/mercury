import type { Metadata } from "next"

import Link from "next/link"

import { BarChartDemo } from "@/app/demos/data-display-docs"
import { CodeBlock } from "@/components/site/code-block"
import {
  DocsArticle,
  DocsProse,
  DocsSection,
  DocsTable,
} from "@/components/site/docs-article"
import { getCatalogItem, installCommand } from "@/lib/catalog"

export const metadata: Metadata = {
  title: "Bar chart — Mercury",
  description:
    "A standard bar chart on a hairline grid, one bar per category, with an optional insight under the title. Pastel fills with a deeper stroke, and a value tag on hover.",
}

const toc = [
  { id: "overview", title: "Overview" },
  { id: "anatomy", title: "Anatomy" },
  { id: "color", title: "Color and hover" },
  { id: "scale", title: "Scale and partial values" },
  { id: "accessibility", title: "Accessibility" },
  { id: "api", title: "API" },
]

const usageSample = `import {
  BarChart,
  ChartGrid,
  type BarDatum,
} from "@/components/ui/data-display"

const thisShelf: BarDatum[] = [
  { label: "Gatsby", value: 47094 },
  { label: "Frankenstein", value: 75380 },
  { label: "1984", value: 88942 },
  { label: "Pride & Prejudice", value: 121970 },
  { label: "Jane Eyre", value: 183858 },
  { label: "Moby-Dick", value: 206052 },
]

<ChartGrid>
  <BarChart
    title="Total words in the book"
    caption="Total words in each book on this shelf"
    data={thisShelf}
    totals={
      <>
        <b className="font-medium text-foreground">Moby-Dick</b> runs
        longest — give it the month, not a weekend.
      </>
    }
    categoryLabel="Work"
    valueLabel="Words"
  />
</ChartGrid>`

export default function BarChartPage() {
  const item = getCatalogItem("bar-chart")
  if (!item) return null

  return (
    <DocsArticle install={installCommand(item.slug)} lede={item.description} title={item.title} toc={toc}>
      <DocsSection id="anatomy" title="Anatomy">
        <DocsProse>
          One measure per card. <code>ChartGrid</code> sets two cards side by
          side at 52rem. Hover a bar to read its value.
        </DocsProse>
        <BarChartDemo />
        <CodeBlock>{usageSample}</CodeBlock>
      </DocsSection>
      <DocsSection id="color" title="Color and hover">
        <DocsProse>
          A pastel fill and a 1px stroke one step deeper. Hover deepens both
          over 200ms and shows the value. Colors follow{" "}
          <Link href="/component/data-foundations">Data Foundations</Link> order,
          or <code>color</code> on a datum.
        </DocsProse>
      </DocsSection>

      <DocsSection id="scale" title="Scale and partial values">
        <DocsProse>
          Steps of 1, 2, or 5, at most six, one step above the tallest bar.{" "}
          <code>max</code> shares an axis. <code>partial: true</code> hatches
          the bar. A missing value leaves a gap.
        </DocsProse>
      </DocsSection>

      <DocsSection id="accessibility" title="Accessibility">
        <DocsProse>
          The plot is hidden. A visually hidden table carries the numbers.
          Bars fade in on first view. Reduced motion shows them in place.
        </DocsProse>
      </DocsSection>

      <DocsSection id="api" title="API">
        <DocsTable
          headers={["Prop", "Values", "Default"]}
          rows={[
            [<code key="p">title</code>, "ReactNode", "—"],
            [
              <code key="p">detail</code>,
              "ReactNode, muted after the title",
              "—",
            ],
            [
              <code key="p">data</code>,
              "{ label, value: number | { value, partial?, note? } | null, color? }[]",
              "—",
            ],
            [<code key="p">caption</code>, "string", "—"],
            [
              <code key="p">totals</code>,
              "ReactNode insight under the title",
              "hidden",
            ],
            [<code key="p">format</code>, "(value) => string", "compact"],
            [<code key="p">formatTick</code>, "(value) => string", "compact"],
            [<code key="p">max</code>, "number", "one step over the peak"],
            [
              <code key="p">categoryLabel</code>,
              "string",
              <code key="d">Category</code>,
            ],
            [
              <code key="p">valueLabel</code>,
              "string",
              <code key="d">Value</code>,
            ],
          ]}
        />
        <DocsProse>
          Colors follow the{" "}
          <Link href="/component/data-foundations">palette</Link>. A CSS color
          mixes the stroke, hover, and tag. <code>ChartKey</code> is the legend.
        </DocsProse>
      </DocsSection>
    </DocsArticle>
  )
}
