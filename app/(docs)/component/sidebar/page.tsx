import type { Metadata } from "next"

import { SidebarCollapsibleDemo, SidebarResizeDemo } from "@/app/demos/sidebar-docs"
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
  title: "Sidebar — Mercury",
  description:
    "Collapsible sidebar that follows useMercury().isMobile and becomes a sheet on a narrow viewport. Drag the rail to resize: open to one fixed width, or learn the width you keep choosing and snap to it.",
}

const toc = [
  { id: "overview", title: "Overview" },
  { id: "sections", title: "Collapsible sections" },
  {
    id: "resize",
    title: "Resize",
    items: [
      { id: "fixed", title: "Fixed" },
      { id: "learn", title: "Learn" },
    ],
  },
  { id: "api", title: "API" },
]

export default function SidebarPage() {
  const item = getCatalogItem("sidebar")
  if (!item) return null

  return (
    <DocsArticle install={installCommand(item.slug)} lede={item.description} title={item.title} toc={toc}>
      <DocsSection id="sections" title="Collapsible sections">
        <DocsProse>
          Height eases open at a constant rate, so a large group moves as fast
          as a short one. Items fade in as the clip reaches them. Close uses{" "}
          <code>--duration-exit</code> with no stagger.
        </DocsProse>
        <DocsProse>
          <code>useSidebarSections</code> owns open state, including expand and
          collapse all. It works without a <code>SidebarProvider</code>.
        </DocsProse>
        <SidebarCollapsibleDemo />
      </DocsSection>

      <DocsSection id="resize" title="Resize">
        <DocsProse>
          The rail is a drag handle. A click toggles. A drag past 3px resizes.
          Arrows resize, Shift by 8px, Enter toggles. Touch keeps the grip
          centered.
        </DocsProse>
        <SidebarResizeDemo />
        <DocsSubsection id="fixed" title="Fixed">
          <DocsProse>
            One width. Release past halfway and it hides. Anywhere else, it
            settles open.
          </DocsProse>
        </DocsSubsection>

        <DocsSubsection id="learn" title="Learn">
          <DocsProse>
            Do not default to <code>resize=&quot;learn&quot;</code>. It fits a
            curve over the last 40 releases, half-life of eight, snaps within
            16px, unlocks when the drag slows, and hides below 60% of{" "}
            <code>minWidth</code>.
          </DocsProse>
          <CodeBlock>{`<AppShell resize="learn" nav={nav}>
  {children}
</AppShell>`}</CodeBlock>
        </DocsSubsection>
      </DocsSection>

      <DocsSection id="api" title="API">
        <DocsProse>
          Props on <code>SidebarProvider</code>. <code>AppShell</code> forwards{" "}
          <code>resize</code> and adds the rail for you.
        </DocsProse>
        <DocsTable
          headers={["Prop", "Type", "Default"]}
          rows={[
            [
              <code key="p">resize</code>,
              <code key="t">
                &quot;none&quot; | &quot;fixed&quot; | &quot;learn&quot;
              </code>,
              <code key="d">&quot;none&quot;</code>,
            ],
            [
              <code key="p">defaultWidth</code>,
              <code key="t">number</code>,
              <code key="d">240</code>,
            ],
            [
              <code key="p">minWidth</code>,
              <code key="t">number</code>,
              <code key="d">200</code>,
            ],
            [
              <code key="p">maxWidth</code>,
              <code key="t">number</code>,
              <code key="d">480</code>,
            ],
            [
              <code key="p">storageKey</code>,
              <code key="t">string</code>,
              <code key="d">&quot;sidebar_resize&quot;</code>,
            ],
            ["Learn history", "last 40 releases", "—"],
            ["Learn half-life", "8 newer releases", "—"],
            ["Learn snap", "16px; unlocks when the drag slows", "—"],
            ["Learn hide", "below 60% of minWidth", "—"],
          ]}
        />
      </DocsSection>
    </DocsArticle>
  )
}
