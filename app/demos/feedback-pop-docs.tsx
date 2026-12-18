"use client"

import * as React from "react"
import { HeartIcon } from "@heroicons/react/16/solid"

import { PlaygroundFigure, PlaygroundStage } from "@/components/site/playground"
import { Button } from "@/components/ui/button"
import {
  feedbackPop,
  FeedbackPopHost,
  FeedbackPopProvider,
} from "@/components/ui/feedback-pop"

/**
 * Provider wraps the figure (clip off) so pops stay pinned to the demo but
 * can paint past the stage edges while they animate.
 */
function FeedbackPopDemoShell({
  children,
  code,
}: {
  children: React.ReactNode
  code: string
}) {
  return (
    <FeedbackPopProvider clip={false}>
      <PlaygroundFigure code={code}>
        <PlaygroundStage>{children}</PlaygroundStage>
      </PlaygroundFigure>
      <FeedbackPopHost />
    </FeedbackPopProvider>
  )
}

export function FeedbackPopRiseDemo() {
  return (
    <FeedbackPopDemoShell
      code={`import { feedbackPop } from "@/components/ui/feedback-pop"

feedbackPop("+1", event) // click a few times`}
    >
      <Button
        onClick={(event) => {
          feedbackPop("+1", event)
        }}
        type="button"
      >
        Like
      </Button>
    </FeedbackPopDemoShell>
  )
}

export function FeedbackPopBounceDemo() {
  return (
    <FeedbackPopDemoShell
      code={`feedbackPop("Nice", { …event, variant: "bounce" })`}
    >
      <Button
        onClick={(event) => {
          feedbackPop("Nice", { event, variant: "bounce" })
        }}
        type="button"
      >
        Bounce
      </Button>
    </FeedbackPopDemoShell>
  )
}

export function FeedbackPopIconDemo() {
  return (
    <FeedbackPopDemoShell
      code={`feedbackPop(<HeartIcon className="text-destructive" />, { …event, variant: "bounce" })`}
    >
      <Button
        onClick={(event) => {
          feedbackPop(<HeartIcon className="size-4 text-destructive" />, {
            event,
            variant: "bounce",
          })
        }}
        type="button"
      >
        Heart
      </Button>
    </FeedbackPopDemoShell>
  )
}

export function FeedbackPopAnchorDemo() {
  const buttonRef = React.useRef<HTMLButtonElement>(null)

  return (
    <FeedbackPopDemoShell code={`feedbackPop("Copied", { anchor })`}>
      <Button
        onClick={() => {
          feedbackPop("Copied", { anchor: buttonRef.current })
        }}
        ref={buttonRef}
        type="button"
      >
        Copy link
      </Button>
    </FeedbackPopDemoShell>
  )
}
