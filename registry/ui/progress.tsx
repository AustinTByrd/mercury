// @mercury 0.3.0
"use client"

import * as React from "react"
import { Progress as ProgressPrimitive } from "@base-ui/react/progress"
import { cn } from "@/lib/utils"

const Progress = ProgressPrimitive.Root

function ProgressTrack({
  className,
  children,
  ref: forwardedRef,
  ...props
}: ProgressPrimitive.Track.Props) {
  return (
    <ProgressPrimitive.Track
      ref={forwardedRef}
      data-slot="progress-track"
      className={cn(
        "relative h-1.5 w-full overflow-hidden rounded-full bg-muted",
        className,
      )}
      {...props}
    >
      {children}
    </ProgressPrimitive.Track>
  )
}

function ProgressIndicator({
  className,
  ref: forwardedRef,
  ...props
}: ProgressPrimitive.Indicator.Props) {
  return (
    <ProgressPrimitive.Indicator
      ref={forwardedRef}
      data-slot="progress-indicator"
      className={cn(
        "h-full rounded-full bg-foreground transition-[width] duration-(--duration-standard) ease-(--ease-standard)",
        className,
      )}
      {...props}
    />
  )
}

function ProgressLabel({
  className,
  ref: forwardedRef,
  ...props
}: ProgressPrimitive.Label.Props) {
  return (
    <ProgressPrimitive.Label
      ref={forwardedRef}
      data-slot="progress-label"
      className={cn("text-sm font-medium text-foreground", className)}
      {...props}
    />
  )
}

function ProgressValue({
  className,
  ref: forwardedRef,
  ...props
}: ProgressPrimitive.Value.Props) {
  return (
    <ProgressPrimitive.Value
      ref={forwardedRef}
      data-slot="progress-value"
      className={cn("text-sm text-muted-foreground tabular-nums", className)}
      {...props}
    />
  )
}

export { Progress, ProgressIndicator, ProgressLabel, ProgressTrack, ProgressValue }