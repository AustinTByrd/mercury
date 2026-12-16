import type { Metadata } from "next"

import { FoundationsBreakpoints } from "@/app/demos/foundations-docs"
import {
  DocsArticle,
  DocsProse,
  DocsSection,
} from "@/components/site/docs-article"
import { installCommand } from "@/lib/catalog"

export const metadata: Metadata = {
  title: "Breakpoints — Mercury",
  description:
    "Four shared responsive widths in the Tailwind theme and @/lib/breakpoints.",
}

const toc = [
  { id: "overview", title: "Overview" },
  { id: "scale", title: "Scale" },
]

export default function BreakpointsFoundationsPage() {
  return (
    <DocsArticle
      install={installCommand("breakpoints")}
      lede="Four widths shared between the Tailwind theme and @/lib/breakpoints."
      title="Breakpoints"
      toc={toc}
    >
      <DocsSection id="scale" title="Scale">
        <DocsProse>
          Below <code>breakpoints.md</code>, <code>useMercury().isMobile</code>{" "}
          is true and the sidebar becomes a sheet.
        </DocsProse>
        <FoundationsBreakpoints />
      </DocsSection>
    </DocsArticle>
  )
}
