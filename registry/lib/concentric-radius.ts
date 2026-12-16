// @mercury 0.3.0
"use client"

import * as React from "react"
import type { CSSProperties } from "react"

/**
 * Mercury radius tokens (`--radius: 0.875rem` → `lg` = 14px).
 * Keep in sync with `@theme inline` in `app/globals.css`.
 */
export const RADIUS_TOKENS = {
  xs: { cssVar: "var(--radius-xs)", px: 8, className: "concentric-radius-xs" },
  sm: { cssVar: "var(--radius-sm)", px: 10, className: "concentric-radius-sm" },
  md: { cssVar: "var(--radius-md)", px: 12, className: "concentric-radius-md" },
  lg: { cssVar: "var(--radius-lg)", px: 14, className: "concentric-radius-lg" },
  xl: { cssVar: "var(--radius-xl)", px: 16, className: "concentric-radius-xl" },
  "2xl": {
    cssVar: "var(--radius-2xl)",
    px: 20,
    className: "concentric-radius-2xl",
  },
  "3xl": {
    cssVar: "var(--radius-3xl)",
    px: 24,
    className: "concentric-radius-3xl",
  },
} as const

export type RadiusToken = keyof typeof RADIUS_TOKENS

export type ConcentricLength = number | RadiusToken | (string & {})

/** Utility class that applies `min(outer, max(--radius, outer - padding - border))` to a nested element. */
export const concentricInner = "rounded-concentric" as const

function resolveRadiusValue(value: ConcentricLength): string {
  if (typeof value === "number") return `${value}px`
  if (value in RADIUS_TOKENS) {
    return RADIUS_TOKENS[value as RadiusToken].cssVar
  }
  return value
}

function resolveLengthValue(value: number | string): string {
  return typeof value === "number" ? `${value}px` : value
}

/**
 * Soft `lg` fallback in px when `--radius` has not been measured yet.
 * CSS floors at `var(--concentric-min-radius, var(--radius))`. Set
 * `--concentric-min-radius` on a container (e.g. `0px` for menus) to opt its
 * descendants out of the floor and get the exact `outer - padding` radius.
 *
 * For live Customize / kit updates in JS, prefer `useConcentricMinRadius()`.
 */
export const CONCENTRIC_MIN_RADIUS = RADIUS_TOKENS.lg.px

/**
 * Live `--radius` in px. Tracks kit Customize updates on `<html>`
 * (`style`, `data-kit-radius`). Use as the `floor` argument to
 * `concentricRadius` so nested JS layouts match `rounded-concentric`.
 */
export function useConcentricMinRadius(
  fallback: number = CONCENTRIC_MIN_RADIUS
): number {
  const [floor, setFloor] = React.useState(fallback)

  React.useEffect(() => {
    const root = document.documentElement
    const probe = document.createElement("div")
    probe.style.cssText =
      "position:absolute;visibility:hidden;pointer-events:none;height:0;width:var(--radius)"
    document.body.appendChild(probe)

    const read = () => {
      setFloor(Math.round(probe.getBoundingClientRect().width))
    }
    read()

    const observer = new MutationObserver(read)
    observer.observe(root, {
      attributes: true,
      attributeFilter: ["style", "class", "data-kit-radius"],
    })

    return () => {
      observer.disconnect()
      probe.remove()
    }
  }, [])

  return floor
}

/**
 * Concentric inner corner radius in pixels:
 * `min(outer, max(--radius, outer - padding - border))`. The inner corner never
 * drops below `floor` (pass `useConcentricMinRadius()` for the live token) and
 * never exceeds the outer radius.
 */
export function concentricRadius(
  outer: number,
  padding: number,
  border = 0,
  floor: number = CONCENTRIC_MIN_RADIUS
): number {
  return Math.min(outer, Math.max(floor, outer - padding - border))
}

/**
 * CSS `min(outer, max(var(--radius), calc(...)))` expression for a concentric
 * inner corner radius. Floor matches Customize via `var(--radius)`.
 */
export function concentricCssRadius(
  outer: ConcentricLength,
  padding: number | string,
  border: number | string = 0
): string {
  const outerValue = resolveRadiusValue(outer)
  const paddingValue = resolveLengthValue(padding)
  const borderValue = resolveLengthValue(border)

  if (border === 0 || borderValue === "0px") {
    return `min(${outerValue}, max(var(--concentric-min-radius, var(--radius)), calc(${outerValue} - ${paddingValue})))`
  }

  return `min(${outerValue}, max(var(--concentric-min-radius, var(--radius)), calc(${outerValue} - ${paddingValue} - ${borderValue})))`
}

export type ConcentricStyleOptions = {
  /** Outer radius as px, a Mercury token (`"lg"`, `"2xl"`), or any CSS length. */
  radius?: ConcentricLength
  /** Inset or padding subtracted from the outer radius (px or CSS length). */
  padding?: number | string
  /** Optional outer border width subtracted from the outer radius (px or CSS length). */
  border?: number | string
  /** Also apply `borderRadius` from `--concentric-radius`. Defaults to `true` when `radius` is passed. */
  applyRadius?: boolean
  /** Also apply `padding` from `--concentric-padding`. Defaults to `false`. */
  applyPadding?: boolean
}

/**
 * Inline CSS custom properties for an outer concentric container.
 * Descendants using `rounded-concentric` (or directional `rounded-t-concentric`, etc.)
 * compute `min(outer, max(--radius, outer - padding - border))`.
 */
export function concentricStyle({
  radius,
  padding,
  border,
  applyRadius = radius !== undefined,
  applyPadding = false,
}: ConcentricStyleOptions): CSSProperties {
  const style: Record<string, string> = {}

  if (radius !== undefined) {
    style["--concentric-radius"] = resolveRadiusValue(radius)
    if (applyRadius) {
      style.borderRadius = "var(--concentric-radius)"
    }
  }

  if (padding !== undefined) {
    style["--concentric-padding"] = resolveLengthValue(padding)
    if (applyPadding) {
      style.padding = "var(--concentric-padding)"
    }
  }

  if (border !== undefined) {
    style["--concentric-border"] = resolveLengthValue(border)
  }

  return style as CSSProperties
}
