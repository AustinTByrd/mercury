// @mercury 0.3.0

import * as React from "react"
import { cn } from "@/lib/utils"

/**
 * Edge-aware scroll fades.
 *
 * `mask-image` dissolves the overflow into whatever sits behind the scroller.
 * A scroll-driven animation grows the start fade as you leave the start and
 * shrinks the end fade as you arrive, so a resting edge stays solid.
 *
 * Optional `blur` stacks progressive backdrop blurs in a fixed-size band
 * that fades in and out with scroll (blur strength, not element opacity —
 * opacity on an ancestor traps backdrop-filter).
 *
 * The classes live in this item's CSS. Keep the lengths below in sync with it.
 */
export const scrollFade = {
  /** Dissolve length. Override with `--scroll-fade` on the scroller. */
  size: "2.5rem",
  /** Scroll distance from none to full. Override with `--scroll-fade-range`. */
  range: "2.5rem",
  /** Peak progressive blur. Override with `--scroll-fade-blur`. */
  blur: "8px",
} as const

/** Vertical scroller. Pair with `overflow-y-auto`. */
export const scrollFadeY = "scroll-fade-y"

/** Horizontal scroller. Pair with `overflow-x-auto`. */
export const scrollFadeX = "scroll-fade-x"

const scrollbarNone = "[scrollbar-width:none] [&::-webkit-scrollbar]:hidden"

/**
 * Craft-style progressive blur: four overlapping bands.
 * Light blur covers most of the edge; heavier blur only the outer stretch.
 * Peak is `--scroll-fade-blur` (default 8px); each band is a fraction of that.
 */
const blurLayers = [
  { strength: 0.125, start: "0%", end: "30%" },
  { strength: 0.25, start: "20%", end: "50%" },
  { strength: 0.5, start: "40%", end: "70%" },
  { strength: 1, start: "60%", end: "90%" },
] as const

function ScrollFadeBlur({
  edge,
  axis,
}: {
  edge: "start" | "end"
  axis: "y" | "x"
}) {
  return (
    <div
      aria-hidden="true"
      className="scroll-fade-blur"
      data-axis={axis}
      data-edge={edge}
      data-slot="scroll-fade-blur"
    >
      {blurLayers.map((layer) => {
        const blurAmount = `calc(var(--scroll-fade-blur, ${scrollFade.blur}) * ${layer.strength} * var(--scroll-fade-blur-opacity, 0))`
        return (
          <span
            className="scroll-fade-blur-layer"
            key={layer.start}
            style={
              {
                "--scroll-fade-blur-start": layer.start,
                "--scroll-fade-blur-end": layer.end,
                backdropFilter: `blur(${blurAmount})`,
                WebkitBackdropFilter: `blur(${blurAmount})`,
              } as React.CSSProperties
            }
          />
        )
      })}
    </div>
  )
}

export function ScrollFade({
  axis = "y",
  scrollbar,
  fade,
  blur = false,
  className,
  style,
  children,
  ...props
}: React.ComponentProps<"div"> & {
  /** Which way the content scrolls. */
  axis?: "y" | "x"
  /**
   * `none` hides the scrollbar. The mask covers the bar too, so a visible
   * bar fades at its ends. Horizontal rows hide it unless you pass `auto`.
   */
  scrollbar?: "auto" | "none"
  /** Dissolve length. Sets `--scroll-fade`. */
  fade?: string
  /**
   * Progressive backdrop blur in a fixed-size band on each edge. Strength
   * fades in and out with scroll; the mask still grows. Off by default.
   */
  blur?: boolean
}) {
  const hide = scrollbar === "none" || (scrollbar === undefined && axis === "x")
  const fadeVars =
    fade === undefined
      ? undefined
      : ({ "--scroll-fade": fade } as React.CSSProperties)

  const scroller = (
    <div
      className={cn(
        "w-full min-w-0 max-w-full",
        axis === "y"
          ? "overflow-x-hidden overflow-y-auto scroll-fade-y"
          : "overflow-x-auto overflow-y-hidden scroll-fade-x",
        hide && scrollbarNone,
        className,
      )}
      data-axis={axis}
      data-slot="scroll-fade"
      style={blur ? style : { ...fadeVars, ...style }}
      {...props}
    >
      {children}
    </div>
  )

  if (!blur) return scroller

  return (
    <div
      className="scroll-fade-frame relative min-h-0 w-full min-w-0 max-w-full"
      data-axis={axis}
      data-slot="scroll-fade-frame"
      style={fadeVars}
    >
      {scroller}
      <ScrollFadeBlur axis={axis} edge="start" />
      <ScrollFadeBlur axis={axis} edge="end" />
    </div>
  )
}
