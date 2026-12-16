import type { Metadata } from "next"

import {
  ScrollFadeDemo,
  ScrollFadeSurfaceDemo,
} from "@/app/demos/scroll-fade-docs"
import { CodeBlock } from "@/components/site/code-block"
import {
  DocsArticle,
  DocsProse,
  DocsSection,
  DocsTable,
} from "@/components/site/docs-article"
import { getCatalogItem, installCommand } from "@/lib/catalog"
import { scrollFade } from "@/lib/scroll-fade"

export const metadata: Metadata = {
  title: "Scroll Fade — Mercury",
  description:
    "A mask that dissolves the overflow edge of a scroller, and only the edge that still has content behind it. Optional progressive blur.",
}

const toc = [
  { id: "overview", title: "Overview" },
  { id: "anatomy", title: "Anatomy" },
  { id: "edges", title: "Edges" },
  { id: "blur", title: "Blur" },
  { id: "scrollbar", title: "Scrollbar" },
  { id: "api", title: "API" },
]

const usageSample = `import { ScrollFade } from "@/lib/scroll-fade"

<ScrollFade className="h-52">
  {rows}
</ScrollFade>

<ScrollFade blur className="h-52">
  {rows}
</ScrollFade>

<ScrollFade axis="x" blur className="flex gap-2">
  {chips}
</ScrollFade>`

const classSample = `<div className="h-52 overflow-y-auto scroll-fade-y">
  {rows}
</div>

<div className="flex overflow-x-auto scroll-fade-x">
  {chips}
</div>`

export default function ScrollFadePage() {
  const item = getCatalogItem("scroll-fade")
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
          Mask only the edge that still has content. Resting edges hide the
          mask. <code>scroll-fade-y</code> and <code>scroll-fade-x</code> do not
          set overflow. Blur is only on <code>ScrollFade</code>.
        </DocsProse>
        <ScrollFadeDemo />
        <CodeBlock>{usageSample}</CodeBlock>
        <CodeBlock>{classSample}</CodeBlock>
      </DocsSection>

      <DocsSection id="edges" title="Edges">
        <DocsTable
          headers={["Part", "Value"]}
          rows={[
            [
              "Fade",
              <>
                <code key="s">{scrollFade.size}</code> ·{" "}
                <code key="v">--scroll-fade</code>
              </>,
            ],
            [
              "Range",
              <>
                <code key="r">{scrollFade.range}</code> ·{" "}
                <code key="v">--scroll-fade-range</code>
              </>,
            ],
            ["Timing", "linear, tied to scroll position"],
            ["Horizontal in RTL", "The fade flips to the inline start"],
            [
              "No scroll timeline",
              <>
                both edges at <code key="s">{scrollFade.size}</code>
              </>,
            ],
            [
              "Blur",
              <>
                fixed <code key="s">{scrollFade.size}</code> band, opacity fade,
                layers 1 / 2 / 4 / 8px, peak <code key="b">{scrollFade.blur}</code>
              </>,
            ],
            ["Reduced transparency", "Hide the blur, keep the fade"],
          ]}
        />
      </DocsSection>

      <DocsSection id="blur" title="Blur">
        <DocsProse>
          The mask grows with scroll. Blur stays a fixed band and fades in via
          opacity.
        </DocsProse>
        <ScrollFadeSurfaceDemo />
      </DocsSection>

      <DocsSection id="scrollbar" title="Scrollbar">
        <DocsProse>
          The mask covers the scrollbar, so a visible bar fades at the ends.
        </DocsProse>
      </DocsSection>

      <DocsSection id="api" title="API">
        <DocsTable
          headers={["Prop", "Values", "Default"]}
          rows={[
            [
              <code key="a">axis</code>,
              <code key="v">{'"y" | "x"'}</code>,
              <code key="d">y</code>,
            ],
            [
              <code key="s">scrollbar</code>,
              <code key="v">{'"auto" | "none"'}</code>,
              "auto on y, none on x",
            ],
            [
              <code key="f">fade</code>,
              "Any CSS length. Sets --scroll-fade",
              <code key="d">{scrollFade.size}</code>,
            ],
            [
              <code key="b">blur</code>,
              "Progressive backdrop blur on the dissolving edges",
              <code key="d">false</code>,
            ],
          ]}
        />
      </DocsSection>
    </DocsArticle>
  )
}
