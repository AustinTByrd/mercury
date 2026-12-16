import type { Metadata } from "next"

import { MenuBlinkDemo, MenuDemo } from "@/app/demos/menu-docs"
import {
  DocsArticle,
  DocsProse,
  DocsSection,
  DocsTable,
} from "@/components/site/docs-article"
import { getCatalogItem, installCommand } from "@/lib/catalog"

export const metadata: Metadata = {
  title: "Menu — Mercury",
  description:
    "Base UI menu that lifts two surface steps off its substrate, with Lisse smooth corners, radio and checkbox items, and nested submenus.",
}

const toc = [
  { id: "overview", title: "Overview" },
  { id: "anatomy", title: "Anatomy" },
  { id: "blink", title: "Blink the pick" },
  { id: "api", title: "API" },
]

export default function MenuPage() {
  const item = getCatalogItem("menu")
  if (!item) return null

  return (
    <DocsArticle install={installCommand(item.slug)} lede={item.description} title={item.title} toc={toc}>
      <DocsSection id="anatomy" title="Anatomy">
        <DocsProse>
          Lifts two surface steps. <code>MenuRadioGroup</code> for one choice,{" "}
          <code>MenuCheckboxItem</code> for toggles, <code>MenuSub</code> to
          nest. Use <code>render</code> when the trigger is a Button.
        </DocsProse>
        <MenuDemo />
      </DocsSection>
      <DocsSection id="blink" title="Blink the pick">
        <DocsProse>
          The picked item flashes, then the menu closes. 200ms, then{" "}
          <code>onClick</code>. Checkbox and radio stay open.{" "}
          <code>blink=&#123;false&#125;</code> skips it. Reduced motion skips it.
        </DocsProse>
        <MenuBlinkDemo />
      </DocsSection>
      <DocsSection id="api" title="API">
        <DocsTable
          headers={["Export", "Role"]}
          rows={[
            [
              <code key="r">Menu</code>,
              <>
                Root. Owns open state. Items blink before closing; pass{" "}
                <code>{"blink={false}"}</code> to close at once.
              </>,
            ],
            [<code key="t">MenuTrigger</code>, "Opens the menu. Use render for Button."],
            [<code key="c">MenuContent</code>, "Positioned popup on the surface ladder."],
            [<code key="i">MenuItem</code>, "Action row. Blinks, then closes and runs onClick. variant destructive for danger."],
            [
              <code key="rg">MenuRadioGroup</code>,
              "Single selection among MenuRadioItem.",
            ],
            [
              <code key="cb">MenuCheckboxItem</code>,
              "Independent on/off row with a check.",
            ],
            [<code key="s">MenuSub</code>, "Nested menu with SubTrigger and SubContent."],
          ]}
        />
      </DocsSection>
    </DocsArticle>
  )
}
