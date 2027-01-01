import type { Metadata } from "next"
import Link from "next/link"

import { CheckboxDemo } from "@/app/demos/checkbox-docs"
import { CodeBlock } from "@/components/site/code-block"
import {
  DocsArticle,
  DocsProse,
  DocsSection,
  DocsTable,
} from "@/components/site/docs-article"
import { getCatalogItem, installCommand } from "@/lib/catalog"

export const metadata: Metadata = {
  title: "Checkbox — Mercury",
  description:
    "A hairline square. Checked, it fills with foreground and a surface-colored Heroicons check. Pair with Field.",
}

const toc = [
  { id: "overview", title: "Overview" },
  { id: "anatomy", title: "Anatomy" },
  { id: "form", title: "In a form" },
  { id: "api", title: "API" },
]

const formSample = `<FormField label="Email me about this order" name="agree" orientation="horizontal">
  {(field, _invalid, control) => (
    <Checkbox
      {...control}
      checked={field.value}
      onCheckedChange={field.onChange}
    />
  )}
</FormField>`

export default function CheckboxPage() {
  const item = getCatalogItem("checkbox")
  if (!item) return null

  return (
    <DocsArticle install={installCommand(item.slug)} lede={item.description} title={item.title} toc={toc}>
      <DocsSection id="anatomy" title="Anatomy">
        <DocsProse>
          16px. <code>indeterminate</code> is the select-all over a partial set.
          Clicking it reports <code>true</code>.
        </DocsProse>
        <CheckboxDemo />
      </DocsSection>
      <DocsSection id="form" title="In a form">
        <DocsProse>
          Inside <Link href="/component/form">Form</Link>, wrap Checkbox in{" "}
          <code>FormField</code> with <code>orientation=&quot;horizontal&quot;</code>.
          Spread <code>control</code>, and bind <code>checked</code> and{" "}
          <code>onCheckedChange</code>.
        </DocsProse>
        <CodeBlock>{formSample}</CodeBlock>
      </DocsSection>
      <DocsSection id="api" title="API">
        <DocsProse>
          Accepts every Base UI <code>Checkbox</code> prop, plus:
        </DocsProse>
        <DocsTable
          headers={["Prop", "Values", "Default"]}
          rows={[
            [<code key="p">checked</code>, "boolean", "—"],
            [
              <code key="p">defaultChecked</code>,
              "boolean",
              <code key="d">false</code>,
            ],
            [
              <code key="p">indeterminate</code>,
              "boolean",
              <code key="d">false</code>,
            ],
            [
              <code key="p">onCheckedChange</code>,
              "(checked: boolean) => void",
              "—",
            ],
          ]}
        />
      </DocsSection>
    </DocsArticle>
  )
}
