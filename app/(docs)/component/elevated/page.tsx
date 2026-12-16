import * as React from "react"
import type { Metadata } from "next"
import Link from "next/link"

import {
  AttentionExplorerDemo,
  AttentionStackDemo,
} from "@/app/demos/attention-layering-docs"
import {
  SurfacesElevatedDemo,
  SurfacesInviteDemo,
  SurfacesLevelsDemo,
  SurfacesSubstrateDemo,
  SurfacesTokensDemo,
} from "@/app/demos/surfaces-docs"
import {
  DocsArticle,
  DocsProse,
  DocsSection,
  DocsSubsection,
  DocsTable,
} from "@/components/site/docs-article"
import { ATTENTION_LAYERS } from "@/lib/attention-layers"
import { getCatalogItem, installCommand } from "@/lib/catalog"

export const metadata: Metadata = {
  title: "Surfaces — Mercury",
  description:
    "Eight nested surface levels and layering rules. Overlays read their substrate, lift in light and dark mode, and guide attention across canvas, tooltips, drawers, and modal dialogs.",
}

const toc = [
  { id: "overview", title: "Overview" },
  { id: "problem", title: "The problem" },
  {
    id: "solution",
    title: "The solution",
    items: [
      { id: "tokens", title: "Tokens" },
      { id: "substrate", title: "Substrate" },
      { id: "elevated", title: "Elevated" },
      { id: "levels", title: "Move through levels" },
    ],
  },
  {
    id: "attention",
    title: "Attention and focus",
    items: [
      { id: "the-stack", title: "The stack" },
      { id: "attention-explorer", title: "Guiding attention" },
    ],
  },
  { id: "invite-dialog", title: "Invite dialog" },
]

export default function SurfacesPage() {
  const item = getCatalogItem("elevated")
  if (!item) return null

  return (
    <DocsArticle install={installCommand(item.slug)} lede={item.description} title={item.title} toc={toc}>
      <DocsSection id="problem" title="The problem">
        <DocsProse>
          Light mode uses shadow behind white surfaces to show elevation. Dark
          mode uses progressively lighter backgrounds instead.
        </DocsProse>
        <DocsProse>
          Traditional components ship a fixed background. A dropdown often lands
          on the same color as the dialog it sits in.
        </DocsProse>
      </DocsSection>
      <DocsSection id="solution" title="The solution">
        <div className="flex flex-col gap-10">
          <DocsSubsection id="tokens" title="Tokens">
            <DocsProse>
              Surface-1 is the canvas: a border, no shadow. Elevation starts at
              2. Light mode stays white after that. Dark mode keeps lightening.
            </DocsProse>
            <SurfacesTokensDemo />
          </DocsSubsection>

          <DocsSubsection id="substrate" title="Substrate">
            <DocsProse>
              Each container knows its own level and tells whatever opens inside.
              A menu on the page and the same menu inside a dialog both end up at
              the right depth, without anything passed between them.
            </DocsProse>
            <SurfacesSubstrateDemo />
          </DocsSubsection>

          <DocsSubsection id="elevated" title="Elevated">
            <DocsProse>
              Wrap a panel and the background settles at the level it belongs to.
              The shadow doesn&apos;t change, so a popover still reads as a
              popover three layers down.
            </DocsProse>
            <SurfacesElevatedDemo />
          </DocsSubsection>

          <DocsSubsection id="levels" title="Move through levels">
            <DocsProse>
              Drag both knobs to choose which slice of the ladder to nest. Each
              layer lifts a single step off the one it sits in — whether you span
              two levels or all eight.
            </DocsProse>
            <SurfacesLevelsDemo />
          </DocsSubsection>
        </div>
      </DocsSection>

      <DocsSection id="attention" title="Attention and focus">
        <DocsProse>
          Each step trades background for focus: an undimmed hint, a drawer
          beside the page, a modal behind a scrim.
        </DocsProse>

        <div className="flex flex-col gap-10">
          <DocsSubsection id="the-stack" title="The stack">
            <DocsProse>
              Four attention tiers cover most product flows. Pick the lowest
              layer that fits the task: reach for a modal only when the
              background must become inert until a person decides.
            </DocsProse>
            <AttentionStackDemo />
            <DocsTable
              headers={["Layer", "Surface", "Shadow", "Focus & backdrop", "Components"]}
              rows={ATTENTION_LAYERS.map((layer) => [
                <span className="font-medium text-foreground" key="label">
                  {layer.label}
                </span>,
                <code className="whitespace-nowrap" key="surface">
                  surface-{layer.surfaceLevel}
                  {layer.offset > 0 ? ` (${layer.offsetLabel})` : ""}
                </code>,
                <code className="whitespace-nowrap" key="shadow">
                  {layer.shadowLabel}
                </code>,
                layer.focusBackdropSummary,
                <span className="flex flex-wrap gap-x-1.5 gap-y-0.5" key="comp">
                  {layer.components.map((component, idx) => (
                    <React.Fragment key={component.href}>
                      {idx > 0 ? <span className="text-muted-foreground">·</span> : null}
                      <Link
                        className="underline decoration-foreground/35 underline-offset-3 hover:text-foreground"
                        href={component.href}
                      >
                        {component.label}
                      </Link>
                    </React.Fragment>
                  ))}
                </span>,
              ])}
            />
          </DocsSubsection>

          <DocsSubsection id="attention-explorer" title="Guiding attention">
            <AttentionExplorerDemo />
            <DocsProse>
              Under <code>prefers-reduced-motion</code>, every layer keeps its
              surface fill, shadow weight, scrim opacity, and focus order.
              Spatial travel and 3D depth tilt drop away in favor of{" "}
              <code>duration.instant</code> fades.
            </DocsProse>
          </DocsSubsection>
        </div>
      </DocsSection>

      <DocsSection id="invite-dialog" title="Invite dialog">
        <DocsProse>
          Dialog at surface 5, role picker at surface 7 — no props passed
          between them.
        </DocsProse>
        <SurfacesInviteDemo />
      </DocsSection>
    </DocsArticle>
  )
}
