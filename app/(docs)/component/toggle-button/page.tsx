import type { Metadata } from "next"

import {
  ToggleButtonGroupDemo,
  ToggleButtonSizeDemo,
  ToggleButtonStateDemo,
} from "@/app/demos/toggle-button-docs"
import {
  DocsArticle,
  DocsProse,
  DocsSection,
  DocsSubsection,
  DocsTable,
} from "@/components/site/docs-article"
import { getCatalogItem, installCommand } from "@/lib/catalog"

export const metadata: Metadata = {
  title: "Toggle button — Mercury",
  description:
    "Base UI toggle on the default Button: raised when off, flat on a muted fill when selected. Control-height sizes, inline icons, and a group for single or multiple selection.",
}

const toc = [
  { id: "overview", title: "Overview" },
  { id: "state", title: "State" },
  {
    id: "variants",
    title: "Variants",
    items: [
      { id: "size", title: "Size" },
    ],
  },
  { id: "group", title: "Group" },
  { id: "api", title: "API" },
]

export default function ToggleButtonPage() {
  const item = getCatalogItem("toggle-button")
  if (!item) return null

  return (
    <DocsArticle install={installCommand(item.slug)} lede={item.description} title={item.title} toc={toc}>
      <DocsSection id="state" title="State">
        <DocsProse>
          Off, it is the default Button. Press dips to 95% and selected settles
          at 97% on a muted fill, label in foreground. Press again and it returns
          to full size. <code>aria-pressed</code> carries the state.
        </DocsProse>
        <ToggleButtonStateDemo />
      </DocsSection>
      <DocsSection id="variants" title="Variants">
        <DocsSubsection id="size" title="Size">
          <DocsProse>
            Sizes match Button. Icon-only toggles need an <code>aria-label</code>{" "}
            that names the setting. <code>aria-pressed</code> already says
            whether it is on.
          </DocsProse>
          <ToggleButtonSizeDemo />
        </DocsSubsection>
      </DocsSection>

      <DocsSection id="group" title="Group">
        <DocsProse>
          One selected at a time, and pressing it again clears it.{" "}
          <code>multiple</code> is for independent settings. Arrows move between
          them.
        </DocsProse>
        <ToggleButtonGroupDemo />
      </DocsSection>

      <DocsSection id="api" title="API">
        <DocsProse>Accepts every Base UI <code>Toggle</code> prop, plus:</DocsProse>
        <DocsTable
          headers={["Prop", "Values", "Default"]}
          rows={[
            [
              <code key="p">size</code>,
              "xs · sm · default · lg · icon-xs · icon-sm · icon · icon-lg",
              <code key="d">default</code>,
            ],
          ]}
        />
        <DocsProse>
          <code>ToggleButtonGroup</code> accepts every Base UI{" "}
          <code>ToggleGroup</code> prop, including <code>multiple</code>.
        </DocsProse>
      </DocsSection>
    </DocsArticle>
  )
}
