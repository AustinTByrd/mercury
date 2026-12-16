import type { Metadata } from "next"
import Link from "next/link"

import {
  CardBentoDemo,
  CardGridDemo,
  CardSplitDemo,
  CardStackPlaygroundDemo,
  CardVariantsDemo,
} from "@/app/demos/card-docs"
import { CodeBlock } from "@/components/site/code-block"
import {
  DocsArticle,
  DocsProse,
  DocsSection,
  DocsSubsection,
  DocsTable,
} from "@/components/site/docs-article"
import { getCatalogItem, installCommand } from "@/lib/catalog"

export const metadata: Metadata = {
  title: "Card — Mercury",
  description:
    "Elevated Card and CardGrid for everyday layouts. CardStack, CardBento, CardSplit, and CardMetric are advanced composition helpers.",
}

const toc = [
  { id: "overview", title: "Overview" },
  { id: "anatomy", title: "Anatomy" },
  { id: "grid", title: "Responsive grid" },
  {
    id: "variants",
    title: "Variants",
    items: [{ id: "variant", title: "Style and size" }],
  },
  { id: "stack", title: "History deck stack (advanced)" },
  { id: "bento", title: "Bento & metrics (advanced)" },
  { id: "split", title: "Split card (advanced)" },
  { id: "api", title: "API" },
]

const usageSample = `import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

<Card>
  <CardHeader>
    <CardTitle>Invoice</CardTitle>
  </CardHeader>
  <CardContent>Due Friday.</CardContent>
</Card>`

const stackSample = `import {
  Card,
  CardAction,
  CardContent,
  CardHeader,
  CardStack,
  CardTitle,
} from "@/components/ui/card"

<CardStack controls="bottom" visibleCount={4} offset={12} scaleStep={0.05}>
  {history.map((item) => (
    <Card key={item.id}>
      <CardHeader>
        <CardTitle>{item.title}</CardTitle>
        <CardAction>{item.timestamp}</CardAction>
      </CardHeader>
      <CardContent>{item.body}</CardContent>
    </Card>
  ))}
</CardStack>`

export default function CardPage() {
  const item = getCatalogItem("card")
  if (!item) return null

  return (
    <DocsArticle install={installCommand(item.slug)} lede={item.description} title={item.title} toc={toc}>
      <DocsSection id="anatomy" title="Anatomy">
        <DocsProse>
          <code>Card</code> builds on{" "}
          <Link href="/component/elevated">Elevated</Link>, so controls inside
          it read their substrate.
        </DocsProse>
        <CodeBlock>{usageSample}</CodeBlock>
      </DocsSection>

      <DocsSection id="grid" title="Responsive grid">
        <DocsProse>
          <code>CardGrid</code> breaks on the container, so a sidebar stays
          predictable.
        </DocsProse>
        <CardGridDemo />
      </DocsSection>

      <DocsSection id="variants" title="Variants">
        <DocsSubsection id="variant" title="Style and size">
          <DocsProse>
            <code>elevated</code> first. <code>outlined</code> and{" "}
            <code>subtle</code> sit lower. <code>interactive</code> when the
            whole card is the target.
          </DocsProse>
          <CardVariantsDemo />
        </DocsSubsection>
      </DocsSection>

      <DocsSection id="stack" title="History deck stack (advanced)">
        <DocsProse>
          <code>CardStack</code> places the newest card in front and steps
          earlier cards backward along the z-axis. Prefer a plain{" "}
          <code>Card</code> unless you need a history deck.
        </DocsProse>
        <CodeBlock>{stackSample}</CodeBlock>
        <CardStackPlaygroundDemo />
      </DocsSection>

      <DocsSection id="bento" title="Bento & metrics (advanced)">
        <DocsProse>
          Pair <code>CardBento</code> and <code>CardBentoItem</code> with{" "}
          <code>CardMetric</code> for asymmetric overview dashboards.
        </DocsProse>
        <CardBentoDemo />
      </DocsSection>

      <DocsSection id="split" title="Split card (advanced)">
        <DocsProse>
          Media beside the body. It stacks when the container narrows.
        </DocsProse>
        <CardSplitDemo />
      </DocsSection>

      <DocsSection id="api" title="API">
        <DocsTable
          headers={["Card prop", "Values"]}
          rows={[
            [<code key="p">variant</code>, "elevated (default) · outlined · subtle"],
            [<code key="p">size</code>, "sm · default · lg"],
            [<code key="p">interactive</code>, "boolean — hover wash & focus ring"],
            [<code key="p">offset</code>, "Surface ladder steps (default 2)"],
            [<code key="p">shadowLevel</code>, "Fixed shadow weight (default 2)"],
            [<code key="p">corners</code>, "Lisse preset or SmoothCornerOptions"],
          ]}
        />
        <DocsTable
          headers={["CardStack prop", "Values"]}
          rows={[
            [<code key="p">visibleCount</code>, "Visible cards in collapsed deck (default 4)"],
            [<code key="p">offset</code>, "Vertical peek in px per depth step (default 12)"],
            [<code key="p">scaleStep</code>, "Scale reduction per depth step (default 0.05)"],
            [<code key="p">fadeStep</code>, "Substrate scrim fade per depth step (default 0.2)"],
            [<code key="p">direction</code>, "up (default) · down"],
            [<code key="p">expandGap</code>, "Gap in px between expanded cards (default 12)"],
            [<code key="p">expanded / defaultExpanded</code>, "Controlled or uncontrolled fan-out"],
            [<code key="p">activeIndex / defaultActiveIndex</code>, "Controlled or uncontrolled front card"],
            [<code key="p">loop</code>, "Wrap cycling at ends (default true)"],
            [<code key="p">interactive</code>, "Click peeking cards & hover fan (default true)"],
            [<code key="p">controls</code>, "none (default) · top · bottom"],
          ]}
        />
        <DocsTable
          headers={["Layout block", "Key props"]}
          rows={[
            [<code key="p">CardGrid</code>, "columns (1–4) · gap (sm · default · lg)"],
            [<code key="p">CardBento / CardBentoItem</code>, "columns (2–4) · colSpan (1–3 | full) · rowSpan (1–2)"],
            [<code key="p">CardSplit</code>, "media · mediaPosition (start · end) · ratio (1/3 · 2/5 · 1/2)"],
            [<code key="p">CardMetric</code>, "label · value · delta · detail · icon"],
          ]}
        />
      </DocsSection>
    </DocsArticle>
  )
}
