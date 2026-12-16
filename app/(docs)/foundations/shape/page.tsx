import type { Metadata } from "next"

import {
  FoundationsConcentricRadius,
  FoundationsFocus,
  FoundationsRadius,
} from "@/app/demos/foundations-docs"
import {
  SmoothCornersCompareDemo,
  SmoothCornersElevatedDemo,
  SmoothCornersHookDemo,
  SmoothCornersSizesDemo,
} from "@/app/demos/smooth-corners-docs"
import { CodeBlock } from "@/components/site/code-block"
import {
  DocsArticle,
  DocsProse,
  DocsSection,
  DocsSubsection,
} from "@/components/site/docs-article"
import { installCommand } from "@/lib/catalog"

export const metadata: Metadata = {
  title: "Shape — Mercury",
  description:
    "Border radius, concentric radius, Lisse smooth corners (squircles), and keyboard focus (match-hover default, ring opt-out).",
}

const toc = [
  { id: "overview", title: "Overview" },
  { id: "radius", title: "Radius" },
  { id: "concentric-radius", title: "Concentric radius" },
  {
    id: "smooth-corners",
    title: "Smooth corners",
    items: [
      { id: "compare", title: "Why squircles" },
      { id: "presets", title: "Presets" },
      { id: "elevated", title: "Elevated" },
      { id: "hook", title: "useCornerRef" },
    ],
  },
  { id: "focus", title: "Focus" },
]

export default function ShapeFoundationsPage() {
  return (
    <DocsArticle
      install={[
        installCommand("concentric-radius"),
        installCommand("smooth-corners"),
      ]}
      lede="Border radius, concentric nesting, Lisse squircles aligned to Mercury radius tokens, and keyboard focus (match-hover by default, classic ring opt-out)."
      title="Shape"
      toc={toc}
    >
      <DocsSection id="radius" title="Radius">
        <DocsProse>
          <code>--radius</code> is 0.875rem, so <code>rounded-lg</code> is 14px.
          Radius follows height, from <code>rounded-xs</code> on a 24px control
          to <code>rounded-xl</code> on a card. Panels use{" "}
          <a href="#smooth-corners">Lisse</a>: <code>lg</code> menus,{" "}
          <code>xl</code> dialogs.
        </DocsProse>
        <FoundationsRadius />
      </DocsSection>

      <DocsSection id="concentric-radius" title="Concentric radius">
        <DocsProse>
          <code>min(outer, max(--radius, outer − padding))</code>.{" "}
          <code>Elevated</code>, <code>Menu</code>, <code>Select</code>, and{" "}
          <code>Dialog</code> publish the outer radius.
        </DocsProse>
        <FoundationsConcentricRadius />
      </DocsSection>

      <DocsSection id="smooth-corners" title="Smooth corners">
        <div className="flex flex-col gap-10">
          <DocsSubsection id="compare" title="Why squircles">
            <DocsProse>
              CSS <code>border-radius</code> is a quarter circle.{" "}
              <a href="https://github.com/JaceThings/Lisse">Lisse</a> smoothing{" "}
              <code>1</code> is the default. Pill and circle stay{" "}
              <code>rounded-full</code>.
            </DocsProse>
            <SmoothCornersCompareDemo />
          </DocsSubsection>

          <DocsSubsection id="presets" title="Presets">
            <SmoothCornersSizesDemo />
            <CodeBlock>{`import { CORNERS, OVERLAY_CORNERS } from "@/lib/smooth-corners"

CORNERS.xs   // 6
CORNERS.sm   // 8
CORNERS.md   // 10
CORNERS.lg   // 12  — menus
CORNERS.xl   // 14  — dialogs / panels
CORNERS["2xl"] // 18

OVERLAY_CORNERS.menu    // lg
OVERLAY_CORNERS.tooltip // sm
OVERLAY_CORNERS.dialog  // xl
OVERLAY_CORNERS.panel   // xl`}</CodeBlock>
          </DocsSubsection>

          <DocsSubsection id="elevated" title="Elevated">
            <DocsProse>
              <code>Elevated</code> applies panel corners by default. Pass a
              preset key or a full Lisse options object.
            </DocsProse>
            <SmoothCornersElevatedDemo />
            <CodeBlock>{`<Elevated offset={2} shadowLevel={3}>
  Menu
</Elevated>

<Elevated offset={4} corners="lg">
  Tighter panel
</Elevated>

<Elevated offset={4} corners={{ radius: 24 }}>
  Custom radius (still squircle / smoothing 1)
</Elevated>`}</CodeBlock>
          </DocsSubsection>

          <DocsSubsection id="hook" title="useCornerRef">
            <DocsProse>
              Use the hook when the element must stay the layout or focus
              target. Dialog, select, drawer, sheet, and tooltip already do.
              Controls use CSS <code>rounded-*</code>. Edge-docked panels use{" "}
              <code>edgeCorners(side)</code> so only the free edge is rounded.
            </DocsProse>
            <SmoothCornersHookDemo />
            <CodeBlock>{`const ref = useCornerRef("xl")

return <div ref={ref} className="bg-surface-3 shadow-surface-4">…</div>`}</CodeBlock>
            <CodeBlock>{`const ref = useCornerRef(edgeCorners("right"))`}</CodeBlock>
          </DocsSubsection>
        </div>
      </DocsSection>

      <DocsSection id="focus" title="Focus">
        <DocsProse>
          Keyboard focus matches hover. Opt into a ring with{" "}
          <code>{`focusStyle="ring"`}</code> on <code>MercuryProvider</code>,
          or <code>{`data-focus-style="ring"`}</code> on an ancestor. Ring mode
          is <code>ring-3 ring-ring/50</code> with <code>border-ring</code>.
        </DocsProse>
        <FoundationsFocus />
        <CodeBlock>{`<MercuryProvider focusStyle="match-hover">
  {/* default: focus looks like hover */}
</MercuryProvider>

<MercuryProvider focusStyle="ring">
  {/* classic keyboard ring */}
</MercuryProvider>`}</CodeBlock>
      </DocsSection>
    </DocsArticle>
  )
}
