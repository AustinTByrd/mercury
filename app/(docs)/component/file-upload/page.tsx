import type { Metadata } from "next"
import Link from "next/link"

import { FileUploadDemo } from "@/app/demos/file-upload-docs"
import { CodeBlock } from "@/components/site/code-block"
import {
  DocsArticle,
  DocsProse,
  DocsSection,
  DocsTable,
} from "@/components/site/docs-article"
import { getCatalogItem, installCommand } from "@/lib/catalog"

export const metadata: Metadata = {
  title: "File upload — Mercury",
  description:
    "Styled label and hidden file input with optional drag-and-drop and filename display. Wire it through FormField when you need schema validation.",
}

const toc = [
  { id: "overview", title: "Overview" },
  { id: "drop-target", title: "Drop target" },
  { id: "form", title: "In a form" },
  { id: "api", title: "API" },
]

const formSample = `<FormField label="Attachment" name="attachment">
  {(field, _invalid, control) => (
    <FileUpload
      {...control}
      onValueChange={(files) => field.onChange(files)}
      value={field.value}
    />
  )}
</FormField>`

export default function FileUploadPage() {
  const item = getCatalogItem("file-upload")
  if (!item) return null

  return (
    <DocsArticle install={installCommand(item.slug)} lede={item.description} title={item.title} toc={toc}>
      <DocsSection id="drop-target" title="Drop target">
        <DocsProse>
          A dashed drop target with a hidden <code>type=&quot;file&quot;</code>{" "}
          input. <code>label</code> and <code>hint</code> describe the target;
          chosen filenames appear below with a clear control.
        </DocsProse>
        <FileUploadDemo />
      </DocsSection>
      <DocsSection id="form" title="In a form">
        <DocsProse>
          There is no <code>FormFileUpload</code>. Inside{" "}
          <Link href="/component/form">Form</Link>, wrap{" "}
          <code>FileUpload</code> in <code>FormField</code>, spread{" "}
          <code>control</code> onto it, and set the field value from{" "}
          <code>onValueChange</code>.
        </DocsProse>
        <CodeBlock>{formSample}</CodeBlock>
      </DocsSection>
      <DocsSection id="api" title="API">
        <DocsTable
          headers={["Prop", "Values"]}
          rows={[
            [<code key="p">accept</code>, "Native file accept string"],
            [<code key="p">multiple</code>, "Allow more than one file"],
            [<code key="p">label</code>, 'Primary text; default "Upload a file"'],
            [<code key="p">hint</code>, "Secondary hint under the label"],
            [<code key="p">onValueChange</code>, "Called with FileList or null"],
          ]}
        />
      </DocsSection>
    </DocsArticle>
  )
}