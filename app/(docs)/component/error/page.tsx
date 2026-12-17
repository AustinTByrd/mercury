import type { Metadata } from "next"
import Link from "next/link"

import { ErrorDemo } from "@/app/demos/states-docs"
import { CodeBlock } from "@/components/site/code-block"
import {
  DocsArticle,
  DocsProse,
  DocsSection,
  DocsTable,
} from "@/components/site/docs-article"
import { getCatalogItem, installCommand } from "@/lib/catalog"

export const metadata: Metadata = {
  title: "Error — Mercury",
  description: "Error state with an icon slot, a title, one sentence, and actions.",
}

const toc = [
  { id: "overview", title: "Overview" },
  { id: "anatomy", title: "Anatomy" },
  { id: "api", title: "API" },
]

const sample = `<ErrorState
  icon={<ExclamationCircleIcon />}
  title="Orders didn't load"
  description="The orders could not be loaded. Your place in the list is unchanged."
  actions={<Button>Try again</Button>}
/>`

export default function ErrorPage() {
  const item = getCatalogItem("error")
  if (!item) return null

  return (
    <DocsArticle install={installCommand(item.slug)} lede={item.description} title={item.title} toc={toc}>
      <DocsSection id="anatomy" title="Anatomy">
        <DocsProse>
          Same frame as Empty. Say what failed and what still holds. For page
          loading, wrap the view in{" "}
          <Link href="/component/skeleton">Skeleton</Link> and pass ErrorState
          as <code>error</code>.
        </DocsProse>
        <ErrorDemo />
        <CodeBlock>{sample}</CodeBlock>
      </DocsSection>

      <DocsSection id="api" title="API">
        <DocsTable
          headers={["Prop", "Type", "Default"]}
          rows={[
            [<code key="i">icon</code>, "ReactNode", "—"],
            [<code key="t">title</code>, "string", "—"],
            [<code key="d">description</code>, "string", "—"],
            [<code key="a">actions</code>, "ReactNode", "—"],
          ]}
        />
      </DocsSection>
    </DocsArticle>
  )
}
