"use client"

import { PlaygroundFigure, PlaygroundStage } from "@/components/site/playground"
import {
  Progress,
  ProgressIndicator,
  ProgressLabel,
  ProgressTrack,
  ProgressValue,
} from "@/components/ui/progress"

const PROGRESS_CODE = `import {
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

export function ProgressDemo() {
  return (
    <PlaygroundFigure code={PROGRESS_CODE}>
      <PlaygroundStage>
        <Progress value={62} className="flex w-full max-w-sm flex-col gap-2">
          <div className="flex items-center justify-between gap-2">
            <ProgressLabel>Uploading</ProgressLabel>
            <ProgressValue />
          </div>
          <ProgressTrack>
            <ProgressIndicator />
          </ProgressTrack>
        </Progress>
      </PlaygroundStage>
    </PlaygroundFigure>
  )
}