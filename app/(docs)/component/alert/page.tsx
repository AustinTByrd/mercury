import type { Metadata } from "next"

import { AlertDemo } from "@/app/demos/alert-docs"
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
  title: "Alert — Mercury",
  description:
    "Compact inline banner with default, success, info, warning, and destructive variants. Not a full-page Error state.",
}

const toc = [
  { id: "overview", title: "Overview" },
  { id: "anatomy", title: "Anatomy" },
  {
    id: "variants",
    title: "Variants",
    items: [{ id: "variant", title: "Style" }],
  },
  { id: "api", title: "API" },
]

const usageSample = `import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"

<Alert>
  <AlertTitle>Heads up</AlertTitle>
  <AlertDescription>Short message for the current view.</AlertDescription>
</Alert>`

export default function AlertPage() {
  const item = getCatalogItem("alert")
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
          Pass an optional <code>icon</code> prop for a leading Heroicon.
        </DocsProse>
        <CodeBlock>{usageSample}</CodeBlock>
      </DocsSection>
      <DocsSection id="variants" title="Variants">
        <DocsSubsection id="variant" title="Style">
          <DocsProse>
            Use <code>variant=&quot;destructive&quot;</code> when the message
            needs <code>role=&quot;alert&quot;</code>.
          </DocsProse>
          <AlertDemo />
        </DocsSubsection>
      </DocsSection>
      <DocsSection id="api" title="API">
        <DocsTable
          headers={["Prop", "Values"]}
          rows={[
            [<code key="v">variant</code>, "default · success · info · warning · destructive"],
            [<code key="i">icon</code>, "React node"],
          ]}
        />
      </DocsSection>
    </DocsArticle>
  )
}