"use client"

import * as React from "react"

import { PlaygroundFigure, PlaygroundStage } from "@/components/site/playground"
import { Elevated } from "@/lib/elevated"
import { CORNERS, SmoothCorners, useCornerRef } from "@/lib/smooth-corners"
import { cn } from "@/lib/utils"

const PRESETS_CODE = `import { CORNERS, OVERLAY_CORNERS } from "@/lib/smooth-corners"

CORNERS.xs   // 6
CORNERS.sm   // 8
CORNERS.md   // 10
CORNERS.lg   // 12  — menus
CORNERS.xl   // 14  — dialogs / panels
CORNERS["2xl"] // 18

OVERLAY_CORNERS.menu    // lg
OVERLAY_CORNERS.tooltip // sm
OVERLAY_CORNERS.dialog  // xl
OVERLAY_CORNERS.panel   // xl`

const ELEVATED_CODE = `<Elevated offset={2} shadowLevel={3}>
  Menu
</Elevated>

<Elevated offset={4} corners="lg">
  Tighter panel
</Elevated>

<Elevated offset={4} corners={{ radius: 24 }}>
  Custom radius (still squircle / smoothing 1)
</Elevated>`

const HOOK_CODE = `const ref = useCornerRef("xl")

return <div ref={ref} className="bg-surface-3 shadow-surface-4">…</div>

// Edge-docked panel (only the free edge is rounded):
const edgeRef = useCornerRef(edgeCorners("right"))`

function CompareCard({
  label,
  children,
  className,
}: {
  label: string
  children: React.ReactNode
  className?: string
}) {
  return (
    <div className="flex flex-col gap-2">
      <p className="text-xs font-medium text-muted-foreground">{label}</p>
      <div className={cn("flex items-center justify-center p-6", className)}>
        {children}
      </div>
    </div>
  )
}

export function SmoothCornersCompareDemo() {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <CompareCard label="CSS border-radius">
        <div className="flex size-28 items-center justify-center rounded-xl bg-surface-3 text-xs font-medium shadow-surface-4">
          arc
        </div>
      </CompareCard>
      <CompareCard label="Lisse squircle">
        <SmoothCorners
          corners={CORNERS.xl}
          className="flex size-28 items-center justify-center bg-surface-3 text-xs font-medium shadow-surface-4"
        >
          squircle
        </SmoothCorners>
      </CompareCard>
    </div>
  )
}

export function SmoothCornersSizesDemo() {
  return (
    <PlaygroundFigure code={PRESETS_CODE}>
      <PlaygroundStage className="gap-4">
        {(Object.keys(CORNERS) as Array<keyof typeof CORNERS>).map((size) => (
          <div key={size} className="flex flex-col items-center gap-2">
            <SmoothCorners
              corners={CORNERS[size]}
              className="flex size-16 items-center justify-center bg-surface-4 text-[10px] font-medium shadow-surface-3"
            >
              {size}
            </SmoothCorners>
            <span className="text-xs text-muted-foreground">{size}</span>
          </div>
        ))}
      </PlaygroundStage>
    </PlaygroundFigure>
  )
}

export function SmoothCornersElevatedDemo() {
  return (
    <PlaygroundFigure code={ELEVATED_CODE}>
      <PlaygroundStage className="gap-4">
        <Elevated className="w-44 p-4" offset={1} shadowLevel={3}>
          <p className="text-sm font-medium">Menu panel</p>
          <p className="mt-1 text-xs text-muted-foreground">
            Elevated defaults to panel corners (xl).
          </p>
        </Elevated>
        <Elevated className="w-44 p-4" corners="lg" offset={1} shadowLevel={3}>
          <p className="text-sm font-medium">corners=&quot;lg&quot;</p>
          <p className="mt-1 text-xs text-muted-foreground">
            Pass a preset key when you want a tighter radius.
          </p>
        </Elevated>
      </PlaygroundStage>
    </PlaygroundFigure>
  )
}

export function SmoothCornersHookDemo() {
  const ref = useCornerRef("xl")

  return (
    <PlaygroundFigure code={HOOK_CODE}>
      <PlaygroundStage>
        <div
          ref={ref}
          className="flex h-24 items-center justify-center bg-surface-4 px-6 text-sm font-medium shadow-surface-4"
        >
          useCornerRef on a plain div
        </div>
      </PlaygroundStage>
    </PlaygroundFigure>
  )
}
