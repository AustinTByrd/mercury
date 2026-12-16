// @mercury 0.3.0

/**
 * Variable-font weight tokens for `fontVariationSettings`. Pairs `wght` with
 * `opsz` on Geist’s type ramp so weight shifts keep the same optical size
 * (UI, body, and title steps — not Inter’s separate opsz range).
 */
export const fontWeights = {
  normal: "'wght' 400, 'opsz' 14",
  semibold: "'wght' 550, 'opsz' 16",
  bold: "'wght' 700, 'opsz' 20",
} as const