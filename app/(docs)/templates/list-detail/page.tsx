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
  title: "List and detail — Mercury",
  description:
    "An inbox beside the open conversation, with arrow keys, unread states, and one column on a phone.",
}

const toc = [
  { id: "overview", title: "Overview" },
  { id: "preview", title: "Preview" },
  { id: "narrow", title: "One column" },
  { id: "your-data", title: "Your data" },
  { id: "keyboard", title: "Keyboard" },
]

export default function ListDetailTemplatePage() {
  const item = getCatalogItem("list-detail")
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
          Pick a conversation, then use the arrow keys.{" "}
          <Link href="/preview/list-detail">Open it full screen</Link>.
        </DocsProse>
        {/* Drawn larger and scaled to fit, so both columns have room. */}
        <div className="h-[600px] overflow-hidden rounded-xl border border-border">
          <iframe
            className="size-[125%] max-w-none origin-top-left scale-80 bg-background sm:size-[150%] sm:scale-[0.6667]"
            src="/preview/list-detail"
            title="List and detail template"
          />
        </div>
      </DocsSection>

      <DocsSection id="narrow" title="One column">
        <DocsProse>
          Under 672px the conversation covers the list. It measures its own
          space, so an open sidebar counts too. The list stays where it was
          underneath, and Back returns to the same row.
        </DocsProse>
        <DocsProse>
          The open conversation is in the URL, so a link opens it. Moving between
          conversations adds nothing to the history, so the browser’s Back button
          goes to the list as well.
        </DocsProse>
      </DocsSection>

      <DocsSection id="your-data" title="Your data">
        <DocsProse>
          The command adds a page at <code>/inbox</code> and its parts in{" "}
          <code>components/inbox</code>. Changes stay in memory until you connect
          a server.
        </DocsProse>
        <DocsTable
          headers={["File", "What to change"]}
          rows={[
            [<code key="f">data.ts</code>, "The sample conversations, who is signed in, and sending a reply"],
            [<code key="f">inbox.tsx</code>, "The views, search, and what archiving does"],
            [<code key="f">conversation-list.tsx</code>, "What a row shows"],
            [<code key="f">conversation-view.tsx</code>, "The open conversation and its actions"],
          ]}
        />
        <DocsProse>
          Archiving confirms with a <Link href="/component/toast">Toast</Link>, so
          mount its provider if your app did not start from Mercury. To open rows
          from a table or a wider list, use a{" "}
          <Link href="/component/pane">Pane</Link> instead.
        </DocsProse>
      </DocsSection>

      <DocsSection id="keyboard" title="Keyboard">
        <DocsTable
          headers={["Key", "What it does"]}
          rows={[
            ["Up, Down, Home, End", "Move between conversations. Side by side, each one opens as you reach it"],
            ["Enter", "Open the conversation. Press it again to move into it"],
            ["E", "Archive, from the list"],
            ["U", "Mark as unread or read, from the list"],
            ["Escape", "Return to the list"],
            ["Command or Control with Enter", "Send the reply"],
          ]}
        />
      </DocsSection>
    </DocsArticle>
  )
}
