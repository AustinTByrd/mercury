import type { Metadata } from "next"
import Link from "next/link"

import {
  TooltipContentDemo,
  TooltipDelayDemo,
  TooltipPlacementDemo,
  TooltipSizeDemo,
  TooltipSurfaceDemo,
} from "@/app/demos/tooltip-docs"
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
  title: "Tooltip — Mercury",
  description:
    "Base UI tooltip that lifts two surface steps off its substrate, with Lisse smooth corners, collision-aware positioning, and composable parts for custom layouts.",
}

const toc = [
  { id: "overview", title: "Overview" },
  {
    id: "anatomy",
    title: "Anatomy",
    items: [
      { id: "quick-start", title: "Quick start" },
      { id: "content", title: "Content" },
      { id: "composition", title: "Composition" },
    ],
  },
  {
    id: "variants",
    title: "Variants",
    items: [{ id: "size", title: "Size and arrow" }],
  },
  { id: "placement", title: "Placement" },
  { id: "surfaces", title: "On surfaces" },
  { id: "delay", title: "Delay and grouping" },
  { id: "popover-vs-tooltip", title: "Popover vs Tooltip" },
  { id: "accessibility", title: "Accessibility" },
  { id: "api", title: "API" },
]

const usageSample = `import { Button } from "@/components/ui/button"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"

<Tooltip>
  <TooltipTrigger render={<Button aria-label="Archive" size="icon" />}>
    <ArchiveBoxIcon />
  </TooltipTrigger>
  <TooltipContent>Archive</TooltipContent>
</Tooltip>`

const compositionSample = `import {
  Tooltip,
  TooltipArrow,
  TooltipPopup,
  TooltipPortal,
  TooltipPositioner,
  TooltipTrigger,
} from "@/components/ui/tooltip"

<Tooltip>
  <TooltipTrigger render={<Button />}>Status</TooltipTrigger>
  <TooltipPortal container={panelRef}>
    <TooltipPositioner side="bottom" sticky>
      <TooltipPopup size="lg">
        <TooltipArrow />
        Synced 2 minutes ago
      </TooltipPopup>
    </TooltipPositioner>
  </TooltipPortal>
</Tooltip>`

const handleSample = `const handle = createTooltipHandle<{ label: string }>()

<TooltipTrigger handle={handle} payload={{ label: "Bold" }} render={<Button />} />
<TooltipTrigger handle={handle} payload={{ label: "Italic" }} render={<Button />} />

<Tooltip handle={handle}>
  {({ payload }) => <TooltipContent>{payload?.label}</TooltipContent>}
</Tooltip>`

