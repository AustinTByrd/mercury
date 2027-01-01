import type { Metadata } from "next"
import Link from "next/link"

import { DocsArticle, DocsProse, DocsSection } from "@/components/site/docs-article"

export const metadata: Metadata = {
  title: "Design guidelines — Mercury",
  description:
    "The decisions an agent will otherwise invent: buttons, overlays, page states, focus, type, space, and icons.",
}

const toc = [
  { id: "overview", title: "Overview" },
  { id: "decisions", title: "Decisions" },
  { id: "foundations", title: "Foundations" },
]

export default function GuidelinesPage() {
  return (
    <DocsArticle
      lede="The choices an agent will otherwise invent."
      title="Design guidelines"
      toc={toc}
    >
      <DocsSection id="decisions" title="Decisions">
        <DocsProse>
          These are the calls that depend on the page.{" "}
          <Link href="/component/guardrails">Guardrails</Link> check the ones a
          linter can decide.
        </DocsProse>
        <ul className="flex flex-col gap-3 text-base text-foreground/80">
          <li>
            <Link href="/component/button">Button</Link> default is the elevated
            surface. Primary is the one action a view is about. Destructive
            removes something. Link leaves the app.
          </li>
          <li>
            Dialog is a modal. Sheet is side detail. Drawer is swipe or mobile.
            Popover is anchored and interactive. Tooltip is a read-only label.
            Menu is actions. Select is one option. Combobox searches.
          </li>
          <li>
            Menus lift 2. Dialogs lift 4. Wrap a custom panel in{" "}
            <Link href="/component/elevated">Elevated</Link>. The shadow stays
            fixed.
          </li>
          <li>
            Page loading is <Link href="/component/skeleton">Skeleton</Link>.{" "}
            <Link href="/component/empty">Empty</Link> is an empty view;{" "}
            EmptyState is only an onboarding or fix-flow takeover. A failed page
            is <Link href="/component/error">ErrorState</Link>. An inline banner
            is <Link href="/component/alert">Alert</Link>. A submitting button
            uses Spinner and stays disabled.
          </li>
          <li>
            A validated save uses <Link href="/component/form">Form</Link>:{" "}
            <code>useMercuryForm</code>, <code>FormInput</code> or{" "}
            <code>FormTextarea</code> for text, and <code>FormField</code> for
            other controls. A reply box or a search field can stay a native
            form.
          </li>
          <li>
            Keyboard focus matches hover. Opt into a ring with{" "}
            <code>focusStyle=&quot;ring&quot;</code> on{" "}
            <code>MercuryProvider</code>.
          </li>
          <li>
            Geist for UI and body. Geist Serif (<code>font-display</code>) from{" "}
            <code>text-xl</code> up. Long-form copy uses <code>prose</code>.
          </li>
          <li>
            Space on the 4px soft grid: 4px inside components, 8px for page and
            section. Assign by proximity and nesting — related or nested closer,
            separate groups farther. Use <code>gap-*</code>, not{" "}
            <code>space-y-*</code>. Use <code>size-*</code> when width and height
            match.
          </li>
          <li>
            Heroicons <code>16/solid</code> inside controls,{" "}
            <code>24/outline</code> on Empty and Error.
          </li>
          <li>
            Sidebar <code>resize</code> is <code>none</code> unless a learnable
            rail is the point.
          </li>
          <li>Faq, Highlight, Lightbox, and Sound stay a la carte.</li>
          <li>
            <Link href="/component/sound">Sound</Link> defaults off in{" "}
            <code>SoundProvider</code>. Do not wire audio into CRUD apps
            unprompted, keep text inputs silent by default, and never cue on
            hover or continuous drags.
          </li>
          <li>
            Base UI uses <code>render</code>, not Radix <code>asChild</code>.
          </li>
        </ul>
      </DocsSection>

      <DocsSection id="foundations" title="Foundations">
        <DocsProse>
          Specimens live on{" "}
          <Link href="/foundations/color">Color</Link>,{" "}
          <Link href="/foundations/typography">Typography</Link>,{" "}
          <Link href="/foundations/space">Space</Link>,{" "}
          <Link href="/foundations/shape">Shape</Link>, and{" "}
          <Link href="/foundations/breakpoints">Breakpoints</Link>.{" "}
          <code>text-primary</code> is for links and controls, not for a word in a
          sentence.
        </DocsProse>
      </DocsSection>
    </DocsArticle>
  )
}
