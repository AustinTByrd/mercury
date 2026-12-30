import type { Metadata } from "next"
import Link from "next/link"

import {
  DocsArticle,
  DocsProse,
  DocsSection,
  DocsTable,
} from "@/components/site/docs-article"
import { getCatalogItem, installCommand } from "@/lib/catalog"

export const metadata: Metadata = {
  title: "Data table — Mercury",
  description:
    "A full table screen with search, filters, saved views, inline edit, bulk actions, and a pane for each row.",
}

const toc = [
  { id: "overview", title: "Overview" },
  { id: "preview", title: "Preview" },
  { id: "your-data", title: "Your data" },
  { id: "keyboard", title: "Keyboard" },
]

export default function DataTableTemplatePage() {
  const item = getCatalogItem("data-table")
  if (!item) return null

  return (
    <DocsArticle
      install={installCommand(item.slug)}
      lede={item.description}
      title={item.title}
      toc={toc}
      wide
    >
      <DocsSection id="preview" title="Preview">
        <DocsProse>
          Pick a row to open it beside the table. The expand button in
          the pane opens it over the table instead.{" "}
          <Link href="/preview/data-table">Open it full screen</Link>.
        </DocsProse>
        {/* Drawn larger and scaled to fit, so the pane has room. */}
        <div className="h-[600px] overflow-hidden rounded-xl border border-border">
          <iframe
            className="size-[125%] max-w-none origin-top-left scale-80 bg-background sm:size-[150%] sm:scale-[0.6667]"
            src="/preview/data-table"
            title="Data table template"
          />
        </div>
      </DocsSection>

      <DocsSection id="your-data" title="Your data">
        <DocsProse>
          The command adds a page at <code>/customers</code> and its parts in{" "}
          <code>components/customers</code>. Edits stay in memory until you
          connect a server.
        </DocsProse>
        <DocsTable
          headers={["File", "What to change"]}
          rows={[
            [<code key="f">data.ts</code>, "The sample customers and their type"],
            [<code key="f">customers.tsx</code>, "Columns, search, and what saving a change does"],
            [<code key="f">toolbar.tsx</code>, "Which fields people can filter by and hide"],
            [<code key="f">use-views.ts</code>, "Built-in views, and where saved views are kept"],
            [<code key="f">customer-pane.tsx</code>, "What an open row shows"],
          ]}
        />
        <DocsProse>
          Saved views stay in the browser. Bulk actions confirm with a{" "}
          <Link href="/component/toast">Toast</Link>, so mount its provider if
          your app did not start from Mercury. The parts are{" "}
          <Link href="/component/table">Table</Link> and{" "}
          <Link href="/component/pane">Pane</Link>.
        </DocsProse>
      </DocsSection>

      <DocsSection id="keyboard" title="Keyboard">
        <DocsTable
          headers={["Key", "What it does"]}
          rows={[
            ["Up, Down, Home, End", "Move between rows. With a row open, each one opens as you reach it"],
            ["Enter", "Open the row. Press it again to move into the pane"],
            ["Space", "Select the row. Hold Shift for a range"],
            ["Right, Left", "Expand or collapse the row"],
            ["Tab", "Reach the controls in the row"],
            ["Escape", "Cancel an edit, or close the pane and return to the row"],
          ]}
        />
      </DocsSection>
    </DocsArticle>
  )
}
