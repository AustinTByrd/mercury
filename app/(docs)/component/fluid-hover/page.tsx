import type { Metadata } from "next"

import { FluidHoverDemo } from "@/app/demos/fluid-hover-docs"
import { CodeBlock } from "@/components/site/code-block"
import {
  DocsArticle,
  DocsProse,
  DocsSection,
  DocsTable,
} from "@/components/site/docs-article"
import { getCatalogItem, installCommand } from "@/lib/catalog"

export const metadata: Metadata = {
  title: "Fluid Hover — Mercury",
  description:
    "One highlight that glides from item to item under the pointer instead of blinking between them. List and Sidebar already use it.",
}

const toc = [
  { id: "overview", title: "Overview" },
  { id: "anatomy", title: "Anatomy" },
  { id: "behavior", title: "Behavior" },
  { id: "when", title: "When to use it" },
  { id: "api", title: "API" },
]

const usageSample = `import { FluidHoverHighlight, useFluidHover } from "@/lib/fluid-hover"

function Actions() {
  const hover = useFluidHover<HTMLDivElement>({ nearest: true })

  return (
    <div ref={hover.ref} className="relative isolate flex flex-col gap-1 p-1" {...hover.handlers}>
      <FluidHoverHighlight hover={hover} />
      {actions.map((action) => (
        <button
          data-fluid-hover-item=""
          className="h-8 rounded-md px-2 text-muted-foreground data-fluid-hover-active:text-foreground"
          key={action}
        >
          {action}
        </button>
      ))}
    </div>
  )
}`

export default function FluidHoverPage() {
  const item = getCatalogItem("fluid-hover")
  if (!item) return null

  return (
    <DocsArticle install={installCommand(item.slug)} lede={item.description} title={item.title} toc={toc}>
      <DocsSection id="anatomy" title="Anatomy">
        <FluidHoverDemo />
        <CodeBlock>{usageSample}</CodeBlock>
      </DocsSection>
      <DocsSection id="behavior" title="Behavior">
        <DocsTable
          headers={["Part", "Value"]}
          rows={[
            [
              "Travel",
              <>
                <code key="d">--duration-fast</code> ·{" "}
                <code key="e">--ease-standard</code>
              </>,
            ],
            [
              "Fade in and out",
              <code key="f">--duration-fast</code>,
            ],
            ["Fill", <code key="fill">bg-primary/4</code>],
            ["Radius", <code key="radius">rounded-sm</code>],
          ]}
        />
      </DocsSection>

      <DocsSection id="when" title="When to use it">
        <DocsProse>
          One highlight per group of click targets. Skip it when a wrong click
          would hurt, when only some rows are clickable, or when rows move with
          scroll.
        </DocsProse>
      </DocsSection>

      <DocsSection id="api" title="API">
        <DocsTable
          headers={["Option", "Values", "Default"]}
          rows={[
            [
              <code key="o">nearest</code>,
              "Light the item nearest the pointer, so gaps never go dark",
              "false",
            ],
            [
              <code key="o">axis</code>,
              <code key="v">{'"y" | "x" | "xy"'}</code>,
              <code key="d">y</code>,
            ],
            [
              <code key="o">gapClick</code>,
              "With nearest, a click between items goes to the lit one",
              "true",
            ],
          ]}
        />
        <DocsProse>
          The hook returns <code>ref</code>, <code>handlers</code>, and{" "}
          <code>light(element)</code>. Color and radius go on the highlight.
        </DocsProse>
      </DocsSection>
    </DocsArticle>
  )
}
