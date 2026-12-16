// @mercury 0.3.0

/**
 * Portable Mercury theme extensions.
 *
 * Values live in this item’s `cssVars` (installed into the consumer CSS).
 * `--hover` / `--hover-light` derive from the host `--foreground` so Fluid Hover
 * and controls adopt the consumer palette without this app’s globals.css.
 */
export const themeTokens = {
  hover: "bg-hover",
  hoverLight: "bg-hover-light",
  active: "bg-active",
  selected: "bg-selected",
} as const

/**
 * Focus style helpers.
 *
 * Default is match-hover (wash / fill, no ring). Classic rings only apply when
 * an ancestor sets `data-focus-style="ring"` (FocusProvider / MercuryProvider).
 */
export const focusRing =
  "in-data-[focus-style=ring]:focus-visible:border-ring in-data-[focus-style=ring]:focus-visible:ring-3 in-data-[focus-style=ring]:focus-visible:ring-ring/50"

export const focusRingThin =
  "in-data-[focus-style=ring]:focus-visible:ring-2 in-data-[focus-style=ring]:focus-visible:ring-ring"

export const focusRingOffset =
  "in-data-[focus-style=ring]:focus-visible:ring-3 in-data-[focus-style=ring]:focus-visible:ring-ring/50 in-data-[focus-style=ring]:focus-visible:ring-offset-2 in-data-[focus-style=ring]:focus-visible:ring-offset-background"

export const focusRingData =
  "in-data-[focus-style=ring]:data-focus-visible:ring-3 in-data-[focus-style=ring]:data-focus-visible:ring-ring/50"

export const focusRingSidebar =
  "in-data-[focus-style=ring]:focus-visible:ring-2"

/** ::before wash on focus; suppressed in ring mode unless also hovered. */
export const focusBefore =
  "focus-visible:before:opacity-100 in-data-[focus-style=ring]:focus-visible:before:opacity-0 in-data-[focus-style=ring]:hover:before:opacity-100"

/** bg-hover on focus; suppressed in ring mode unless also hovered. */
export const focusBg =
  "focus-visible:bg-hover in-data-[focus-style=ring]:focus-visible:bg-transparent in-data-[focus-style=ring]:hover:bg-hover"

export const focusBgLight =
  "focus-visible:bg-hover-light in-data-[focus-style=ring]:focus-visible:bg-transparent in-data-[focus-style=ring]:hover:bg-hover-light"
