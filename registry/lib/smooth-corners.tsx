// @mercury 0.3.0
"use client"

import {
  useCallback,
  useEffect,
  useMemo,
  useState,
  useSyncExternalStore,
  type Ref,
  type RefCallback,
  type RefObject,
} from "react"
import { cornerOptionsToBorderRadius } from "@lisse/core"
import {
  SmoothCorners,
  useSmoothCorners,
  type CornerConfig,
  type SmoothCornerOptions,
  type UseEffectsOptions,
} from "@lisse/react"

/** Mercury default: Lisse squircle at full smoothing. */
export const SQUIRCLE = {
  curve: "squircle",
  smoothing: 1,
} as const satisfies Pick<CornerConfig, "curve" | "smoothing">

function corner(radius: number): CornerConfig {
  return { radius, ...SQUIRCLE }
}

/**
 * Radius presets aligned to Mercury `--radius*` tokens
 * (`--radius: 0.875rem` → lg = 14px).
 *
 * Always Lisse squircle with smoothing `1`.
 */
export const CORNERS = {
  xs: corner(8),
  sm: corner(10),
  md: corner(12),
  lg: corner(14),
  xl: corner(16),
  "2xl": corner(20),
} as const satisfies Record<string, CornerConfig>

export type CornerSize = keyof typeof CORNERS

/** Conventional sizes used by Mercury overlays. Tokens, so they follow `--radius`. */
export const OVERLAY_CORNERS = {
  menu: "lg",
  popover: "lg",
  tooltip: "sm",
  toast: "lg",
  dialog: "xl",
  panel: "xl",
} as const satisfies Record<string, CornerSize>

/** Each `--radius-*` token as an offset from `--radius`, mirroring `app/globals.css`. */
const TOKEN_DELTA_PX: Record<CornerSize, number> = {
  xs: -6,
  sm: -4,
  md: -2,
  lg: 0,
  xl: 2,
  "2xl": 6,
}

/** Floors that clamp small tokens (`max(2px, ...)` in `globals.css`). */
const TOKEN_FLOOR_PX: Partial<Record<CornerSize, number>> = { xs: 2, sm: 2 }

/** Fallback keeps the expression valid when the host app hasn't set `--radius`. */
const RADIUS_VAR = "var(--radius, 0.875rem)"

/** CSS for a token, so `--concentric-radius` and first paint track the live `--radius`. */
function tokenCssRadius(size: CornerSize): string {
  const delta = TOKEN_DELTA_PX[size]
  const sum =
    delta === 0
      ? RADIUS_VAR
      : `calc(${RADIUS_VAR} ${delta < 0 ? "-" : "+"} ${Math.abs(delta)}px)`
  const floor = TOKEN_FLOOR_PX[size]
  return floor === undefined ? sum : `max(${floor}px, ${sum})`
}

/** Lisse needs a number, so resolve a token against the measured `--radius` in px. */
function liveTokenRadius(size: CornerSize, radiusPx: number): number {
  return Math.max(TOKEN_FLOOR_PX[size] ?? 0, radiusPx + TOKEN_DELTA_PX[size])
}

/**
 * The live `--radius` in CSS px. Lisse builds its clip-path in JavaScript from
 * a number, so this measures a probe and re-reads it when the kit changes
 * `--radius` on `<html>`. Starts at the Soft `lg` value so SSR has a sane value.
 */
export function useRadiusPx(): number {
  const [px, setPx] = useState<number>(CORNERS.lg.radius)

  useEffect(() => {
    const probe = document.createElement("div")
    probe.style.cssText = `position:absolute;visibility:hidden;pointer-events:none;height:0;width:${RADIUS_VAR}`
    document.body.appendChild(probe)

    const read = () => setPx(probe.getBoundingClientRect().width)
    read()

    const observer = new MutationObserver(read)
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["style", "class"],
    })

    return () => {
      observer.disconnect()
      probe.remove()
    }
  }, [])

  return px
}

