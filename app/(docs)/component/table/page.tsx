import type { Metadata } from "next"
import Link from "next/link"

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
  {
    id: "screens",
    title: "Whole screens",
    items: [
      { id: "frozen", title: "Frozen column" },
      { id: "rows", title: "Rows" },
      { id: "edit", title: "Inline edit" },
    ],
  },
  { id: "api", title: "API" },
]

const splitsExample = `const splits = [
  { host: "name", guest: "amount", breakpoint: 400, width: 112 },
  { host: "close", guest: "team", breakpoint: 520, width: 96, merged: "hidden" },
]`

const screenExample = `<DataTable
  aria-label="Customers"
  columns={columns}
  data={customers}
  getRowId={(customer) => customer.id}
  rowLabel={(customer) => customer.name}
  scrollX
  sorting={sorting}
  onSortingChange={setSorting}
  selection={selection}
  onSelectionChange={setSelection}
  renderExpanded={(customer) => <Invoices customer={customer} />}
  openRowId={openId}
  onRowOpen={(customer) => setOpenId(customer.id)}
/>`

const frozenExample = `helper.accessor("name", {
  header: "Customer",
  meta: { frozen: true, width: 220 },
})`

const editExample = `helper.accessor("seats", {
  header: "Seats",
  meta: { width: 96, align: "end", control: true },
  cell: ({ row }) => (
    <EditableText
      align="end"
      label={\`Seats for \${row.original.name}\`}
      type="number"
      value={row.original.seats}
      onSave={(next) => {
        if (!Number.isInteger(Number(next))) return "Enter a whole number"
        save(row.original.id, { seats: Number(next) })
      }}
    />
  ),
})`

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

      <DocsSection id="screens" title="Whole screens">
        <DocsProse>
          Each of these turns on with its own prop. The{" "}
          <Link href="/templates/data-table">Data table template</Link> uses
          them all.
        </DocsProse>
        <CodeBlock>{screenExample}</CodeBlock>
        <DocsSubsection id="frozen" title="Frozen column">
          <DocsProse>
            <code>scrollX</code> lets the table scroll sideways instead of
            squeezing its columns, and turns <code>splits</code> off. Freeze
            columns from the left with <code>meta.frozen</code> and a{" "}
            <code>width</code>.
          </DocsProse>
          <CodeBlock>{frozenExample}</CodeBlock>
        </DocsSubsection>
        <DocsSubsection id="rows" title="Rows">
          <DocsProse>
            Rows take the arrow keys once they can be selected, expanded, or
            opened. Enter opens, Space selects, Right and Left expand and
            collapse. Set <code>openRowId</code> to the row showing in a{" "}
            <Link href="/component/pane">Pane</Link>.
          </DocsProse>
        </DocsSubsection>
        <DocsSubsection id="edit" title="Inline edit">
          <DocsProse>
            <code>EditableText</code> and <code>EditableSelect</code> come from{" "}
            <code>AustinTByrd/mercury/table-edit</code>. Return a message from{" "}
            <code>onSave</code> to refuse a value. Set{" "}
            <code>meta.control</code> on the column so nothing clips the
            control.
          </DocsProse>
          <CodeBlock>{editExample}</CodeBlock>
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
            [<code key="p">scrollX</code>, "boolean", <code key="d">false</code>],
            [<code key="p">getRowId, rowLabel</code>, "(row) => string", "—"],
            [<code key="p">sorting, onSortingChange</code>, "{ id, desc }[]", "—"],
            [<code key="p">manualSorting</code>, "boolean, when data arrives sorted", <code key="d">false</code>],
            [<code key="p">columnVisibility</code>, "Record<id, boolean>", "—"],
            [<code key="p">selection, onSelectionChange</code>, "Record<id, boolean>", "—"],
            [<code key="p">expanded, onExpandedChange</code>, "Record<id, boolean>, optional", "—"],
            [<code key="p">renderExpanded</code>, "(row) => ReactNode", "—"],
            [<code key="p">openRowId, onRowOpen</code>, "string | null, (row) => void", "—"],
            [<code key="p">empty</code>, "ReactNode, when there are no rows", "—"],
            [<code key="p">bottomInset</code>, "px kept clear for a floating bar", <code key="d">0</code>],
          ]}
        />
        <DocsProse>
          Column <code>meta</code> accepts <code>icon</code> (a Heroicons
          component),{" "}
          <code>align</code> (<code>start</code> or <code>end</code>), and{" "}
          <code>width</code> for columns that stay a fixed size. With{" "}
          <code>scrollX</code> it also accepts <code>minWidth</code> and{" "}
          <code>frozen</code>. <code>control</code> marks cells that hold a
          button or an input.
        </DocsProse>
      </DocsSection>
    </DocsArticle>
  )
}
