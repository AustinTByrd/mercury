import type { Metadata } from "next"
import Link from "next/link"

import {
  InputLabelDemo,
  InputSizeDemo,
  InputSlotDemo,
  InputStateDemo,
  InputVariantDemo,
} from "@/app/demos/input-docs"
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
  title: "Input — Mercury",
  description:
    "Base UI text input on Mercury tokens: a bordered default or a filled muted wash, control-height sizes, start and end slots, a pending check, and invalid, read-only, and disabled states. Form wires it up as FormInput.",
}

const toc = [
  { id: "overview", title: "Overview" },
  {
    id: "anatomy",
    title: "Anatomy",
    items: [
      { id: "label", title: "Label" },
      { id: "slots", title: "Slots" },
    ],
  },
  {
    id: "variants",
    title: "Variants",
    items: [
      { id: "variant", title: "Style" },
      { id: "size", title: "Size" },
    ],
  },
  { id: "state", title: "State" },
  { id: "form", title: "In a form" },
  { id: "api", title: "API" },
]

const formSample = `<Form form={form} onSubmit={save}>
  <FormInput
    autoComplete="email"
    description="We send the receipt here."
    label="Email"
    name="email"
    start={<EnvelopeIcon />}
    type="email"
  />
  <FormSubmit>Save</FormSubmit>
</Form>`

export default function InputPage() {
  const item = getCatalogItem("input")
  if (!item) return null

  return (
    <DocsArticle install={installCommand(item.slug)} lede={item.description} title={item.title} toc={toc}>
      <DocsSection id="anatomy" title="Anatomy">
        <DocsSubsection id="label" title="Label">
          <DocsProse>
            <code>label</code> focuses the field. <code>labelAside</code> marks
            the rarer case, not every field. Without a label, the field still
            needs an <code>aria-label</code>. The label sits in from the left
            by about a third of the field’s corner radius, so it lines up with
            the rounded box.
          </DocsProse>
          <InputLabelDemo />
        </DocsSubsection>
        <DocsSubsection id="slots" title="Slots">
          <DocsProse>
            <code>start</code> and <code>end</code> sit inside the border, so the
            box is one control. A press outside a button puts the caret in the
            field. Icon-only actions need an <code>aria-label</code>.
          </DocsProse>
          <InputSlotDemo />
        </DocsSubsection>
      </DocsSection>

      <DocsSection id="variants" title="Variants">
        <DocsSubsection id="variant" title="Style">
          <DocsProse>
            Default is a hairline on a lifted surface. <code>filled</code> is a
            muted wash until focus, then it matches default. Invalid draws a
            destructive edge on either.
          </DocsProse>
          <InputVariantDemo />
        </DocsSubsection>

        <DocsSubsection id="size" title="Size">
          <DocsProse>
            Heights follow the{" "}
            <Link href="/foundations/space#controls">control sizes</Link>. Text
            stays 16px below <code>md</code> so iOS does not zoom on focus.
          </DocsProse>
          <InputSizeDemo />
        </DocsSubsection>
      </DocsSection>

      <DocsSection id="state" title="State">
        <DocsProse>
          <code>invalid</code> sets <code>aria-invalid</code> and points{" "}
          <code>aria-describedby</code> at the message. <code>pending</code>{" "}
          adds a Spinner and <code>aria-busy</code> without blocking typing.
          Read-only stays selectable. Disabled fades to half and leaves the
          submit.
        </DocsProse>
        <InputStateDemo />
      </DocsSection>

      <DocsSection id="form" title="In a form">
        <DocsProse>
          Inside <Link href="/component/form">Form</Link>, use{" "}
          <code>FormInput</code>. It wires the schema error and turns read-only
          while submitting, so the values sent are the values shown.
        </DocsProse>
        <CodeBlock>{formSample}</CodeBlock>
      </DocsSection>

      <DocsSection id="api" title="API">
        <DocsProse>
          Accepts every Base UI <code>Input</code> prop, plus:
        </DocsProse>
        <DocsTable
          headers={["Prop", "Values", "Default"]}
          rows={[
            [<code key="p">variant</code>, "default · filled", <code key="d">default</code>],
            [<code key="p">size</code>, "sm · default · lg", <code key="d">default</code>],
            [<code key="p">label</code>, "ReactNode", "—"],
            [<code key="p">labelAside</code>, "ReactNode", "—"],
            [<code key="p">start</code>, "ReactNode", "—"],
            [<code key="p">end</code>, "ReactNode", "—"],
            [<code key="p">pending</code>, "boolean", <code key="d">false</code>],
            [<code key="p">invalid</code>, "boolean", <code key="d">false</code>],
            [
              <code key="p">clearable</code>,
              "boolean",
              <span key="d">
                <code>true</code> for <code>type=&quot;search&quot;</code>
              </span>,
            ],
          ]}
        />
        <DocsProse>
          <code>className</code> sizes the bordered box. <code>ref</code> and
          native attributes reach the <code>&lt;input&gt;</code>.
        </DocsProse>
      </DocsSection>
    </DocsArticle>
  )
}