function resolveLiveCorners(
  corners: SmoothCornerOptions | CornerSize,
  radiusPx: number
): SmoothCornerOptions {
  if (typeof corners === "string") {
    return { ...SQUIRCLE, radius: liveTokenRadius(corners, radiusPx) }
  }
  return resolveCorners(corners)
}

export type EdgeSide = "top" | "right" | "bottom" | "left"

function resolveCorner(value: number | CornerConfig): number | CornerConfig {
  if (typeof value === "number") {
    return value === 0 ? 0 : corner(value)
  }
  return {
    ...SQUIRCLE,
    ...value,
    curve: value.curve ?? SQUIRCLE.curve,
    smoothing: value.smoothing ?? SQUIRCLE.smoothing,
  }
}

/** Apply squircle + smoothing 1 unless the caller overrides them. */
export function resolveCorners(
  options: SmoothCornerOptions | CornerSize
): SmoothCornerOptions {
  if (typeof options === "string") return CORNERS[options]
  if ("radius" in options) {
    return resolveCorner(options) as CornerConfig
  }
  return {
    topLeft:
      options.topLeft !== undefined ? resolveCorner(options.topLeft) : undefined,
    topRight:
      options.topRight !== undefined
        ? resolveCorner(options.topRight)
        : undefined,
    bottomRight:
      options.bottomRight !== undefined
        ? resolveCorner(options.bottomRight)
        : undefined,
    bottomLeft:
      options.bottomLeft !== undefined
        ? resolveCorner(options.bottomLeft)
        : undefined,
  }
}

/**
 * CSS `border-radius` that approximates a Lisse preset for SSR / first paint.
 * Lisse clears the inline value once the clip-path is ready; keep
 * `[data-slot=smooth-corners][data-state=ready] { border-radius: 0 }` so a
 * later React render can't put the fallback back and square the squircle.
 */
export function cornersCssRadius(
  corners: SmoothCornerOptions | CornerSize = OVERLAY_CORNERS.panel
): string {
  if (typeof corners === "string") return tokenCssRadius(corners)
  return cornerOptionsToBorderRadius(resolveCorners(corners))
}

/**
 * Round only the free edge of a sheet/drawer that docks to the viewport.
 * e.g. `side="right"` → smooth top-left + bottom-left.
 */
export function edgeCorners(
  side: EdgeSide,
  size: CornerConfig | CornerSize | number = OVERLAY_CORNERS.dialog
): SmoothCornerOptions {
  const cornerValue: number | CornerConfig =
    typeof size === "string"
      ? CORNERS[size]
      : typeof size === "number"
        ? corner(size)
        : resolveCorner(size)
  const flat = 0
  switch (side) {
    case "top":
      return {
        topLeft: flat,
        topRight: flat,
        bottomRight: cornerValue,
        bottomLeft: cornerValue,
      }
    case "right":
      return {
        topLeft: cornerValue,
        topRight: flat,
        bottomRight: flat,
        bottomLeft: cornerValue,
      }
    case "bottom":
      return {
        topLeft: cornerValue,
        topRight: cornerValue,
        bottomRight: flat,
        bottomLeft: flat,
      }
    case "left":
      return {
        topLeft: flat,
        topRight: cornerValue,
        bottomRight: cornerValue,
        bottomLeft: flat,
      }
  }
}

export function composeRefs<T>(
  ...refs: Array<Ref<T> | undefined>
): RefCallback<T> {
  return (node) => {
    for (const ref of refs) {
      if (!ref) continue
      if (typeof ref === "function") {
        ref(node)
      } else {
        ref.current = node
      }
    }
  }
}

function cornersKey(corners: SmoothCornerOptions | CornerSize): string {
  return typeof corners === "string" ? corners : JSON.stringify(corners)
}

function readThemeSignature(): string {
  if (typeof document === "undefined") return ""
  const root = document.documentElement
  const mode = root.classList.contains("dark")
    ? "dark"
    : root.classList.contains("light")
      ? "light"
      : ""
  return `${mode}:${root.getAttribute("data-theme") ?? ""}`
}

