import type { Metadata } from "next"

import { DrawerAnatomyDemo } from "@/app/demos/drawer-docs"
import {
  DocsArticle,
  DocsProse,
  DocsSection,
  DocsSubsection,
  DocsTable,
} from "@/components/site/docs-article"
import { getCatalogItem, installCommand } from "@/lib/catalog"

export const metadata: Metadata = {
  title: "Drawer — Mercury",
  description:
    "Base UI drawer that lifts on the same surface ladder as Dialog, with Lisse smooth corners on the free edge and a cursor-following swipe handle.",
}

const toc = [
  { id: "overview", title: "Overview" },
  {
    id: "anatomy",
    title: "Anatomy",
    items: [{ id: "swipe", title: "Swipe" }],
  },
  { id: "api", title: "API" },
]

export default function DrawerPage() {
  const item = getCatalogItem("drawer")
  if (!item) return null

  return (
    <DocsArticle
      install={installCommand(item.slug)}
      lede={item.description}
      title={item.title}
      toc={toc}
    >
      <DocsSection id="anatomy" title="Anatomy">
        <DocsSubsection id="swipe" title="Swipe">
          <DocsProse>
            Docked panel that dismisses toward its edge. The optional grip
            follows the pointer on the free edge. Touch keeps it centered.
            Reduced motion snaps.
          </DocsProse>
          <DocsProse>
            <code>showSwipeHandle</code> renders the grip.{" "}
            <code>snapPoints</code> parks the drawer at fractions of the
            viewport. Double-check modal and outside dismiss when nesting.
          </DocsProse>
          <DrawerAnatomyDemo />
        </DocsSubsection>
      </DocsSection>

      <DocsSection id="api" title="API">
        <DocsProse>
          Props on <code>Drawer</code>. The swipe handle renders when{" "}
          <code>showSwipeHandle</code> is set; <code>DrawerSwipeHandle</code>{" "}
          is also exported for custom layouts.
        </DocsProse>
        <DocsTable
          headers={["Prop", "Type", "Default"]}
          rows={[
            [
              <code key="p">swipeDirection</code>,
              <code key="t">
                &quot;down&quot; | &quot;up&quot; | &quot;left&quot; |
                &quot;right&quot;
              </code>,
              <code key="d">&quot;down&quot;</code>,
            ],
            [
              <code key="p">showSwipeHandle</code>,
              <code key="t">boolean</code>,
              <code key="d">false</code>,
            ],
            [
              <code key="p">modal</code>,
              <code key="t">
                boolean | &quot;trap-focus&quot;
              </code>,
              <code key="d">true</code>,
            ],
            [
              <code key="p">snapPoints</code>,
              <code key="t">(number | string)[]</code>,
              <code key="d">—</code>,
            ],
            [
              <code key="p">disablePointerDismissal</code>,
              <code key="t">boolean</code>,
              <code key="d">false</code>,
            ],
          ]}
        />
      </DocsSection>
    </DocsArticle>
  )
}
