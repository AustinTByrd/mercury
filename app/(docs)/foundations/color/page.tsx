import type { Metadata } from "next"

import {
  FoundationsAccentBoundaries,
  FoundationsBackgrounds,
  FoundationsForegrounds,
  FoundationsPaperPreview,
  FoundationsPaperSwatches,
  FoundationsPaperTokens,
} from "@/app/demos/foundations-docs"
import {
  DocsArticle,
  DocsProse,
  DocsSection,
} from "@/components/site/docs-article"

export const metadata: Metadata = {
  title: "Color — Mercury",
  description:
    "Paper palette with measured contrast: archival paper, sumi ink at 15:1, muted copy at 6.2:1.",
}

const toc = [
  { id: "overview", title: "Overview" },
  { id: "surfaces", title: "Surfaces" },
  { id: "foreground", title: "Foreground" },
  { id: "accent", title: "Accent and boundaries" },
  { id: "paper-palette", title: "Paper palette" },
]

export default function ColorFoundationsPage() {
  return (
    <DocsArticle
      lede="Contrast is measured on the paper swatches."
      title="Color"
      toc={toc}
    >
      <DocsSection id="surfaces" title="Surfaces">
        <FoundationsBackgrounds />
      </DocsSection>

      <DocsSection id="foreground" title="Foreground">
        <FoundationsForegrounds />
      </DocsSection>

      <DocsSection id="accent" title="Accent and boundaries">
        <FoundationsAccentBoundaries />
        <DocsProse>
          <code>--ring</code> follows <code>--primary</code>.{" "}
          <code>--border</code> and <code>--input</code> are divisions.
        </DocsProse>
      </DocsSection>

      <DocsSection id="paper-palette" title="Paper palette">
        <DocsProse>
          Archival paper <code>#f5f2eb</code>, lifted cards <code>#fdfcf8</code>,
          sumi ink <code>#1f1d1a</code> at 15.0:1, muted copy{" "}
          <code>#5f5950</code> at 6.2:1. Dark mode is warm charcoal and cream on
          the same token names.
        </DocsProse>
        <FoundationsPaperPreview />
        <FoundationsPaperSwatches />
        <FoundationsPaperTokens />
      </DocsSection>
    </DocsArticle>
  )
}