const themeListeners = new Set<() => void>()
let themeObserver: MutationObserver | null = null
let cachedThemeSignature = ""

function subscribeThemeSignature(listener: () => void) {
  if (typeof document === "undefined") return () => {}
  if (themeListeners.size === 0) {
    cachedThemeSignature = readThemeSignature()
    themeObserver = new MutationObserver(() => {
      const next = readThemeSignature()
      if (next === cachedThemeSignature) return
      cachedThemeSignature = next
      themeListeners.forEach((fn) => fn())
    })
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class", "data-theme"],
    })
  }
  themeListeners.add(listener)
  return () => {
    themeListeners.delete(listener)
    if (themeListeners.size === 0 && themeObserver) {
      themeObserver.disconnect()
      themeObserver = null
    }
  }
}

function getThemeSignatureSnapshot() {
  if (typeof document === "undefined") return ""
  if (!themeObserver) {
    cachedThemeSignature = readThemeSignature()
  }
  return cachedThemeSignature
}

function useThemeSignature() {
  return useSyncExternalStore(
    subscribeThemeSignature,
    getThemeSignatureSnapshot,
    () => ""
  )
}

/**
 * Apply Lisse smooth corners to an existing element.
 *
 * Prefer this over `<SmoothCorners>` for Base UI popups and any element that
 * must stay the direct layout / focus target.
 */
export function useCorners(
  ref: RefObject<HTMLElement | null>,
  corners: SmoothCornerOptions | CornerSize = OVERLAY_CORNERS.panel,
  effectsOptions?: UseEffectsOptions
) {
  const radiusPx = useRadiusPx()
  const themeSignature = useThemeSignature()
  const key = cornersKey(corners)
  const resolved = useMemo(
    () => resolveLiveCorners(corners, radiusPx),
    [key, corners, radiusPx]
  )
  const fallbackBorderRadius = useMemo(
    () => cornerOptionsToBorderRadius(resolved),
    [resolved]
  )
  // Lisse extracts computed box-shadow/border once per ref identity and strips
  // them inline. Passing a fresh ref wrapper when light/dark mode changes
  // triggers cleanup + re-extraction so SVG shadows match the active theme.
  const themedRef = useMemo<RefObject<HTMLElement | null>>(
    () => ({
      get current() {
        return ref.current
      },
    }),
    [ref, themeSignature]
  )
  useSmoothCorners(themedRef, resolved, {
    ...effectsOptions,
    fallbackBorderRadius:
      effectsOptions?.fallbackBorderRadius ?? fallbackBorderRadius,
  })
}

/**
 * Local ref + optional forwarded ref, already wired to `useCorners`.
 * Drop `ref` onto the target element. Also set `style.borderRadius` to
 * `cornersCssRadius(...)` during render so SSR / first paint aren't square.
 */
export function useCornerRef<T extends HTMLElement>(
  corners: SmoothCornerOptions | CornerSize = OVERLAY_CORNERS.panel,
  forwardedRef?: Ref<T>,
  effectsOptions?: UseEffectsOptions
) {
  // Popups mount their element after the component, so Lisse has to re-attach
  // whenever the node changes. A fresh ref object per node triggers that.
  const [node, setNode] = useState<T | null>(null)
  const nodeRef = useMemo(() => ({ current: node }), [node])
  const key = cornersKey(corners)
  const fallbackBorderRadius = useMemo(
    () => cornersCssRadius(corners),
    [key, corners]
  )
  useCorners(nodeRef, corners, effectsOptions)
  const ref = useCallback(
    (el: T | null) => {
      // Approximate radius until clip-path lands (cleared when data-state=ready).
      if (el) el.style.borderRadius = fallbackBorderRadius
      setNode(el)
      if (!forwardedRef) return
      if (typeof forwardedRef === "function") {
        forwardedRef(el)
      } else {
        forwardedRef.current = el
      }
    },
    [forwardedRef, fallbackBorderRadius]
  )
  return ref
}

export { SmoothCorners, useSmoothCorners }
export type { CornerConfig, SmoothCornerOptions, UseEffectsOptions }
