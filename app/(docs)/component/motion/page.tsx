import type { Metadata } from "next"

import { MotionDurationDemo } from "@/app/demos/motion-docs"
import {
  DocsArticle,
  DocsProse,
  DocsSection,
  DocsTable,
} from "@/components/site/docs-article"
import { getCatalogItem, installCommand } from "@/lib/catalog"
import { ease, spring } from "@/lib/motion"

export const metadata: Metadata = {
  title: "Motion — Mercury",
  description:
    "Shared durations, easing, and the height spring. Import these instead of inventing a second curve.",
}

const toc = [
  { id: "overview", title: "Overview" },
  { id: "duration", title: "Duration" },
  { id: "easing", title: "Easing" },
  { id: "springs", title: "Springs" },
  { id: "reduced", title: "Reduced motion" },
]

export default function MotionPage() {
  const item = getCatalogItem("motion")
  if (!item) return null

  return (
    <DocsArticle install={installCommand(item.slug)} lede={item.description} title={item.title} toc={toc}>
      <DocsProse>
        The same names are CSS variables, such as{" "}
        <code>var(--duration-fast)</code>.
      </DocsProse>
      <DocsSection id="duration" title="Duration">
        <DocsProse>
          Named steps from instant through slow. Prefer these over ad-hoc
          milliseconds so components stay in sync.
        </DocsProse>
        <MotionDurationDemo />
      </DocsSection>
      <DocsSection id="easing" title="Easing">
        <DocsProse>
          Enter, standard, and exit curves. Import <code>ease</code> from the
          motion item.
        </DocsProse>
        <DocsTable
          headers={["Token", "Values", "Use it for"]}
          rows={[
            [
              <code key="enter">ease.enter</code>,
              <code key="enter-v">{ease.enter}</code>,
              "Elements arriving on screen.",
            ],
            [
              <code key="standard">ease.standard</code>,
              <code key="standard-v">{ease.standard}</code>,
              "Default for color, opacity, and small fades.",
            ],
            [
              <code key="exit">ease.exit</code>,
              <code key="exit-v">{ease.exit}</code>,
              "Elements leaving. Accelerates away.",
            ],
          ]}
        />
      </DocsSection>

      <DocsSection id="springs" title="Springs">
        <DocsProse>
          <code>springHeight</code> runs <code>spring.smooth</code> and returns
          the height to auto when it settles.
        </DocsProse>
        <DocsTable
          headers={["Preset", "Values", "Use it for"]}
          rows={[
            [
              <code key="smooth">spring.smooth</code>,
              <span key="smooth-v">
                visualDuration: {spring.smooth.visualDuration}, bounce:{" "}
                {spring.smooth.bounce}
              </span>,
              "Panels, height changes, and layout shifts. Never overshoots.",
            ],
          ]}
        />
      </DocsSection>

      <DocsSection id="reduced" title="Reduced motion">
        <DocsProse>
          <code>prefersReducedMotion()</code> reads the system setting. Keep
          the end state. Drop travel and the height spring, and fade over{" "}
          <code>duration.instant</code>.
        </DocsProse>
      </DocsSection>
    </DocsArticle>
  )
}
