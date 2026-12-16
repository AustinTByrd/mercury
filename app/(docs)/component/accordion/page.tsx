import type { Metadata } from "next"

import {
  AccordionFindInPageDemo,
  AccordionPlaygroundDemo,
} from "@/app/demos/accordion-docs"
import {
  DocsArticle,
  DocsProse,
  DocsSection,
  DocsTable,
} from "@/components/site/docs-article"
import { getCatalogItem, installCommand } from "@/lib/catalog"

export const metadata: Metadata = {
  title: "Accordion — Mercury",
  description:
    "Base UI accordion with single or multi-expand, smooth height and indicator motion, keyboard navigation, and hidden=\"until-found\" enabled by default.",
}

const toc = [
  { id: "overview", title: "Overview" },
  { id: "variants", title: "Variants" },
  { id: "find-in-page", title: "Find in page" },
  { id: "api", title: "API" },
]

export default function AccordionPage() {
  const item = getCatalogItem("accordion")
  if (!item) return null

  return (
    <DocsArticle install={installCommand(item.slug)} lede={item.description} title={item.title} toc={toc}>
      <DocsSection id="variants" title="Variants">
        <DocsProse>
          <code>default</code> is hairlines. <code>contained</code> is one
          Elevated card. <code>separated</code> is a card per item. Height uses{" "}
          <code>--duration-standard</code>. Reduced motion snaps.
        </DocsProse>
        <AccordionPlaygroundDemo />
      </DocsSection>

      <DocsSection id="find-in-page" title="Find in page">
        <DocsProse>
          Closed panels stay in the DOM, so ⌘F can find them and open the match
          in place. <code>hiddenUntilFound</code> is on by default.
        </DocsProse>
        <AccordionFindInPageDemo />
      </DocsSection>

      <DocsSection id="api" title="API">
        <DocsProse>
          All Base UI <code>Accordion.Root</code>, <code>Accordion.Item</code>,{" "}
          <code>Accordion.Header</code>, <code>Accordion.Trigger</code>, and{" "}
          <code>Accordion.Panel</code> props pass through.
        </DocsProse>
        <DocsTable
          headers={["Component / Prop", "Type", "Default"]}
          rows={[
            [
              <code key="v">Accordion · variant</code>,
              '"default" | "contained" | "separated"',
              '"default"',
            ],
            [
              <code key="i">Accordion · indicator</code>,
              '"chevron" | "plus" | "none"',
              '"chevron"',
            ],
            [<code key="m">Accordion · multiple</code>, "boolean", "false"],
            [
              <code key="h">Accordion · hiddenUntilFound</code>,
              "boolean",
              "true",
            ],
            [
              <code key="dv">Accordion · defaultValue / value</code>,
              "Value[]",
              "[]",
            ],
            [
              <code key="iv">AccordionItem · value</code>,
              "Value",
              "auto-generated",
            ],
            [
              <code key="ti">AccordionTrigger · indicator</code>,
              '"chevron" | "plus" | "none"',
              "inherits Accordion",
            ],
            [
              <code key="pk">AccordionPanel · keepMounted</code>,
              "boolean",
              "false (DOM kept when hiddenUntilFound is true)",
            ],
          ]}
        />
      </DocsSection>
    </DocsArticle>
  )
}
