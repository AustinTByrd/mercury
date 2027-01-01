import type { Metadata } from "next"
import Link from "next/link"

import { SwitchDemo } from "@/app/demos/switch-docs"
import { CodeBlock } from "@/components/site/code-block"
import {
  DocsArticle,
  DocsProse,
  DocsSection,
  DocsTable,
} from "@/components/site/docs-article"
import { getCatalogItem, installCommand } from "@/lib/catalog"

export const metadata: Metadata = {
  title: "Switch — Mercury",
  description:
    "A labeled toggle. The thumb stretches on hover and press, springs across the track, and can be dragged past the midpoint to flip.",
}

const toc = [
  { id: "overview", title: "Overview" },
  { id: "anatomy", title: "Anatomy" },
  { id: "form", title: "In a form" },
  { id: "api", title: "API" },
]

const formSample = `const weekly = form.watch("weekly")

<Switch
  checked={weekly}
  label="Send a weekly summary"
  onToggle={() => form.setValue("weekly", !weekly, { shouldDirty: true })}
/>`

export default function SwitchPage() {
  const item = getCatalogItem("switch")
  if (!item) return null

  return (
    <DocsArticle install={installCommand(item.slug)} lede={item.description} title={item.title} toc={toc}>
      <DocsSection id="anatomy" title="Anatomy">
        <DocsProse>
          Off, the track is the accent surface. On, it fills with primary. The
          thumb grows into a pill on hover, stretches further on press, and
          the label lifts from muted to foreground with the state.
        </DocsProse>
        <SwitchDemo />
      </DocsSection>
      <DocsSection id="form" title="In a form">
        <DocsProse>
          Switch already has a label, so it sits beside{" "}
          <Link href="/component/form">Form</Link> fields. Read{" "}
          <code>form.watch</code> and write <code>form.setValue</code>.
        </DocsProse>
        <CodeBlock>{formSample}</CodeBlock>
      </DocsSection>
      <DocsSection id="api" title="API">
        <DocsTable
          headers={["Prop", "Values", "Default"]}
          rows={[
            [<code key="p">label</code>, "string", "—"],
            [<code key="p">checked</code>, "boolean", "—"],
            [<code key="p">onToggle</code>, "() =&gt; void", "—"],
            [
              <code key="p">disabled</code>,
              "boolean",
              <code key="d">false</code>,
            ],
          ]}
        />
      </DocsSection>
    </DocsArticle>
  )
}
