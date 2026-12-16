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

const usageSample = `import { FileUpload } from "@/components/ui/file-upload"

<FileUpload accept="image/*" onValueChange={setFiles} />`

const formSample = `<FormField
  control={form.control}
  name="attachment"
  render={({ field }) => (
  <>
    <FormLabel>Attachment</FormLabel>
    <FileUpload
      name={field.name}
      onValueChange={(files) => field.onChange(files?.[0])}
    />
    <FormMessage />
  </>
)} />`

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
        <CodeBlock>{usageSample}</CodeBlock>
      </DocsSection>
      <DocsSection id="form" title="In a form">
        <DocsProse>
          There is no <code>FormFileUpload</code> yet — wrap{" "}
          <code>FileUpload</code> in <Link href="/component/form">Form</Link>{" "}
          <code>FormField</code> and map <code>onChange</code> to the field
          value (usually a single <code>File</code> or a custom list).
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