"use client"

import { Children, type ReactNode } from "react"

import { CodeBlock } from "@/components/site/code-block"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"
import { Elevated } from "@/lib/elevated"
import { ScrollFade } from "@/lib/scroll-fade"
import {
  OVERLAY_CORNERS,
  cornersCssRadius,
  useCornerRef,
} from "@/lib/smooth-corners"
import { cn } from "@/lib/utils"

export function PlaygroundFigure({
  children,
  className,
  code,
}: {
  children: ReactNode
  className?: string
  /** Source shown in a tray that extends out from behind the bottom of the example. */
  code?: string
}) {
  const trayBgRef = useCornerRef<HTMLDivElement>(OVERLAY_CORNERS.panel)
  const cssRadius = cornersCssRadius(OVERLAY_CORNERS.panel)

  const example = (
    <Elevated
      className={cn(
        "flex min-w-0 flex-col overflow-hidden",
        code ? "relative z-0" : className,
      )}
      offset={2}
      shadowLevel={2}
    >
      {children}
    </Elevated>
  )

  if (code === undefined) return example

  return (
    // Keep the outer wrapper unclipped so Lisse's `z-index: -1` shadow/ring
    // sibling on `example` isn't cropped on the top or sides; paint the
    // borderless tray backdrop behind it (`-z-20`) with matching smooth corners.
    <div className={cn("relative isolate flex min-w-0 flex-col", className)}>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-20 bg-surface-2"
        ref={trayBgRef}
        style={{ borderRadius: cssRadius }}
      />
      {example}
      <CodeBlock bare className="min-w-0 px-5 py-4">
        {code}
      </CodeBlock>
    </div>
  )
}

export function PlaygroundStage({
  children,
  className,
}: {
  children: ReactNode
  className?: string
}) {
  return (
    <div
      className={cn(
        "flex min-h-40 flex-wrap items-center justify-center gap-3 px-6 py-10",
        className
      )}
    >
      {children}
    </div>
  )
}

export function PlaygroundRow({
  label,
  children,
  className,
}: {
  label?: string
  children: ReactNode
  className?: string
}) {
  return (
    <div
      className={cn(
        "flex min-w-0 flex-wrap items-center gap-x-3 gap-y-2 border-t border-border p-3",
        className
      )}
    >
      {label ? (
        <span className="shrink-0 pl-1 text-sm text-muted-foreground">
          {label}
        </span>
      ) : null}
      {children}
    </div>
  )
}

/**
 * Lays several option groups out in one wrapping row with a hairline between
 * neighbours that share a line. Each group carries its own leading divider and
 * the list is pulled left by the same amount, so the divider of whichever group
 * starts a line lands outside the clipped wrapper instead of dangling.
 */
export function PlaygroundGroups({
  children,
  className,
}: {
  children: ReactNode
  className?: string
}) {
  return (
    <div
      className={cn("-m-1 min-w-0 flex-1 overflow-hidden p-1", className)}
      data-playground-groups=""
    >
      <div className="-ml-2.5 flex flex-wrap items-center gap-x-2.5 gap-y-2">
        {Children.toArray(children).map((child, index) => (
          <div
            className="relative flex min-w-0 max-w-full items-center pl-2.5"
            key={index}
          >
            <span
              aria-hidden="true"
              className="absolute top-1/2 left-0 h-4 w-px -translate-y-1/2 bg-border"
            />
            {child}
          </div>
        ))}
      </div>
    </div>
  )
}

export function PlaygroundOptions<T extends string>({
  label,
  options,
  value,
  onValueChange,
  className,
}: {
  label: string
  options: readonly { value: T; label: string }[]
  value: T
  onValueChange: (value: T) => void
  className?: string
}) {
  return (
    <ScrollFade
      axis="x"
      className={cn(
        "min-w-[min(100%,14rem)] max-w-full flex-1 in-data-[playground-groups]:min-w-0 in-data-[playground-groups]:flex-none",
        className
      )}
      fade="1.5rem"
    >
      <ToggleGroup
        aria-label={label}
        className="w-max min-w-full flex-nowrap"
        spacing={1}
        value={[value]}
        onValueChange={(next) => {
          if (next[0]) onValueChange(next[0] as T)
        }}
      >
        {options.map((option) => (
          <ToggleGroupItem
            className="grow shrink-0 basis-auto whitespace-nowrap text-muted-foreground aria-pressed:text-foreground"
            key={option.value}
            value={option.value}
          >
            {option.label}
          </ToggleGroupItem>
        ))}
      </ToggleGroup>
    </ScrollFade>
  )
}
