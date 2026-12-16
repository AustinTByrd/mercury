import type { Metadata } from "next"

import { FoundationsSpacing } from "@/app/demos/foundations-docs"
import {
  DocsArticle,
  DocsProse,
  DocsSection,
} from "@/components/site/docs-article"

export const metadata: Metadata = {
  title: "Space — Mercury",
  description:
    "4px soft grid for components, 8px soft grid for surfaces and layouts.",
}

const toc = [
  { id: "overview", title: "Overview" },
  { id: "components", title: "Components" },
  { id: "layouts", title: "Surfaces and layouts" },
]

const COMPONENT_SPACE = [4, 8, 12, 16, 20, 24, 28, 32] as const
const LAYOUT_SPACE = [8, 16, 24, 32, 40, 48, 64] as const

export default function SpaceFoundationsPage() {
  return (
    <DocsArticle
      lede="4px soft grid for components, 8px soft grid for surfaces and layouts."
      title="Space"
      toc={toc}
    >
      <DocsSection id="components" title="Components">
        <DocsProse>4, 8, 12, 16, 20, 24, 28, 32. Prefer the nearest step.</DocsProse>
        <FoundationsSpacing steps={COMPONENT_SPACE} />
      </DocsSection>

      <DocsSection id="layouts" title="Surfaces and layouts">
        <DocsProse>8, 16, 24, 32, 40, 48, 64.</DocsProse>
        <FoundationsSpacing steps={LAYOUT_SPACE} />
      </DocsSection>
    </DocsArticle>
  )
}
