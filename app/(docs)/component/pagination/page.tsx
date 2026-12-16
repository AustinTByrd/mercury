import type { Metadata } from "next"

import { PaginationDemo } from "@/app/demos/pagination-docs"
import { CodeBlock } from "@/components/site/code-block"
import {
  DocsArticle,
  DocsProse,
  DocsSection,
  DocsTable,
} from "@/components/site/docs-article"
import { getCatalogItem, installCommand } from "@/lib/catalog"

export const metadata: Metadata = {
  title: "Pagination — Mercury",
  description:
    "Composable pagination nav with previous and next controls, page links on Button ghost styling, and an ellipsis row.",
}

const toc = [
  { id: "overview", title: "Overview" },
  { id: "anatomy", title: "Anatomy" },
  { id: "api", title: "API" },
]

const usageSample = `import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination"

<Pagination>
  <PaginationContent>
    <PaginationItem>
      <PaginationPrevious href="#" />
    </PaginationItem>
    <PaginationItem>
      <PaginationLink href="#" isActive>
        1
      </PaginationLink>
    </PaginationItem>
    <PaginationItem>
      <PaginationNext href="#" />
    </PaginationItem>
  </PaginationContent>
</Pagination>`

export default function PaginationPage() {
  const item = getCatalogItem("pagination")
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
          Build page controls inside <code>PaginationContent</code>. Links can be
          anchors or buttons; mark the current page with{" "}
          <code>isActive</code>.
        </DocsProse>
        <PaginationDemo />
        <CodeBlock>{usageSample}</CodeBlock>
      </DocsSection>
      <DocsSection id="api" title="API">
        <DocsTable
          headers={["Export", "Role"]}
          rows={[
            [<code key="p">Pagination</code>, "Root <nav> with pagination semantics."],
            [<code key="c">PaginationContent</code>, "Horizontal list of page controls."],
            [<code key="i">PaginationItem</code>, "One slot in the row."],
            [
              <code key="l">PaginationLink</code>,
              <>
                Page number or control. <code>isActive</code> marks the current
                page. Pass <code>href</code> for anchors, or omit for buttons.
              </>,
            ],
            [<code key="pr">PaginationPrevious</code>, "Previous page control."],
            [<code key="n">PaginationNext</code>, "Next page control."],
            [<code key="e">PaginationEllipsis</code>, "Gap marker between page ranges."],
          ]}
        />
      </DocsSection>
    </DocsArticle>
  )
}