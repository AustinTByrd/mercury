import type { Metadata } from "next"
import Link from "next/link"

import { ChartPaletteDemo } from "@/app/demos/data-display-docs"
import { CodeBlock } from "@/components/site/code-block"
import {
  DocsArticle,
  DocsProse,
  DocsSection,
  DocsTable,
} from "@/components/site/docs-article"
import { getCatalogItem, installCommand } from "@/lib/catalog"

export const metadata: Metadata = {
  title: "Data Foundations — Mercury",
  description:
    "Six pastels for charts, in an order that keeps neighbouring series apart under protanopia, deuteranopia, and tritanopia, with the pairs to keep apart.",
}

const toc = [
  { id: "overview", title: "Overview" },
  { id: "palette", title: "Palette" },
  { id: "order", title: "Order" },
  { id: "pairing", title: "Pairing" },
  { id: "beyond-six", title: "Beyond six series" },
  { id: "in-charts", title: "In charts" },
]

const usageSample = `import { chartPalette } from "@/lib/chart-palette"
import { Badge } from "@/components/ui/badge"
import { type ChartSeries } from "@/components/ui/data-display"

// Defaults follow chartPalette: blue, sand, terracotta, …
const series: ChartSeries[] = [
  { key: "ardia", label: "Ardia" },
  { key: "aside", label: "Aside" },
]

// Pin a color by name, keeping pairs from "Keep apart from" off neighbours.
const pinned: ChartSeries[] = [
  { key: "revenue", label: "Revenue", color: "blue" },
  { key: "cost", label: "Cost", color: "terracotta" },
]

// Badges share the same soft tags.
<Badge color="blue">Live</Badge>
{chartPalette.map((color) => (
  <Badge color={color} key={color}>{color}</Badge>
))}`

export default function DataFoundationsPage() {
  const item = getCatalogItem("data-foundations")
  if (!item) return null

  return (
    <DocsArticle install={installCommand(item.slug)} lede={item.description} title={item.title} toc={toc}>
      <DocsSection id="palette" title="Palette">
        <DocsProse>
          Six pastels for data. Fill, a stroke one step deeper, and a tag that
          clears 7:1. The tag is a wash of the fill over the local surface.
        </DocsProse>
        <ChartPaletteDemo />
      </DocsSection>
      <DocsSection id="order" title="Order">
        <DocsProse>
          Order is blue, sand, terracotta, plum, sage, amber. Any three
          neighbors stay apart under protanopia, deuteranopia, and tritanopia.
          Blue and sand are the safest pair.
        </DocsProse>
      </DocsSection>

      <DocsSection id="pairing" title="Pairing">
        <DocsProse>
          When you pick colors by hand, keep pairs from the last column off
          neighbouring bars.
        </DocsProse>
        <DocsTable
          headers={["Color", "Fill", "Pairs well with", "Keep apart from"]}
          rows={[
            ["Blue", <code key="f">#9ec0ea</code>, "sand, terracotta, amber", "sage, plum"],
            ["Sand", <code key="f">#ece2a0</code>, "blue, terracotta, plum", "sage, amber"],
            ["Terracotta", <code key="f">#e39a79</code>, "blue, sand, sage", "amber"],
            ["Plum", <code key="f">#b393cf</code>, "sand, sage, amber", "blue"],
            ["Sage", <code key="f">#b2e3cc</code>, "plum, terracotta, amber", "sand, blue"],
            ["Amber", <code key="f">#f4bf73</code>, "blue, plum, sage", "sand, terracotta"],
          ]}
        />
      </DocsSection>

      <DocsSection id="beyond-six" title="Beyond six series">
        <DocsProse>
          Past six series, group the extras, split the chart, or label the bars.
          Color never carries the value alone.
        </DocsProse>
      </DocsSection>

      <DocsSection id="in-charts" title="In charts">
        <DocsProse>
          Leave <code>color</code> unset to follow the order. A palette name
          pins a series. Any CSS color mixes the stroke, hover, and tag. Soft
          labels elsewhere use the same tags via{" "}
          <Link href="/component/badge">Badge</Link>.
        </DocsProse>
        <CodeBlock>{usageSample}</CodeBlock>
      </DocsSection>
    </DocsArticle>
  )
}
