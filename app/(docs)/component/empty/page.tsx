import type { Metadata } from "next"
import Link from "next/link"

import {
  EmptyFixFlowDemo,
  EmptyReducedMotionDemo,
  EmptyVisualFlowDemo,
} from "@/app/demos/empty-docs"
import { EmptyDemo } from "@/app/demos/states-docs"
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
  title: "Empty — Mercury",
  description:
    "Static empty views with icon, title, sentence, and actions. EmptyState is an advanced fix-flow takeover for onboarding.",
}

const toc = [
  { id: "overview", title: "Overview" },
  { id: "anatomy", title: "Anatomy" },
  {
    id: "fix-flow",
    title: "Fix-flow takeover (advanced)",
    items: [{ id: "single-icon", title: "Single-icon flow" }],
  },
  { id: "reduced-motion", title: "Reduced motion" },
  { id: "api", title: "API" },
]

const staticSample = `<Empty
  icon={<InboxIcon />}
  title="No orders yet"
  description="Orders you create will show up here."
  actions={<Button>New order</Button>}
/>`

export default function EmptyPage() {
  const item = getCatalogItem("empty")
  if (!item) return null

  return (
    <DocsArticle
      install={installCommand(item.slug)}
      lede={item.description}
      title={item.title}
      toc={toc}
    >
      <DocsSection id="anatomy" title="Anatomy">
        <DocsProse>
          Icon, title, one sentence, actions. Icons are Heroicons{" "}
          <code>24/outline</code>. <code>EmptyState</code> is only an onboarding
          or fix-flow takeover. For page loading, wrap the view in{" "}
          <Link href="/component/skeleton">Skeleton</Link> and pass Empty as{" "}
          <code>emptyMessage</code>.
        </DocsProse>
        <EmptyDemo />
        <CodeBlock>{staticSample}</CodeBlock>
      </DocsSection>

      <DocsSection id="fix-flow" title="Fix-flow takeover (advanced)">
        <DocsProse>
          <code>status</code> runs idle, loading, syncing, success, revealed.
          The action becomes a spinner, then a sage check, then the content,
          and focus moves with it.
        </DocsProse>
        <EmptyFixFlowDemo />
        <DocsSubsection id="single-icon" title="Single-icon flow">
          <DocsProse>
            <code>EmptyStateVisual</code> when the flow has one icon, not two
            endpoints. Idle, spinner, sage check, then the content.
          </DocsProse>
          <EmptyVisualFlowDemo />
        </DocsSubsection>
      </DocsSection>

      <DocsSection id="reduced-motion" title="Reduced motion">
        <DocsProse>
          Reduced motion keeps every state and drops the travel. It fades.
        </DocsProse>
        <EmptyReducedMotionDemo />
      </DocsSection>

      <DocsSection id="api" title="API">
        <DocsProse>
          All composable parts read status and motion preferences from{" "}
          <code>EmptyState</code> via <code>useEmptyState</code>. Root, title,
          and description accept Base UI <code>render</code> props for semantic
          element overrides.
        </DocsProse>
        <DocsTable
          headers={["Component / Prop", "Type", "Default"]}
          rows={[
            [
              <code key="st">EmptyState · status</code>,
              '"idle" | "loading" | "syncing" | "success" | "revealed"',
              '"idle"',
            ],
            [
              <code key="ds">EmptyState · defaultStatus</code>,
              "EmptyStateStatus",
              '"idle"',
            ],
            [
              <code key="os">EmptyState · onStatusChange</code>,
              "(status: EmptyStateStatus) => void",
              "—",
            ],
            [
              <code key="rv">EmptyState · revealed</code>,
              "boolean",
              'status === "revealed"',
            ],
            [
              <code key="rm">EmptyState · reducedMotion</code>,
              "boolean",
              "system preference",
            ],
            [
              <code key="an">EmptyState · announcement</code>,
              "string | Partial<Record<EmptyStateStatus, string>>",
              "active heading + defaults",
            ],
            [
              <code key="br">EmptyStateBridge · from / to</code>,
              "ReactNode / ReactNode",
              "—",
            ],
            [
              <code key="vs">EmptyStateVisual · icon / successIcon</code>,
              "ReactNode / ReactNode",
              "— / CheckIcon",
            ],
            [
              <code key="bd">EmptyStateBackdrop · rows</code>,
              "number",
              "5",
            ],
            [
              <code key="hd">EmptyStateHeader · stepKey</code>,
              "string",
              "derived from children",
            ],
            [
              <code key="as">EmptyStateActions · hideOn</code>,
              "EmptyStateStatus[]",
              '["syncing", "success", "revealed"]',
            ],
            [
              <code key="ac">EmptyStateAction · loading / loadingLabel</code>,
              "boolean / string",
              'status === "loading" / "Working…"',
            ],
            [
              <code key="ct">EmptyStateContent</code>,
              "Revealed content container with focus handoff",
              "—",
            ],
            [
              <code key="em">Empty · icon / title / description / actions</code>,
              "Simple static empty view",
              "—",
            ],
          ]}
        />
      </DocsSection>
    </DocsArticle>
  )
}
