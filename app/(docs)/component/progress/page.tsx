import type { Metadata } from "next"

import { ProgressDemo } from "@/app/demos/progress-docs"
import { CodeBlock } from "@/components/site/code-block"
import {
  DocsArticle,
  DocsProse,
  DocsSection,
  DocsTable,
} from "@/components/site/docs-article"
import { getCatalogItem, installCommand } from "@/lib/catalog"

export const metadata: Metadata = {
  title: "Progress — Mercury",
  description:
    "Base UI determinate progress bar with label and formatted value slots on muted track and foreground indicator.",
}

const toc = [
  { id: "overview", title: "Overview" },
  { id: "anatomy", title: "Anatomy" },
  { id: "api", title: "API" },
]

const usageSample = `import {
  Progress,
  ProgressIndicator,
  ProgressLabel,
  ProgressTrack,
  ProgressValue,
} from "@/components/ui/progress"

<Progress value={62}>
  <ProgressLabel>Uploading</ProgressLabel>
  <ProgressTrack>
    <ProgressIndicator />
  </ProgressTrack>
  <ProgressValue />
</Progress>`

export default function ProgressPage() {
  const item = getCatalogItem("progress")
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
          Set <code>value</code> on <code>Progress</code> (0–100 by default).
          Nest <code>ProgressIndicator</code> inside{" "}
          <code>ProgressTrack</code>.
        </DocsProse>
        <ProgressDemo />
        <CodeBlock>{usageSample}</CodeBlock>
      </DocsSection>
      <DocsSection id="api" title="API">
        <DocsTable
          headers={["Export", "Role"]}
          rows={[
            [
              <code key="r">Progress</code>,
              <>
                Root. <code>value</code> is 0–100 unless you set{" "}
                <code>min</code> and <code>max</code>.
              </>,
            ],
            [<code key="l">ProgressLabel</code>, "Optional title above the track."],
            [<code key="t">ProgressTrack</code>, "Muted rounded track behind the fill."],
            [<code key="i">ProgressIndicator</code>, "Foreground fill whose width follows value."],
            [<code key="v">ProgressValue</code>, "Optional formatted percentage beside the label."],
          ]}
        />
      </DocsSection>
    </DocsArticle>
  )
}