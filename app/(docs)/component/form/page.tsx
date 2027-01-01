import type { Metadata } from "next"
import Link from "next/link"

import { FormDemo, FormFieldsDemo } from "@/app/demos/form-docs"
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
  title: "Form — Mercury",
  description:
    "Zod field errors, a root error, and a submit button that spins while pending.",
}

const toc = [
  { id: "overview", title: "Overview" },
  { id: "anatomy", title: "Anatomy" },
  {
    id: "fields",
    title: "Fields",
    items: [
      { id: "text", title: "Text" },
      { id: "other", title: "Other controls" },
    ],
  },
  { id: "state", title: "State" },
  { id: "when", title: "When to use it" },
  { id: "api", title: "API" },
]

const switchSample = `const weekly = form.watch("weekly")

<Switch
  checked={weekly}
  label="Send a weekly summary"
  onToggle={() => form.setValue("weekly", !weekly, { shouldDirty: true })}
/>`

export default function FormPage() {
  const item = getCatalogItem("form")
  if (!item) return null

  return (
    <DocsArticle install={installCommand(item.slug)} lede={item.description} title={item.title} toc={toc}>
      <DocsSection id="anatomy" title="Anatomy">
        <DocsProse>
          Start with a Zod schema and <code>useMercuryForm</code>.{" "}
          <code>Form</code> owns submit and pending. Fields sit in a group.{" "}
          <code>FormRootError</code> is the server message.{" "}
          <code>FormSubmit</code> is the action. A whole settings screen starts
          from the <Link href="/templates/settings">Settings</Link> template.
        </DocsProse>
        <FormDemo />
      </DocsSection>

      <DocsSection id="fields" title="Fields">
        <DocsSubsection id="text" title="Text">
          <DocsProse>
            <code>FormInput</code> and <code>FormTextarea</code> take{" "}
            <code>name</code>, <code>label</code>, and optional{" "}
            <code>description</code>. They wire the schema error and go
            read-only while the form submits, so the values sent are the values
            shown. Pass through{" "}
            <Link href="/component/input">Input</Link> and{" "}
            <Link href="/component/textarea">Textarea</Link> props such as{" "}
            <code>type</code>, <code>start</code>, and <code>maxLength</code>.
          </DocsProse>
        </DocsSubsection>
        <DocsSubsection id="other" title="Other controls">
          <DocsProse>
            <Link href="/component/select">Select</Link>,{" "}
            <Link href="/component/checkbox">Checkbox</Link>,{" "}
            <Link href="/component/date-picker">Date picker</Link>, and{" "}
            <Link href="/component/file-upload">File upload</Link> go through{" "}
            <code>FormField</code>. Spread <code>control</code> onto the
            trigger or box. Checkbox uses <code>checked</code> and{" "}
            <code>onCheckedChange</code>. Select uses <code>value</code> and{" "}
            <code>onValueChange</code>. Disable those controls with{" "}
            <code>form.formState.isSubmitting</code>.{" "}
            <Link href="/component/switch">Switch</Link> already has a label, so
            bind it with <code>watch</code> and <code>setValue</code>.
          </DocsProse>
          <FormFieldsDemo />
          <CodeBlock>{switchSample}</CodeBlock>
        </DocsSubsection>
      </DocsSection>

      <DocsSection id="state" title="State">
        <DocsProse>
          Submit with an empty name to see a field error. The values stay.
          Submit <code>a@taken.test</code> to see a root error after pending.
          While pending, text fields are read-only and the button shows Spinner
          and stays disabled. A successful save keeps the values.
        </DocsProse>
      </DocsSection>

      <DocsSection id="when" title="When to use it">
        <DocsProse>
          Use Form when the page saves several values against a schema: create,
          edit, invite, settings. A reply box, a search field, or{" "}
          <Link href="/component/table#edit">editing a value where it sits</Link>{" "}
          can stay a native form.
        </DocsProse>
      </DocsSection>

      <DocsSection id="api" title="API">
        <DocsTable
          headers={["Export", "Role"]}
          rows={[
            [
              <code key="u">useMercuryForm</code>,
              "Zod + react-hook-form. Pass the schema, then optional useForm props.",
            ],
            [
              <code key="f">Form</code>,
              "Owns pending state, FieldGroup, and onSubmit. Needs the form from useMercuryForm.",
            ],
            [
              <code key="fi">FormInput / FormTextarea</code>,
              "Wired text fields with label, description, and schema errors.",
            ],
            [
              <code key="ff">FormField</code>,
              <>
                Label, description, and error around any control. The render
                prop gets <code>field</code>, <code>invalid</code>, and{" "}
                <code>control</code> (<code>id</code>, <code>aria-invalid</code>
                , <code>aria-describedby</code>). Optional{" "}
                <code>labelAside</code>, <code>orientation</code>, and{" "}
                <code>disabled</code>.
              </>,
            ],
            [
              <code key="fr">FormRootError</code>,
              'Renders form.setError("root") messages.',
            ],
            [
              <code key="fs">FormSubmit</code>,
              <>
                Submit button with Spinner. Optional <code>pendingLabel</code>{" "}
                (default &quot;Saving&quot;) and <code>variant</code>.
              </>,
            ],
          ]}
        />
      </DocsSection>
    </DocsArticle>
  )
}
