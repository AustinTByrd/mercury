import type { Metadata } from "next"
import Link from "next/link"

import {
  ButtonIconDemo,
  ButtonLinkDemo,
  ButtonPillDemo,
  ButtonSizeDemo,
  ButtonStateDemo,
  ButtonVariantDemo,
} from "@/app/demos/button-docs"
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
  title: "Button — Mercury",
  description:
    "Base UI button on Mercury tokens: an elevated default plus five fallback variants, control-height sizes, inline icons, and the shared focus ring.",
}

const toc = [
  { id: "overview", title: "Overview" },
  {
    id: "anatomy",
    title: "Anatomy",
    items: [
      { id: "icon", title: "Icon" },
    ],
  },
  {
    id: "variants",
    title: "Variants",
    items: [
      { id: "variant", title: "Style" },
      { id: "size", title: "Size" },
      { id: "pill", title: "Pill" },
    ],
  },
  { id: "state", title: "State" },
  { id: "link", title: "Buttons and links" },
  { id: "api", title: "API" },
]

export default function ButtonPage() {
  const item = getCatalogItem("button")
  if (!item) return null

  return (
    <DocsArticle install={installCommand(item.slug)} lede={item.description} title={item.title} toc={toc}>
      <DocsSection id="anatomy" title="Anatomy">
        <DocsSubsection id="icon" title="Icon">
          <DocsProse>
            <code>data-icon=&quot;inline-start&quot;</code> or{" "}
            <code>&quot;inline-end&quot;</code> trims that side so the label stays
            centered. Icon-only buttons need an <code>aria-label</code>. Icons
            are Heroicons <code>16/solid</code>.
          </DocsProse>
          <ButtonIconDemo />
        </DocsSubsection>
      </DocsSection>

      <DocsSection id="variants" title="Variants">
        <DocsSubsection id="variant" title="Style">
          <DocsProse>
            Default first: a white surface, one short shadow above the page.
            Primary is the one action a view is about. Outlined sits beside a
            Default. Ghost is for toolbars. Destructive removes something. Link
            leaves the app.
          </DocsProse>
          <ButtonVariantDemo />
        </DocsSubsection>
        <DocsSubsection id="size" title="Size">
          <DocsProse>
            Heights follow the{" "}
            <Link href="/foundations/space#controls">control sizes</Link>, so a
            button lines up with an input. Keep adjacent controls on the same
            size.
          </DocsProse>
          <ButtonSizeDemo />
        </DocsSubsection>

        <DocsSubsection id="pill" title="Pill">
          <DocsProse>
            <code>pill</code> rounds any variant, with extra side padding so the
            label clears the curve. Icon-only sizes become circles. In a group,
            tighten the gap one step.
          </DocsProse>
          <ButtonPillDemo />
        </DocsSubsection>
      </DocsSection>

      <DocsSection id="state" title="State">
        <DocsProse>
          Disabled fades to half opacity and ignores the pointer. Pending work
          swaps in a <code>Spinner</code> and stays disabled, so the width barely
          moves.
        </DocsProse>
        <DocsProse>
          A label, icon, or loading change swaps in place and the width eases to
          fit. Timing follows <Link href="/component/motion">Motion</Link>.
          Reduced motion crossfades. Nothing animates on first render.
        </DocsProse>
        <ButtonStateDemo />
      </DocsSection>

      <DocsSection id="link" title="Buttons and links">
        <DocsProse>
          Buttons stay in the app. <code>link</code> leaves it, in a new tab,
          with an arrow.
        </DocsProse>
        <DocsProse>
          For an internal route, render a Next <code>Link</code> through{" "}
          <code>Button</code> with <code>nativeButton=&#123;false&#125;</code>.{" "}
          For bare markup that is not a <code>Button</code>, import{" "}
          <code>buttonVariants</code> from{" "}
          <code>@/components/ui/button-variants</code> (server-safe; calling it
          from the client <code>button</code> module fails in RSCs).
        </DocsProse>
        <ButtonLinkDemo />
        <CodeBlock>{`<Button nativeButton={false} render={<Link href="/foundations/color" />}>
  Read the foundations
  <ArrowRightIcon data-icon="inline-end" />
</Button>
<Button
  nativeButton={false}
  render={<a href="https://base-ui.com" rel="noreferrer" target="_blank" />}
  variant="link"
>
  Base UI docs
  <ArrowUpRightIcon data-icon="inline-end" />
</Button>`}</CodeBlock>
      </DocsSection>

      <DocsSection id="api" title="API">
        <DocsProse>
          Accepts every Base UI <code>Button</code> prop, plus:
        </DocsProse>
        <DocsTable
          headers={["Prop", "Values", "Default"]}
          rows={[
            [
              <code key="p">variant</code>,
              "default · primary · outlined · ghost · destructive · link",
              <code key="d">default</code>,
            ],
            [
              <code key="p">size</code>,
              "xs · sm · default · lg · icon-xs · icon-sm · icon · icon-lg",
              <code key="d">default</code>,
            ],
            [<code key="p">pill</code>, "boolean", <code key="d">false</code>],
          ]}
        />
      </DocsSection>
    </DocsArticle>
  )
}
