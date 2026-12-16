// @mercury 0.3.0

/**
 * Type ramp. Each step is a size, a line-height, and an optical-size (`opsz`) point.
 * Geist calibrates spacing in the variable font; Mercury maps each step to `opsz`
 * instead of manual tracking. Theme variables `--text-*` and `--text-*--opsz` match
 * these values. The ramp ends at 5xl.
 */
export const typeRamp = {
  xs: {
    className: "text-xs",
    size: "0.75rem",
    lineHeight: "1rem",
    opsz: 12,
    display: false,
    role: "Meta and captions.",
  },
  sm: {
    className: "text-sm",
    size: "0.875rem",
    lineHeight: "1.25rem",
    opsz: 14,
    display: false,
    role: "Default UI and controls.",
  },
  base: {
    className: "text-base",
    size: "1rem",
    lineHeight: "1.5rem",
    opsz: 16,
    display: false,
    role: "Reading and prose.",
  },
  lg: {
    className: "text-lg",
    size: "1.125rem",
    lineHeight: "1.75rem",
    opsz: 18,
    display: false,
    role: "Leads and large UI.",
  },
  xl: {
    className: "text-xl",
    size: "1.25rem",
    lineHeight: "1.75rem",
    opsz: 20,
    display: true,
    role: "Small titles.",
  },
  "2xl": {
    className: "text-2xl",
    size: "1.5rem",
    lineHeight: "2rem",
    opsz: 24,
    display: true,
    role: "Section titles.",
  },
  "3xl": {
    className: "text-3xl",
    size: "1.875rem",
    lineHeight: "2.25rem",
    opsz: 30,
    display: true,
    role: "Page titles.",
  },
  "4xl": {
    className: "text-4xl",
    size: "2.25rem",
    lineHeight: "2.75rem",
    opsz: 36,
    display: true,
    role: "Display titles.",
  },
  "5xl": {
    className: "text-5xl",
    size: "3rem",
    lineHeight: "3.5rem",
    opsz: 48,
    display: true,
    role: "Rare, large display.",
  },
} as const

export type TypeStep = keyof typeof typeRamp

/** `font-variation-settings` for a ramp step (sans/UI). */
export function typeOpszSettings(
  step: TypeStep,
  weight: number = 400
): `'wght' ${number}, 'opsz' ${number}` {
  return `'wght' ${weight}, 'opsz' ${typeRamp[step].opsz}`
}

/**
 * Drop cap. Put on a paragraph, or on a `prose` root so the first paragraph’s
 * opening letter sinks in Geist Serif. Default and minimum are two lines; use
 * `drop-cap-3` or `drop-cap-4` for taller caps. Or set `--drop-cap-lines` on a
 * `drop-cap` element for a custom height (clamped to at least 2 in CSS).
 */
export const dropCap = "drop-cap" as const

export type DropCapLines = 2 | 3 | 4

/** Class for a drop cap of `lines` body lines tall (default 2; minimum 2). */
export function dropCapClass(lines: DropCapLines = 2) {
  return lines === 2 ? dropCap : (`drop-cap-${lines}` as const)
}