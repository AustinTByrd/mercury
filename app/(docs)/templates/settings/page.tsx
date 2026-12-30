import type { Metadata } from "next"
import Link from "next/link"

import {
  DocsArticle,
  DocsProse,
  DocsSection,
  DocsTable,
} from "@/components/site/docs-article"
import { getCatalogItem, installCommand } from "@/lib/catalog"

export const metadata: Metadata = {
  title: "Settings — Mercury",
  description:
    "A full settings screen with section nav, a save bar, a warning before leaving, and a delete that asks for the name.",
}

const toc = [
  { id: "overview", title: "Overview" },
  { id: "preview", title: "Preview" },
  { id: "saving", title: "Saving" },
  { id: "your-data", title: "Your data" },
]

export default function SettingsTemplatePage() {
  const item = getCatalogItem("settings")
  if (!item) return null

  return (
    <DocsArticle
      install={installCommand(item.slug)}
      lede={item.description}
      title={item.title}
      toc={toc}
      wide
    >
      <DocsSection id="preview" title="Preview">
        <DocsProse>
          Change a field, then switch sections. The edit stays, and the bar says
          where it is. <Link href="/preview/settings">Open it full screen</Link>.
        </DocsProse>
        <div className="h-[600px] overflow-hidden rounded-xl border border-border">
          <iframe
            className="size-[125%] max-w-none origin-top-left scale-80 bg-background"
            src="/preview/settings"
            title="Settings template"
          />
        </div>
      </DocsSection>

      <DocsSection id="saving" title="Saving">
        <DocsProse>
          One form covers every section, so one save sends them all. To see a
          save fail and then work,{" "}
          <Link href="/preview/settings/failed-save">open the failed save</Link>.
        </DocsProse>
        <DocsTable
          headers={["When", "What happens"]}
          rows={[
            ["Something changed", "The bar names the sections with changes"],
            ["A field is wrong", "Its section opens, and the field takes focus"],
            ["The server refuses a field", "The same. Try acme as the workspace address"],
            ["The save fails", "Nothing is lost, and the button becomes Try again"],
            ["Someone leaves with changes", "A dialog asks first. Closing the tab uses the browser’s own prompt"],
          ]}
        />
        <DocsProse>
          The browser’s Back button leaves the page without asking, because
          Next.js cannot hold it. Back between sections keeps the changes.
        </DocsProse>
      </DocsSection>

      <DocsSection id="your-data" title="Your data">
        <DocsProse>
          The command adds a page at <code>/settings</code> and its parts in{" "}
          <code>components/settings</code>. Nothing is stored until you connect a
          server.
        </DocsProse>
        <DocsTable
          headers={["File", "What to change"]}
          rows={[
            [<code key="f">data.ts</code>, "The fields and their rules, the sections, and the save and delete calls"],
            [<code key="f">sections.tsx</code>, "What each section shows"],
            [<code key="f">settings-nav.tsx</code>, "Section icons"],
            [<code key="f">page.tsx</code>, "Pass initial values, and backHref for Back to app"],
          ]}
        />
        <DocsProse>
          The fields come from <Link href="/component/input">Input</Link>,{" "}
          <Link href="/component/select">Select</Link>, and{" "}
          <Link href="/component/switch">Switch</Link>.
        </DocsProse>
      </DocsSection>
    </DocsArticle>
  )
}
