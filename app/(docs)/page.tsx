import type { Metadata } from "next"
import Link from "next/link"

import { DocsArticle, DocsProse, DocsSection } from "@/components/site/docs-article"
import { starterUrl, setupUrl } from "@/lib/kit-settings"

export const metadata: Metadata = {
  title: "Quick start — Mercury",
  description:
    "Install the kit, then the decisions an agent should follow: elevated default buttons, surface lift, focus that matches hover, and page states.",
}

const toc = [
  { id: "overview", title: "Overview" },
  { id: "decisions", title: "Decisions" },
]

export default function Home() {
  return (
    <DocsArticle
      install={[
        `npx shadcn@latest create -n my-app -t next ${starterUrl()}`,
        `npx shadcn@latest add ${setupUrl()} --overwrite`,
      ]}
      lede="Install with the commands below, or open Customize on the right to copy a tailored agent prompt."
      title="Quick start"
      toc={toc}
    >
      <DocsSection id="decisions" title="Decisions">
        <ul className="flex flex-col gap-3 text-base text-foreground/80">
          <li>
            The default button is an elevated surface, one short shadow above
            the page. Primary is the one action a view is about.
          </li>
          <li>
            Menus lift two surface steps. Dialogs lift four. The shadow stays
            fixed, so a menu still reads as a menu inside a dialog.
          </li>
          <li>
            Keyboard focus matches hover. Opt into a ring with{" "}
            <code>focusStyle=&quot;ring&quot;</code>.
          </li>
          <li>
            Page loading is Skeleton. A submitting button uses Spinner and stays
            disabled.
          </li>
          <li>Faq, Highlight, and Lightbox stay a la carte.</li>
        </ul>
        <DocsProse>
          The full list is <Link href="/guidelines">Design guidelines</Link>.
          Hand an agent <Link href="/llms.txt">/llms.txt</Link>.
        </DocsProse>
      </DocsSection>
    </DocsArticle>
  )
}
