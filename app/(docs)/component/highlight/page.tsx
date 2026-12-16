import type { Metadata } from "next"
import Link from "next/link"

import {
  HighlightColorsDemo,
  HighlightMotionDemo,
  HighlightMultilineDemo,
  HighlightPlaygroundDemo,
  HighlightVariantsDemo,
} from "@/app/demos/highlight-docs"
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
  title: "Highlight — Mercury",
  description:
    "Inline SVG text highlights behind prose or display copy: marker, brush, underline, and circle variants. Isolated stacking keeps marks above parent backgrounds, wraps across lines, and draws in while respecting reduced motion.",
}

const toc = [
  { id: "overview", title: "Overview" },
  { id: "anatomy", title: "Anatomy" },
  {
    id: "variants",
    title: "Variants",
    items: [
      { id: "variant", title: "Style" },
      { id: "color", title: "Color" },
    ],
  },
  { id: "wrapping", title: "Multi-line wrapping" },
  { id: "motion", title: "Draw-in motion" },
  { id: "accessibility", title: "Accessibility" },
  { id: "api", title: "API" },
]

const usageSample = `import { Highlight } from "@/components/ui/highlight"

<p className="prose">
  Surfaces stay legible when{" "}
  <Highlight>every mark sits in its own stacking context</Highlight>{" "}
  and <Highlight variant="underline" color="blue">wraps cleanly</Highlight>{" "}
  inside <Highlight variant="circle" color="sage">body copy</Highlight>.
</p>`

export default function HighlightPage() {
  const item = getCatalogItem("highlight")
  if (!item) return null

  return (
    <DocsArticle install={installCommand(item.slug)} lede={item.description} title={item.title} toc={toc}>
      <DocsSection id="anatomy" title="Anatomy">
        <DocsProse>
          The mark sits behind the letters and stays above whatever surface is
          behind the text.
        </DocsProse>
        <HighlightPlaygroundDemo />
        <CodeBlock>{usageSample}</CodeBlock>
      </DocsSection>

      <DocsSection id="variants" title="Variants">
        <DocsSubsection id="variant" title="Style">
          <DocsProse>
            <code>marker</code> is the default swipe. <code>brush</code>,{" "}
            <code>underline</code>, and <code>circle</code> are the other marks.
          </DocsProse>
          <HighlightVariantsDemo />
        </DocsSubsection>

        <DocsSubsection id="color" title="Color">
          <DocsProse>
            <Link href="/component/data-foundations">Data Foundations</Link>{" "}
            colors, plus <code>primary</code> or any CSS color. Opacity keeps
            the text readable.
          </DocsProse>
          <HighlightColorsDemo />
        </DocsSubsection>
      </DocsSection>

      <DocsSection id="wrapping" title="Multi-line wrapping">
        <DocsProse>
          Marks add no padding, so the text keeps its position and wrapping.
          Each line gets its own mark, bleeding slightly past the text.
        </DocsProse>
        <HighlightMultilineDemo />
      </DocsSection>

      <DocsSection id="motion" title="Draw-in motion">
        <DocsProse>
          <code>animate</code> draws the mark in on enter, one line after
          another. Reduced motion shows the finished mark.
        </DocsProse>
        <HighlightMotionDemo />
      </DocsSection>

      <DocsSection id="accessibility" title="Accessibility">
        <DocsProse>
          The mark is hidden from assistive tech. The sentence reads straight
          through.
        </DocsProse>
      </DocsSection>

      <DocsSection id="api" title="API">
        <DocsTable
          headers={["Prop", "Values"]}
          rows={[
            [
              <code key="p">variant</code>,
              "marker (default) · brush · underline · circle",
            ],
            [
              <code key="p">color</code>,
              "sand (default) · amber · terracotta · sage · blue · plum · primary · CSS color",
            ],
            [
              <code key="p">animate</code>,
              "boolean (default false). Draws in on viewport entry; honors reduced motion.",
            ],
            [
              <code key="p">delay</code>,
              "number in ms (default 0). Initial delay before the draw-in starts.",
            ],
          ]}
        />
        <DocsTable
          headers={["CSS variable", "Default"]}
          rows={[
            [
              <code key="v">--highlight-duration</code>,
              "var(--duration-considered, 480ms). Draw-in transition duration.",
            ],
            [
              <code key="v">--highlight-stagger</code>,
              "110ms. Stagger between consecutive lines on wrapped highlights.",
            ],
            [
              <code key="v">--highlight-fill</code>,
              "Derived from color. Override to customize filled marks (marker, brush).",
            ],
            [
              <code key="v">--highlight-stroke</code>,
              "Derived from color. Override to customize stroked marks (underline, circle).",
            ],
          ]}
        />
      </DocsSection>
    </DocsArticle>
  )
}
