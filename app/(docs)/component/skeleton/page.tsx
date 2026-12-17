import type { Metadata } from "next"
import Link from "next/link"

import {
  SkeletonAnimationDemo,
  SkeletonDataDemo,
  SkeletonPageStatesDemo,
  SkeletonRevealDemo,
  SkeletonRevealModeDemo,
  SkeletonTextDemo,
} from "@/app/demos/skeleton-docs"
import {
  DocsArticle,
  DocsProse,
  DocsSection,
  DocsSubsection,
  DocsTable,
} from "@/components/site/docs-article"
import { getCatalogItem, installCommand } from "@/lib/catalog"

export const metadata: Metadata = {
  title: "Skeleton — Mercury",
  description:
    "Skullet skeletons in Mercury tokens. Wrap the loaded view; the skeleton is measured from it, so nothing moves when the data lands.",
}

const toc = [
  { id: "overview", title: "Overview" },
  {
    id: "reveal",
    title: "Reveal",
    items: [{ id: "reveal-mode", title: "Reveal mode" }],
  },
  { id: "page-states", title: "Page states" },
  { id: "data", title: "Data and samples" },
  { id: "animation", title: "Animation" },
  { id: "text", title: "Text lines" },
  { id: "tokens", title: "Tokens" },
  { id: "api", title: "API" },
]

export default function SkeletonPage() {
  const item = getCatalogItem("skeleton")
  if (!item) return null

  return (
    <DocsArticle install={installCommand(item.slug)} lede={item.description} title={item.title} toc={toc}>
      <DocsSection id="reveal" title="Reveal">
        <DocsProse>
          Drive <code>loading</code>. The skeleton is measured from the view it
          will become, so the reveal moves nothing.
        </DocsProse>
        <SkeletonRevealDemo />
        <DocsSubsection id="reveal-mode" title="Reveal mode">
          <DocsProse>
            <code>smart</code> reveals at once for a fast load, whole for something
            small, otherwise top to bottom.
          </DocsProse>
          <SkeletonRevealModeDemo />
        </DocsSubsection>
      </DocsSection>

      <DocsSection id="page-states" title="Page states">
        <DocsProse>
          Page loading is Skeleton. Pass an <Link href="/component/empty">Empty</Link>{" "}
          through <code>emptyMessage</code> when the list is empty, and an{" "}
          <Link href="/component/error">ErrorState</Link> through <code>error</code>{" "}
          when the request failed. Spinner stays on pending controls, not the page.
        </DocsProse>
        <SkeletonPageStatesDemo />
      </DocsSection>

      <DocsSection id="data" title="Data and samples">
        <DocsProse>
          Loading while <code>data</code> is null. <code>sample</code> draws the
          first skeleton. It waits 150ms, so a fast load never flashes.
        </DocsProse>
        <SkeletonDataDemo />
      </DocsSection>

      <DocsSection id="animation" title="Animation">
        <DocsProse>
          <code>shimmer</code> sweeps one highlight across the page.{" "}
          <code>group-shimmer</code> sweeps each skeleton on its own.{" "}
          <code>pulse</code> fades. All of them hold still under reduced motion.
        </DocsProse>
        <SkeletonAnimationDemo />
      </DocsSection>

      <DocsSection id="text" title="Text lines">
        <DocsProse>
          Each line of text gets a bar between two of the font&apos;s own
          lines. The default runs ascender to descender. x-height to baseline
          draws a tighter bar for dense type.
        </DocsProse>
        <SkeletonTextDemo />
      </DocsSection>

      <DocsSection id="tokens" title="Tokens">
        <DocsProse>
          Skullet reads custom properties, so the skeleton follows the theme
          and dark mode with no provider. Any section can set its own.
        </DocsProse>
        <DocsTable
          headers={["Property", "Mercury value"]}
          rows={[
            [<code key="p">--skullet-base</code>, <code key="v">var(--muted)</code>],
            [
              <code key="p">--skullet-highlight</code>,
              "background at 70% in light, foreground at 8% in dark",
            ],
            [<code key="p">--skullet-radius</code>, <code key="v">var(--radius-sm)</code>],
            [<code key="p">--skullet-animation</code>, <code key="v">shimmer</code>],
          ]}
        />
      </DocsSection>

      <DocsSection id="api" title="API">
        <DocsTable
          headers={["Prop", "Type", "Description"]}
          rows={[
            [<code key="p">loading</code>, "boolean", "Shows the skeleton, even over data, as for a refetch."],
            [<code key="p">data</code>, "T | null", "Loading while null. Passed to children once set."],
            [<code key="p">sample</code>, "T", "Draws the first skeleton before any data has loaded."],
            [<code key="p">id</code>, "string", "Remembers the shape across visits under this key."],
            [<code key="p">label</code>, "string", "Read to screen readers while loading."],
            [<code key="p">error</code>, "ReactNode", "Shown in place of the content. Pass an ErrorState."],
            [<code key="p">empty</code>, "boolean", "Shows emptyMessage instead of the content."],
            [<code key="p">emptyMessage</code>, "ReactNode", "Pass an Empty."],
            [<code key="p">onReveal</code>, "() => void", "Called once content lands over a skeleton."],
          ]}
        />
        <DocsProse>
          <code>SkeletonBox</code> is a block with no content to measure.{" "}
          <code>skullet-block</code> forces one block. <code>skullet-ignore</code>{" "}
          skips an element.
        </DocsProse>
      </DocsSection>
    </DocsArticle>
  )
}
