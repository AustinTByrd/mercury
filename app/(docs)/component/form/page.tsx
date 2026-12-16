import type { Metadata } from "next"

import { FormDemo } from "@/app/demos/form-docs"
import { CodeBlock } from "@/components/site/code-block"
import {
  DocsArticle,
  DocsProse,
  DocsSection,
  DocsTable,
} from "@/components/site/docs-article"
import { getCatalogItem, installCommand } from "@/lib/catalog"

export const metadata: Metadata = {
  title: "Form — Mercury",
  description:
    "react-hook-form and zod. Field errors, a root error, and a submit button that shows Spinner while pending.",
}

const toc = [
  { id: "overview", title: "Overview" },
  { id: "anatomy", title: "Anatomy" },
  { id: "api", title: "API" },
]

const sample = `const schema = z.object({
  email: z.string().email("Enter a valid email."),
})

const form = useMercuryForm(schema, {
  defaultValues: { email: "" },
})

<Form
  form={form}
  onSubmit={async (values) => {
    const error = await save(values)
    if (error) {
      form.setError("root", { message: error })
    }
  }}
>
  <FormInput label="Email" name="email" type="email" />
  <FormRootError />
  <FormSubmit>Save</FormSubmit>
</Form>`

export default function FormPage() {
  const item = getCatalogItem("form")
  if (!item) return null

  return (
    <DocsArticle install={installCommand(item.slug)} lede={item.description} title={item.title} toc={toc}>
      <DocsSection id="anatomy" title="Anatomy">
        <DocsProse>
          Submit an empty name to see a field error. The values stay. Submit{" "}
          <code>a@taken.test</code> to see a root error after the pending
          state. A successful save keeps the values and confirms below the
          button.
        </DocsProse>
        <FormDemo />
        <CodeBlock>{sample}</CodeBlock>
      </DocsSection>

      <DocsSection id="api" title="API">
        <DocsTable
          headers={["Export", "Role"]}
          rows={[
            [
              <code key="u">useMercuryForm</code>,
              "zod + react-hook-form. Pass the schema, then optional useForm props.",
            ],
            [
              <code key="f">Form</code>,
              "Owns pending state, FieldGroup, and onSubmit.",
            ],
            [
              <code key="fi">FormInput / FormTextarea</code>,
              "Wired fields with label, description, and schema errors.",
            ],
            [
              <code key="fr">FormRootError</code>,
              "Renders form.setError(\"root\") messages.",
            ],
            [
              <code key="fs">FormSubmit</code>,
              <>
                Submit button with Spinner. Optional{" "}
                <code>pendingLabel</code> (default &quot;Saving&quot;).
              </>,
            ],
          ]}
        />
      </DocsSection>
    </DocsArticle>
  )
}
