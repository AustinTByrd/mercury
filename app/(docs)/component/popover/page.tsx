import type { Metadata } from "next"
import Link from "next/link"

import {
  PopoverActionPanelDemo,
  PopoverPlacementDemo,
  PopoverSourceChipDemo,
  PopoverSurfaceDemo,
  PopoverVsTooltipDemo,
} from "@/app/demos/popover-docs"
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
  title: "Popover — Mercury",
  description:
    "Base UI popover that lifts two surface steps off its substrate, with Lisse smooth corners, hover-or-click source-chip preview cards, and anchored interactive panels.",
}

const toc = [
  { id: "overview", title: "Overview" },
  {
    id: "anatomy",
    title: "Anatomy",
    items: [{ id: "composition", title: "Composition" }],
  },
  { id: "action-panel", title: "Action panel" },
  { id: "preview-cards", title: "Preview & source chips" },
  { id: "placement", title: "Placement and arrow" },
  { id: "surfaces", title: "On surfaces" },
  { id: "popover-vs-tooltip", title: "Popover vs Tooltip" },
  { id: "accessibility", title: "Accessibility" },
  { id: "api", title: "API" },
]

const usageSample = `import { Button } from "@/components/ui/button"
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "@/components/ui/popover"

<Popover>
  <PopoverTrigger render={<Button size="sm" variant="outlined" />}>
    Add binding
  </PopoverTrigger>
  <PopoverContent align="start">
    <PopoverHeader>
      <PopoverTitle>Attach binding</PopoverTitle>
      <PopoverDescription>
        Search resources without leaving the current view.
      </PopoverDescription>
    </PopoverHeader>
  </PopoverContent>
</Popover>`

const compositionSample = `import {
  Popover,
  PopoverArrow,
  PopoverPopup,
  PopoverPortal,
  PopoverPositioner,
  PopoverTrigger,
  PopoverViewport,
} from "@/components/ui/popover"

<Popover>
  <PopoverTrigger render={<Button />}>Inspect</PopoverTrigger>
  <PopoverPortal container={panelRef}>
    <PopoverPositioner side="bottom" sideOffset={10} sticky>
      <PopoverPopup size="sm" variant="preview">
        <PopoverArrow />
        <PopoverViewport>Custom anchored layout</PopoverViewport>
      </PopoverPopup>
    </PopoverPositioner>
  </PopoverPortal>
</Popover>`

