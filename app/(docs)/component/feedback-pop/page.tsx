import type { Metadata } from "next"

import {
  FeedbackPopAnchorDemo,
  FeedbackPopBounceDemo,
  FeedbackPopIconDemo,
  FeedbackPopRiseDemo,
} from "@/app/demos/feedback-pop-docs"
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
  title: "Feedback pop — Mercury",
  description:
    "Imperative click-anchored pops: bare text or icon. rise floats and fades; bounce scales in and out with a soft tilt. A la carte.",
}

const toc = [
  { id: "overview", title: "Overview" },
  { id: "setup", title: "Setup" },
  {
    id: "variants",
    title: "Variants",
    items: [{ id: "variant", title: "Style" }],
  },
  { id: "placement", title: "Placement" },
  { id: "accessibility", title: "Accessibility" },
  { id: "api", title: "API" },
]

const setupSample = `import {
  FeedbackPopHost,
  FeedbackPopProvider,
} from "@/components/ui/feedback-pop"

// Scope pops to this box — they scroll with it and clip by default.
<FeedbackPopProvider>
  {children}
  <FeedbackPopHost />
</FeedbackPopProvider>

// Full-app shell (no clip):
<FeedbackPopProvider clip={false}>
  {children}
  <FeedbackPopHost />
</FeedbackPopProvider>`

const usageSample = `import { feedbackPop } from "@/components/ui/feedback-pop"

feedbackPop("+1", event)

feedbackPop("Nice", { event, variant: "bounce" })

feedbackPop("Copied", { anchor: buttonEl })`

export default function FeedbackPopPage() {
  const item = getCatalogItem("feedback-pop")
  if (!item) return null

  return (
    <DocsArticle
      install={installCommand(item.slug)}
      lede={item.description}
      title={item.title}
      toc={toc}
    >
      <>
        <DocsSection id="setup" title="Setup">
          <DocsProse>
            A la carte — wrap the surface in <code>FeedbackPopProvider</code>,
            mount <code>FeedbackPopHost</code> inside it, then call{" "}
            <code>feedbackPop()</code>. Pops pin to that root so they move with
            the container instead of the viewport. These demos use{" "}
            <code>clip={"{false}"}</code> so the motion is not cut off; pass{" "}
            <code>clip</code> (default) when you want them masked. Not wired
            into the starter.
          </DocsProse>
          <CodeBlock>{setupSample}</CodeBlock>
          <DocsProse>
            About two seconds, then gone. Bare text or an icon — no chip, no
            surface.
          </DocsProse>
          <FeedbackPopRiseDemo />
          <CodeBlock>{usageSample}</CodeBlock>
        </DocsSection>

        <DocsSection id="variants" title="Variants">
          <DocsSubsection id="variant" title="Style">
            <DocsProse>
              <code>rise</code> (default) scales in, wiggles, floats up, and
              fades. <code>bounce</code> springs in with a slight tilt, holds,
              then snaps shut with a reverse bounce.
            </DocsProse>
            <FeedbackPopBounceDemo />
            <FeedbackPopIconDemo />
          </DocsSubsection>
        </DocsSection>

        <DocsSection id="placement" title="Placement">
          <DocsProse>
            Pass a pointer event, <code>{`{ x, y }`}</code>, or{" "}
            <code>anchor</code>. Coordinates resolve into the nearest provider
            root, so pops stay inside that box as the page scrolls. The first
            pop sits a little above the point (<code>offsetY</code>, default
            12). Follow-ups scatter nearby — click a few times. Opt out with{" "}
            <code>scatter: false</code>.
          </DocsProse>
          <FeedbackPopAnchorDemo />
        </DocsSection>

        <DocsSection id="accessibility" title="Accessibility">
          <DocsProse>
            Pops are decorative: <code>pointer-events: none</code> and{" "}
            <code>aria-hidden</code>. Announce real status with{" "}
            <code>toast()</code>. Reduced motion uses a short fade instead of
            springs, wiggles, and tilts.
          </DocsProse>
        </DocsSection>

        <DocsSection id="api" title="API">
          <DocsProse>
            <code>feedbackPop(content, eventOrOptions)</code> returns the pop
            id. Content is text or any React node (icons welcome).
          </DocsProse>
          <DocsTable
            headers={["Option", "Values", "Default"]}
            rows={[
              [
                <code key="v">variant</code>,
                <>
                  <code key="vr">&quot;rise&quot;</code> ·{" "}
                  <code key="vb">&quot;bounce&quot;</code>
                </>,
                <code key="vd">&quot;rise&quot;</code>,
              ],
              [
                <code key="d">duration</code>,
                "milliseconds for the full lifetime",
                <code key="dd">2000</code>,
              ],
              [
                <code key="e">event</code>,
                "pointer-like with clientX / clientY",
                "none",
              ],
              [
                <code key="xy">x, y</code>,
                "viewport coordinates",
                "none",
              ],
              [
                <code key="a">anchor</code>,
                "Element — top-center of its box",
                "none",
              ],
              [
                <code key="r">root</code>,
                "Element — pin inside this provider root",
                "nearest provider",
              ],
              [
                <code key="o">offsetY</code>,
                "pixels above the resolved point",
                <code key="od">12</code>,
              ],
              [
                <code key="s">scatter</code>,
                "jitter follow-ups in a cluster",
                <code key="sd">true</code>,
              ],
              [<code key="c">className</code>, "string on the label", "none"],
            ]}
          />
          <DocsProse>
            <code>FeedbackPopProvider</code> accepts <code>clip</code>{" "}
            (default <code>true</code>) and <code>className</code>.
          </DocsProse>
        </DocsSection>
      </>
    </DocsArticle>
  )
}
