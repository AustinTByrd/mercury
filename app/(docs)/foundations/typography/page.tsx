import type { Metadata } from "next"
import Link from "next/link"

import {
  FoundationsDropCap,
  FoundationsProse,
} from "@/app/demos/foundations-docs"
import { TypeScalePlayground } from "@/app/demos/typography-docs"
import { CodeBlock } from "@/components/site/code-block"
import {
  DocsArticle,
  DocsProse,
  DocsSection,
  DocsTable,
} from "@/components/site/docs-article"
import { installCommand } from "@/lib/catalog"
import { PlaygroundFigure, PlaygroundStage } from "@/components/site/playground"
import { TypographyJustifyPlayground } from "@/components/site/typography/justify-playground"
import {
  formatRatio,
  formatOpsz,
  formatTypeScaleCss,
  getLineHeightRatio,
  TYPE_SCALE,
} from "@/components/site/typography/type-scale-data"

export const metadata: Metadata = {
  title: "Typography — Mercury",
  description:
    "The type ramp as curves, live specimens, prose measure, opt-in TeX justification, drop caps, inline links, highlights, and CSS tokens.",
}

const toc = [
  { id: "overview", title: "Overview" },
  { id: "scale", title: "Scale" },
  { id: "reference", title: "Reference" },
  { id: "fonts", title: "Fonts" },
  { id: "prose", title: "Prose" },
  { id: "justify", title: "Justify" },
  { id: "drop-cap", title: "Drop cap" },
  { id: "links", title: "Links" },
  { id: "highlight", title: "Highlight" },
  { id: "tokens", title: "Tokens" },
]

const DROP_CAP_USAGE = `<p className="drop-cap">Two lines (default)…</p>
<p className="drop-cap-3">Three lines…</p>
<p className="drop-cap" style={{ "--drop-cap-lines": 5 } as React.CSSProperties}>
  Custom height…
</p>`

const LINK_USAGE = `<p>
  Start with the <a className="link-body" href="/foundations/typography">type ramp</a>.
</p>

<p className="link-body-scope">
  Every <a href="/a">link</a> in here, <a href="/b">including this one</a>.
</p>`

const LINK_CSS = `.link-body {
  color: inherit;
  text-decoration-line: underline;
  text-decoration-color: color-mix(in oklab, var(--foreground) 32%, transparent);
  text-decoration-thickness: 2px;
  text-underline-offset: 2px;
  word-break: break-word;
}
.link-body:hover {
  color: var(--foreground);
}`

const JUSTIFY_USAGE = `import { ProseJustify } from "@/lib/prose-justify"

<ProseJustify className="prose">
  Browsers justify one line at a time, so some gaps run much wider
  than others. ProseJustify chooses every break together.
</ProseJustify>`

const first = TYPE_SCALE[0]
const last = TYPE_SCALE[TYPE_SCALE.length - 1]

export default function TypographyFoundationsPage() {
  return (
    <DocsArticle
      install={[installCommand("typography"), installCommand("prose-justify")]}
      lede={`Nine steps from ${first.size}px to ${last.size}px. Line height is loosest in body copy and tightens toward display sizes; each step sets Geist optical size via the type ramp’s \`opsz\` tokens instead of manual letter spacing.`}
      title="Typography"
      toc={toc}
    >
      <DocsSection id="scale" title="Scale">
        <DocsProse>
          Product UI usually lives on <code>text-sm</code> and{" "}
          <code>text-xs</code>.
        </DocsProse>
        <TypeScalePlayground />
      </DocsSection>

      <DocsSection id="reference" title="Reference">
        <DocsTable
          headers={["Step", "Size / line height", "Ratio", "opsz", "Role"]}
          rows={TYPE_SCALE.map((step) => [
            <code key="s">{step.className}</code>,
            `${step.size}px / ${step.lineHeight}px`,
            formatRatio(getLineHeightRatio(step)),
            formatOpsz(step.opsz),
            step.role,
          ])}
        />
      </DocsSection>

      <DocsSection id="fonts" title="Fonts">
        <DocsProse>
          Geist for UI and body (npm <code>geist</code> for the full variable font).
          Each <code>text-*</code> step sets <code>opsz</code> on the ramp.
          <code>font-display</code> (Geist Serif) from <code>text-xl</code>.
          Body is 400 for reading and <code>font-medium</code> (500) for labels.
        </DocsProse>
      </DocsSection>

      <DocsSection id="prose" title="Prose">
        <DocsProse>
          <code>prose</code> sets a 65-character measure, the base step, and
          Geist Serif titles.
        </DocsProse>
        <FoundationsProse />
      </DocsSection>

      <DocsSection id="justify" title="Justify">
        <DocsProse>
          <code>ProseJustify</code> is an opt-in typesetting item, not part of
          the type ramp. <code>prose</code> stays ragged with{" "}
          <code>text-wrap: pretty</code>. Install{" "}
          <code>prose-justify</code> and wrap a reading paragraph when even
          gaps matter. It depends on{" "}
          <a href="https://github.com/aidenybai/fast-justify">fast-justify</a>{" "}
          for Knuth–Plass line breaking; Mercury owns the React measure and
          resize. Leave it off UI chrome, tables, and labels. CSS{" "}
          <code>drop-cap</code> does not combine with it — float a real initial
          if you need both.
        </DocsProse>
        <PlaygroundFigure code={JUSTIFY_USAGE}>
          <TypographyJustifyPlayground />
        </PlaygroundFigure>
      </DocsSection>

      <DocsSection id="drop-cap" title="Drop cap">
        <DocsProse>
          <code>drop-cap</code> sinks the opening letter in the display face, at
          least two lines. <code>drop-cap-3</code>, <code>drop-cap-4</code>, or{" "}
          <code>--drop-cap-lines</code> (floored at 2) set the height.
        </DocsProse>
        <FoundationsDropCap />
        <CodeBlock>{DROP_CAP_USAGE}</CodeBlock>
      </DocsSection>

      <DocsSection id="links" title="Links">
        <DocsProse>
          A link keeps the sentence color. The underline is 2px, offset 2px, at
          32% of the foreground, and the text goes full foreground on hover.{" "}
          <code>link-body</code> on the anchor, or <code>link-body-scope</code>{" "}
          on a parent. <code>prose</code> already includes it.
        </DocsProse>
        <PlaygroundFigure code={LINK_USAGE}>
          <PlaygroundStage className="flex-col gap-6 px-8">
            <p className="max-w-md text-center text-base text-foreground/70 text-balance">
              Start with the{" "}
              <Link className="link-body" href="#scale">
                type ramp
              </Link>{" "}
              before you add a new size, and keep links inside the sentence.
            </p>
            <p className="max-w-md text-center text-2xl font-medium text-foreground/70 text-balance">
              The same underline holds at{" "}
              <Link className="link-body" href="#scale">
                display sizes
              </Link>
              .
            </p>
          </PlaygroundStage>
        </PlaygroundFigure>
        <CodeBlock>{LINK_CSS}</CodeBlock>
      </DocsSection>

      <DocsSection id="highlight" title="Highlight">
        <DocsProse>
          Inline marks live on{" "}
          <Link href="/component/highlight">Highlight</Link>.
        </DocsProse>
      </DocsSection>

      <DocsSection id="tokens" title="Tokens">
        <CodeBlock>{formatTypeScaleCss()}</CodeBlock>
      </DocsSection>
    </DocsArticle>
  )
}
