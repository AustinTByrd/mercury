import type { Metadata } from "next"
import Link from "next/link"

import {
  TextareaFooterDemo,
  TextareaGrowDemo,
  TextareaSizeDemo,
  TextareaStateDemo,
} from "@/app/demos/textarea-docs"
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
  title: "Textarea — Mercury",
  description:
    "Multi-line text field on the Input tokens: grows with the text between rows and maxRows, a character or word count, an optional grab handle, and invalid, read-only, and disabled states. Form wires it up as FormTextarea.",
}

const toc = [
  { id: "overview", title: "Overview" },
  { id: "grow", title: "Growth" },
  {
    id: "anatomy",
    title: "Anatomy",
    items: [
      { id: "footer", title: "Footer" },
    ],
  },
  {
    id: "variants",
    title: "Variants",
    items: [
      { id: "size", title: "Size" },
    ],
  },
  { id: "state", title: "State" },
  { id: "form", title: "In a form" },
  { id: "api", title: "API" },
]

const formSample = `const schema = z.object({
  note: z.string().max(200, "Keep the note under 200 characters."),
})

<Form form={form} onSubmit={save}>
  <FormTextarea
    count="characters"
    description="Delivery details or a gift message."
    label="Note"
    maxLength={200}
    name="note"
  />
  <FormSubmit>Save</FormSubmit>
</Form>`

export default function TextareaPage() {
  const item = getCatalogItem("textarea")
  if (!item) return null

  return (
    <DocsArticle install={installCommand(item.slug)} lede={item.description} title={item.title} toc={toc}>
      <DocsSection id="grow" title="Growth">
        <DocsProse>
          <code>rows</code> is the empty height. The field fits its text until{" "}
          <code>maxRows</code>, then it scrolls.
        </DocsProse>
        <TextareaGrowDemo />
      </DocsSection>
      <DocsSection id="anatomy" title="Anatomy">
        <DocsSubsection id="footer" title="Footer">
          <DocsProse>
            <code>characters</code> stops at <code>maxLength</code>.{" "}
            <code>words</code> is a soft limit against <code>maxWords</code>.{" "}
            <code>resizable</code> drags a whole line at a time, between{" "}
            <code>rows</code> and <code>maxRows</code>. Double-click returns to
            fit.
          </DocsProse>
          <TextareaFooterDemo />
        </DocsSubsection>
      </DocsSection>

      <DocsSection id="variants" title="Variants">
        <DocsSubsection id="size" title="Size">
          <DocsProse>
            Sizes match Input. Text stays 16px below <code>md</code> so iOS does
            not zoom on focus.
          </DocsProse>
          <TextareaSizeDemo />
        </DocsSubsection>
      </DocsSection>

      <DocsSection id="state" title="State">
        <DocsProse>
          Same states as Input. <code>invalid</code> sets{" "}
          <code>aria-invalid</code>. Read-only stays selectable. Disabled fades
          to half.
        </DocsProse>
        <TextareaStateDemo />
      </DocsSection>

      <DocsSection id="form" title="In a form">
        <DocsProse>
          Inside <Link href="/component/form">Form</Link>, use{" "}
          <code>FormTextarea</code>. Match <code>maxLength</code> to the
          schema&apos;s <code>max</code> so the count and the error agree.
        </DocsProse>
        <CodeBlock>{formSample}</CodeBlock>
      </DocsSection>

      <DocsSection id="api" title="API">
        <DocsProse>
          Accepts every native <code>textarea</code> prop, plus:
        </DocsProse>
        <DocsTable
          headers={["Prop", "Values", "Default"]}
          rows={[
            [<code key="p">size</code>, "sm · default · lg", <code key="d">default</code>],
            [<code key="p">rows</code>, "number", <code key="d">3</code>],
            [<code key="p">maxRows</code>, "number", <code key="d">12</code>],
            [<code key="p">count</code>, "characters · words", "—"],
            [<code key="p">maxWords</code>, "number", "—"],
            [<code key="p">resizable</code>, "boolean", <code key="d">false</code>],
            [<code key="p">invalid</code>, "boolean", <code key="d">false</code>],
            [<code key="p">submitOnModEnter</code>, "boolean", <code key="d">true</code>],
          ]}
        />
        <DocsProse>
          Cmd+Enter or Ctrl+Enter submits the parent form.{" "}
          <code>submitOnModEnter=&#123;false&#125;</code> turns that off.
        </DocsProse>
      </DocsSection>
    </DocsArticle>
  )
}
