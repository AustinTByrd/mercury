import type { Metadata } from "next"

import {
  TabsActiveLabelDemo,
  TabsDefaultDemo,
  TabsIconsDemo,
  TabsSizeDemo,
} from "@/app/demos/tabs-docs"
import {
  DocsArticle,
  DocsProse,
  DocsSection,
  DocsSubsection,
  DocsTable,
} from "@/components/site/docs-article"
import { getCatalogItem, installCommand } from "@/lib/catalog"

export const metadata: Metadata = {
  title: "Tabs — Mercury",
  description:
    "Horizontal pill tabs with a raised default-button selection indicator, gliding hover wash, optional active-label collapse, and manual keyboard activation.",
}

const toc = [
  { id: "overview", title: "Overview" },
  {
    id: "variants",
    title: "Variants",
    items: [
      { id: "default", title: "Default" },
      { id: "icons", title: "With icons" },
      { id: "active-label", title: "Active label" },
      { id: "size", title: "Size" },
    ],
  },
  { id: "api", title: "API" },
]

export default function TabsPage() {
  const item = getCatalogItem("tabs")
  if (!item) return null

  return (
    <DocsArticle install={installCommand(item.slug)} lede={item.description} title={item.title} toc={toc}>
      <DocsSection id="variants" title="Variants">
        <DocsSubsection id="default" title="Default">
          <DocsProse>
            The selected tab is the default Button surface, in a pill. Hover
            washes glide between unselected tabs and do not cross the selected
            one. Arrows move focus. Enter or Space selects.
          </DocsProse>
          <TabsDefaultDemo />
        </DocsSubsection>

        <DocsSubsection id="icons" title="With icons">
          <DocsProse>
            Pass a Heroicons <code>16/solid</code> icon to <code>icon</code>.
            Weight stays <code>font-medium</code>. Only color changes.
          </DocsProse>
          <TabsIconsDemo />
        </DocsSubsection>

        <DocsSubsection id="active-label" title="Active label">
          <DocsProse>
            <code>activeLabel</code> collapses inactive tabs to the icon. The
            selected tab expands to its measured width. Keep the name on{" "}
            <code>aria-label</code>.
          </DocsProse>
          <TabsActiveLabelDemo />
        </DocsSubsection>

        <DocsSubsection id="size" title="Size">
          <DocsProse>
            <code>sm</code> 28px, <code>default</code> 32px, <code>lg</code> 36px,
            so a tab bar lines up with Button and Input.
          </DocsProse>
          <TabsSizeDemo />
        </DocsSubsection>
      </DocsSection>

      <DocsSection id="api" title="API">
        <DocsProse>
          Manual activation: arrows move focus, Enter or Space selects.
        </DocsProse>
        <DocsTable
          headers={["Component / Prop", "Type", "Default"]}
          rows={[
            [<code key="si">Tabs · selectedIndex</code>, "number", "—"],
            [
              <code key="os">Tabs · onSelect</code>,
              "(index: number) => void",
              "—",
            ],
            [<code key="ip">Tabs · idPrefix</code>, "string", "—"],
            [<code key="al">Tabs · activeLabel</code>, "boolean", "false"],
            [
              <code key="sz">Tabs · size</code>,
              '"sm" | "default" | "lg"',
              '"default"',
            ],
            [
              <code key="ic">TabsItem · icon</code>,
              "ComponentType<SVGProps> | ReactNode",
              "—",
            ],
            [<code key="lb">TabsItem · label</code>, "string", "—"],
            [<code key="ix">TabsItem · index</code>, "number", "—"],
            [
              <code key="tp">TabsPanel · index / selectedIndex / idPrefix</code>,
              "number / number / string",
              "—",
            ],
          ]}
        />
      </DocsSection>
    </DocsArticle>
  )
}
