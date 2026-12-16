import type { Metadata } from "next"

import { TableResizeDemo } from "@/app/demos/table-docs"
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
  title: "Table — Mercury",
  description:
    "TanStack Table and Virtual, with cells that split, stretch, and snap as the container widens.",
}

const toc = [
  { id: "overview", title: "Overview" },
  {
    id: "resize",
    title: "Resize",
    items: [
      { id: "splits", title: "Splits" },
      { id: "motion", title: "Motion" },
    ],
  },
  { id: "api", title: "API" },
]

const splitsExample = `const splits = [
  { host: "name", guest: "amount", breakpoint: 400, width: 112 },
  { host: "close", guest: "team", breakpoint: 520, width: 96, merged: "hidden" },
]`

export default function TablePage() {
  const item = getCatalogItem("table")
  if (!item) return null

  return (
    <DocsArticle install={installCommand(item.slug)} lede={item.description} title={item.title} toc={toc}>
      <DocsSection id="resize" title="Resize">
        <DocsProse>
          Past 400px the amount takes its own column. Past 520px the team
          opens. Drag the edge, or focus it and use the arrows.
        </DocsProse>
        <TableResizeDemo />
        <DocsSubsection id="splits" title="Splits">
          <DocsProse>
            An inline guest lives in the host until the breakpoint. A hidden guest
            fades in as its column opens. Empty values travel as a dash.
          </DocsProse>
          <CodeBlock>{splitsExample}</CodeBlock>
        </DocsSubsection>

        <DocsSubsection id="motion" title="Motion">
          <DocsProse>
            The guest leans toward its column, then clicks into place. No
            overshoot. Reduced motion switches at the breakpoint.
          </DocsProse>
        </DocsSubsection>
      </DocsSection>

      <DocsSection id="api" title="API">
        <DocsTable
          headers={["Prop", "Type", "Default"]}
          rows={[
            [
              <code key="p">data</code>,
              "TData[]",
              "—",
            ],
            [
              <code key="p">columns</code>,
              "ColumnDef[] from createTableColumnHelper",
              "—",
            ],
            [
              <code key="p">splits</code>,
              '{ host, guest, breakpoint, width, merged? }[]',
              "[]",
            ],
            [
              <code key="p">estimateSize</code>,
              "row height in px",
              <code key="d">36</code>,
            ],
            [
              <code key="p">showHeader</code>,
              "boolean",
              <code key="d">true</code>,
            ],
          ]}
        />
        <DocsProse>
          Column <code>meta</code> accepts <code>icon</code> (a Heroicons
          component),{" "}
          <code>align</code> (<code>start</code> or <code>end</code>), and{" "}
          <code>width</code> for columns that stay a fixed size.
        </DocsProse>
      </DocsSection>
    </DocsArticle>
  )
}
