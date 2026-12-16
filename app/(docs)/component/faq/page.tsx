import type { Metadata } from "next"
import Link from "next/link"

import {
  FaqCategoriesDemo,
  FaqComposableDemo,
  FaqPlaygroundDemo,
} from "@/app/demos/faq-docs"
import {
  DocsArticle,
  DocsProse,
  DocsSection,
  DocsTable,
} from "@/components/site/docs-article"
import { getCatalogItem, installCommand } from "@/lib/catalog"

export const metadata: Metadata = {
  title: "FAQ — Mercury",
  description:
    "Composable Q/A FAQ block built on Accordion with hairline, contained, and separated framing, category tabs or grouped sections, and find-in-page expansion.",
}

const toc = [
  { id: "overview", title: "Overview" },
  { id: "variants", title: "Variants" },
  { id: "categories", title: "Categories & groups" },
  { id: "find-in-page", title: "Find in page & rich answers" },
  { id: "api", title: "API" },
]

export default function FaqPage() {
  const item = getCatalogItem("faq")
  if (!item) return null

  return (
    <DocsArticle install={installCommand(item.slug)} lede={item.description} title={item.title} toc={toc}>
      <DocsSection id="variants" title="Variants">
        <DocsProse>
          Built on <Link href="/component/accordion">Accordion</Link>. Hairline,
          contained, or separated. Single or multi-expand.
        </DocsProse>
        <FaqPlaygroundDemo />
      </DocsSection>

      <DocsSection id="categories" title="Categories & groups">
        <DocsProse>
          <code>FaqCategories</code> filters by topic. <code>FaqGroup</code>{" "}
          keeps every topic on the page, so ⌘F still reaches them.
        </DocsProse>
        <FaqCategoriesDemo />
      </DocsSection>

      <DocsSection id="find-in-page" title="Find in page & rich answers">
        <DocsProse>
          ⌘F finds a collapsed answer and opens it. Compose{" "}
          <code>FaqQuestion</code> and <code>FaqAnswer</code> when the answer is
          not plain text.
        </DocsProse>
        <FaqComposableDemo />
      </DocsSection>

      <DocsSection id="api" title="API">
        <DocsProse>
          <code>FaqList</code> forwards every prop from{" "}
          <Link href="/component/accordion">Accordion</Link> (including{" "}
          <code>variant</code>, <code>indicator</code>, <code>multiple</code>,{" "}
          <code>hiddenUntilFound</code>, <code>value</code>,{" "}
          <code>defaultValue</code>, and <code>onValueChange</code>).
        </DocsProse>
        <DocsTable
          headers={["Component / Prop", "Type", "Default"]}
          rows={[
            [
              <code key="fa">Faq · align</code>,
              '"start" | "center"',
              '"start"',
            ],
            [
              <code key="fh">FaqHeader / FaqEyebrow / FaqTitle / FaqDescription</code>,
              "Section heading slots",
              "—",
            ],
            [
              <code key="fc">FaqCategories · categories / value / onValueChange</code>,
              "FaqCategoryOption[] / string / (value: string) => void",
              "—",
            ],
            [
              <code key="flist">FaqList · variant / indicator / multiple / hiddenUntilFound</code>,
              "Forwarded to Accordion",
              '"default" / "chevron" / false / true',
            ],
            [
              <code key="fg">FaqGroup · label / description</code>,
              "ReactNode / ReactNode",
              "—",
            ],
            [
              <code key="fi">FaqItem · value / question / answer / headingAs</code>,
              'string / ReactNode / ReactNode / "h2" | "h3" | "h4"',
              '— / — / — / "h3"',
            ],
            [
              <code key="fq">FaqQuestion · headingAs / indicator</code>,
              '"h2" | "h3" | "h4" / AccordionIndicator',
              '"h3" / inherits',
            ],
            [
              <code key="fan">FaqAnswer</code>,
              "AccordionPanel props",
              "—",
            ],
            [
              <code key="ff">FaqFooter</code>,
              "HTMLDivElement props",
              "—",
            ],
          ]}
        />
      </DocsSection>
    </DocsArticle>
  )
}