export default function TooltipPage() {
  const item = getCatalogItem("tooltip")
  if (!item) return null

  return (
    <DocsArticle install={installCommand(item.slug)} lede={item.description} title={item.title} toc={toc}>
      <DocsSection id="anatomy" title="Anatomy">
        <DocsSubsection id="quick-start" title="Quick start">
          <DocsProse>
            It names a control or reveals clipped text. It never holds something
            to press. Pass the control through <code>render</code>. The provider
            is already mounted.
          </DocsProse>
          <CodeBlock>{usageSample}</CodeBlock>
        </DocsSubsection>

        <DocsSubsection id="content" title="Content">
          <DocsProse>
            Plain text, plus an optional{" "}
            <code>&lt;kbd data-slot=&quot;kbd&quot;&gt;</code>. A clipped value
            needs a focusable trigger.
          </DocsProse>
          <TooltipContentDemo />
        </DocsSubsection>

        <DocsSubsection id="composition" title="Composition">
          <DocsProse>
            <code>TooltipContent</code> is the usual popup. Drop to the parts
            for a custom portal or sticky positioner. Put{" "}
            <code>TooltipArrow</code> inside <code>TooltipPopup</code>, before
            the text, so the squircle does not clip it.
          </DocsProse>
          <CodeBlock>{compositionSample}</CodeBlock>
          <DocsProse>
            One tooltip can serve many triggers. Each passes a{" "}
            <code>payload</code>.
          </DocsProse>
          <CodeBlock>{handleSample}</CodeBlock>
        </DocsSubsection>
      </DocsSection>

      <DocsSection id="variants" title="Variants">
        <DocsSubsection id="size" title="Size and arrow">
          <DocsProse>
            <code>sm</code> is one word. <code>default</code> is a label.{" "}
            <code>lg</code> is a sentence at <code>text-sm</code>. Drop the arrow
            when the tooltip sits flush on a large trigger.
          </DocsProse>
          <TooltipSizeDemo />
        </DocsSubsection>
      </DocsSection>

      <DocsSection id="placement" title="Placement">
        <DocsProse>
          Top is the default. <code>right</code> beside a rail,{" "}
          <code>bottom</code> under a top bar. Collision flips the side.
        </DocsProse>
        <TooltipPlacementDemo />
      </DocsSection>

      <DocsSection id="surfaces" title="On surfaces">
        <DocsProse>
          Lifts two steps off its{" "}
          <Link href="/component/elevated">substrate</Link>, including through a
          portal, with a fixed <code>shadow-surface-3</code>.
        </DocsProse>
        <TooltipSurfaceDemo />
      </DocsSection>

      <DocsSection id="delay" title="Delay and grouping">
        <DocsProse>
          Hover delay is 0. Raise it where triggers sit close together. Once one
          opens, neighbors open at once until <code>timeout</code> (400ms).
          Focus skips the delay.
        </DocsProse>
        <TooltipDelayDemo />
      </DocsSection>

      <DocsSection id="popover-vs-tooltip" title="Popover vs Tooltip">
        <DocsProse>
          A tooltip is plain text. The moment it needs a click, use{" "}
          <Link href="/component/popover">Popover</Link>.
        </DocsProse>
      </DocsSection>

      <DocsSection id="accessibility" title="Accessibility">
        <DocsProse>
          It adds to an accessible name. It does not replace one. Nothing
          required belongs only here. Wrap a disabled button in a focusable{" "}
          <code>span</code> when the tooltip explains why.
        </DocsProse>
      </DocsSection>

      <DocsSection id="api" title="API">
        <DocsProse>
          <code>TooltipContent</code> accepts every <code>Popup</code> prop,
          plus:
        </DocsProse>
        <DocsTable
          headers={["Prop", "Values", "Default"]}
          rows={[
            [
              <code key="p">side</code>,
              "top · right · bottom · left · inline-start · inline-end",
              <code key="d">top</code>,
            ],
            [<code key="p">align</code>, "start · center · end", <code key="d">center</code>],
            [
              <code key="p">sideOffset</code>,
              "number · function",
              <span key="d">
                <code>10</code> with the arrow, <code>6</code> without
              </span>,
            ],
            [<code key="p">alignOffset</code>, "number · function", <code key="d">0</code>],
            [<code key="p">size</code>, "sm · default · lg", <code key="d">default</code>],
            [<code key="p">showArrow</code>, "boolean", <code key="d">true</code>],
            [<code key="p">arrowPadding</code>, "number", <code key="d">8</code>],
            [
              <code key="p">collisionBoundary</code>,
              "Element · Element[] · Rect",
              <code key="d">clipping-ancestors</code>,
            ],
            [<code key="p">collisionPadding</code>, "number · object", <code key="d">5</code>],
            [<code key="p">sticky</code>, "boolean", <code key="d">false</code>],
            [<code key="p">positionMethod</code>, "absolute · fixed", <code key="d">absolute</code>],
            [<code key="p">container</code>, "HTMLElement · ShadowRoot · ref", <code key="d">body</code>],
            [<code key="p">keepMounted</code>, "boolean", <code key="d">false</code>],
          ]}
        />
        <DocsProse>
          Provider <code>delay</code> is 0 and <code>timeout</code> is 400ms. A
          trigger&apos;s own delay overrides it.
        </DocsProse>
      </DocsSection>
    </DocsArticle>
  )
}