export default function PopoverPage() {
  const item = getCatalogItem("popover")
  if (!item) return null

  return (
    <DocsArticle
      install={installCommand(item.slug)}
      lede={item.description}
      title={item.title}
      toc={toc}
    >
      <DocsSection id="anatomy" title="Anatomy">
        <DocsSubsection id="composition" title="Composition">
          <DocsProse>
            Drop to the parts for a custom portal or sticky positioner. Put{" "}
            <code>PopoverArrow</code> inside <code>PopoverPopup</code> so the
            squircle does not clip it.
          </DocsProse>
          <CodeBlock>{compositionSample}</CodeBlock>
        </DocsSubsection>
      </DocsSection>

      <DocsSection id="action-panel" title="Action panel">
        <DocsProse>
          An anchored panel for a picker, filter, or preview. Use it when a{" "}
          <Link href="/component/dialog">Dialog</Link> would break context.
          Pass the trigger through <code>render</code>.
        </DocsProse>
        <PopoverActionPanelDemo />
        <CodeBlock>{usageSample}</CodeBlock>
      </DocsSection>

      <DocsSection id="preview-cards" title="Preview & source chips">
        <DocsProse>
          <code>PopoverSourceChip</code> opens on hover (180ms, closes in 120ms)
          and still works by click. <code>variant=&quot;preview&quot;</code> is
          the denser card. Share one handle so chips hand off inside a single
          viewport.
        </DocsProse>
        <PopoverSourceChipDemo />
      </DocsSection>

      <DocsSection id="placement" title="Placement and arrow">
        <DocsProse>
          Bottom for action panels. <code>top</code> with <code>showArrow</code>{" "}
          for source chips, clear of the reading line. Collision flips the side.
        </DocsProse>
        <PopoverPlacementDemo />
      </DocsSection>

      <DocsSection id="surfaces" title="On surfaces">
        <DocsProse>
          Lifts two steps off its{" "}
          <Link href="/component/elevated">substrate</Link>, with a fixed{" "}
          <code>shadow-surface-3</code>. Controls inside read that level.
        </DocsProse>
        <PopoverSurfaceDemo />
      </DocsSection>

      <DocsSection id="popover-vs-tooltip" title="Popover vs Tooltip">
        <DocsProse>
          A <Link href="/component/tooltip">Tooltip</Link> is plain text. A
          popover is anything you can press, including on touch.
        </DocsProse>
        <PopoverVsTooltipDemo />
        <DocsTable
          headers={["Criterion", "Tooltip", "Popover"]}
          rows={[
            [
              "Interactive content",
              "None — plain text and an optional shortcut only.",
              "Links, copy actions, inputs, pickers, and preview cards.",
            ],
            [
              "Trigger",
              "Hover and keyboard focus.",
              "Click / keyboard by default; optional openOnHover for preview chips.",
            ],
            [
              "Focus",
              "Never steals or receives focus.",
              "Moves focus into the popup on click; stays off the card on hover.",
            ],
            [
              "Touch devices",
              "No hover fallback — never put required info here.",
              "Tap to toggle, tap outside or Escape to dismiss.",
            ],
            [
              "Reach for it when",
              "Naming an icon button, showing a shortcut, or revealing clipped text.",
              "Adding an anchored picker, quick filter, or AI source-chip preview card.",
            ],
          ]}
        />
      </DocsSection>

      <DocsSection id="accessibility" title="Accessibility">
        <DocsProse>
          Escape, an outside press, and dismiss return focus to the trigger.
          Hover never steals focus. Enter, Space, or a click does.
        </DocsProse>
      </DocsSection>

      <DocsSection id="api" title="API">
        <DocsProse>
          <code>PopoverContent</code> accepts every <code>Popup</code> prop,
          plus:
        </DocsProse>
        <DocsTable
          headers={["Prop", "Values", "Default"]}
          rows={[
            [
              <code key="p">variant</code>,
              "default · preview",
              <code key="d">default</code>,
            ],
            [
              <code key="p">size</code>,
              "sm · default · lg",
              <code key="d">default</code>,
            ],
            [
              <code key="p">side</code>,
              "top · right · bottom · left · inline-start · inline-end",
              <code key="d">bottom</code>,
            ],
            [
              <code key="p">align</code>,
              "start · center · end",
              <code key="d">center</code>,
            ],
            [
              <code key="p">sideOffset</code>,
              "number · function",
              <span key="d">
                <code>10</code> with the arrow, <code>6</code> without
              </span>,
            ],
            [
              <code key="p">alignOffset</code>,
              "number · function",
              <code key="d">0</code>,
            ],
            [
              <code key="p">showArrow</code>,
              "boolean",
              <code key="d">false</code>,
            ],
            [
              <code key="p">arrowPadding</code>,
              "number",
              <code key="d">8</code>,
            ],
            [
              <code key="p">collisionBoundary</code>,
              "Element · Element[] · Rect",
              <code key="d">clipping-ancestors</code>,
            ],
            [
              <code key="p">collisionPadding</code>,
              "number · object",
              <code key="d">8</code>,
            ],
            [
              <code key="p">sticky</code>,
              "boolean",
              <code key="d">false</code>,
            ],
            [
              <code key="p">positionMethod</code>,
              "absolute · fixed",
              <code key="d">absolute</code>,
            ],
            [
              <code key="p">container</code>,
              "HTMLElement · ShadowRoot · ref",
              <code key="d">body</code>,
            ],
            [
              <code key="p">keepMounted</code>,
              "boolean",
              <code key="d">false</code>,
            ],
          ]}
        />
        <DocsProse>
          <code>PopoverSourceChip</code> defaults <code>openOnHover</code> to
          180ms open and 120ms close.
        </DocsProse>
      </DocsSection>
    </DocsArticle>
  )
}
