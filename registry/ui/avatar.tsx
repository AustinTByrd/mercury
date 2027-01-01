// @mercury 0.3.0
"use client"

import * as React from "react"
import type { CSSProperties } from "react"

import {
  chartPalette,
  chartTokens,
  isChartColor,
  type ChartColor,
} from "@/lib/chart-palette"
import { mediaRing } from "@/lib/theme"
import { cn } from "@/lib/utils"

export type AvatarSize = "xs" | "sm" | "md" | "lg" | "xl"
export type AvatarShape = "circle" | "square"
export type AvatarStatus = "online" | "offline" | "busy" | "away"
export type AvatarStatusPosition =
  | "top-right"
  | "top-left"
  | "bottom-right"
  | "bottom-left"
export type AvatarLoadingStatus = "idle" | "loading" | "loaded" | "error"
export type AvatarStackTopmost = "right" | "left"
export type AvatarStackHover = "none" | "lift" | "expand"
export type AvatarColor = ChartColor | (string & {})

// Size presets only set `--avatar-size`; every internal dimension derives from it via calc().
const AVATAR_SIZE_CLASSES: Record<AvatarSize, string> = {
  xs: "[--avatar-size:1.5rem]",
  sm: "[--avatar-size:1.75rem]",
  md: "[--avatar-size:2rem]",
  lg: "[--avatar-size:2.5rem]",
  xl: "[--avatar-size:3rem]",
}

// Composite every status fill over the page so a photo never shows through,
// even if a palette token or injected color carries alpha.
const AVATAR_STATUS_PALETTE_FILLS: Record<ChartColor, string> = {
  blue: "bg-background [background-image:linear-gradient(var(--bc-blue-edge-hover),var(--bc-blue-edge-hover))]",
  sand: "bg-background [background-image:linear-gradient(var(--bc-sand-edge-hover),var(--bc-sand-edge-hover))]",
  terracotta:
    "bg-background [background-image:linear-gradient(var(--bc-terracotta-edge-hover),var(--bc-terracotta-edge-hover))]",
  plum: "bg-background [background-image:linear-gradient(var(--bc-plum-edge-hover),var(--bc-plum-edge-hover))]",
  sage: "bg-background [background-image:linear-gradient(var(--bc-sage-edge-hover),var(--bc-sage-edge-hover))]",
  amber:
    "bg-background [background-image:linear-gradient(var(--bc-amber-edge-hover),var(--bc-amber-edge-hover))]",
}

const AVATAR_STATUS_COLORS: Record<AvatarStatus, string> = {
  online: AVATAR_STATUS_PALETTE_FILLS.sage,
  away: AVATAR_STATUS_PALETTE_FILLS.amber,
  busy: AVATAR_STATUS_PALETTE_FILLS.terracotta,
  offline:
    "bg-background [background-image:linear-gradient(color-mix(in_oklab,var(--muted-foreground)_78%,var(--background)),color-mix(in_oklab,var(--muted-foreground)_78%,var(--background)))]",
}

const AVATAR_STATUS_POSITIONS: Record<AvatarStatusPosition, string> = {
  "top-right": "top-0 right-0",
  "top-left": "top-0 left-0",
  "bottom-right": "right-0 bottom-0",
  "bottom-left": "bottom-0 left-0",
}

const AVATAR_STATUS_SHAPES: Record<AvatarShape, string> = {
  circle: "rounded-full",
  square: "rounded-[calc(var(--_avatar-size)_*_0.08)]",
}

const AVATAR_STATUS_LABELS: Record<AvatarStatus, string> = {
  online: "Online",
  away: "Away",
  busy: "Busy",
  offline: "Offline",
}

// Opaque tints so stacked neighbours never show through. Each fill starts from
// a quiet gray of the page, then takes a whisper of the Data Foundations hue
// so initials sit under names and photos. Dark palette tokens are translucent,
// so dark mode mixes the solid edge-hover hue over that same gray.
const AVATAR_PALETTE_VARS: Record<ChartColor, string> = {
  blue: "[--avatar-base:color-mix(in_oklab,var(--foreground)_9%,var(--background))] [--avatar-fill:color-mix(in_oklab,var(--bc-blue)_16%,var(--avatar-base))] [--avatar-ink:color-mix(in_oklab,var(--bc-blue-text)_18%,var(--muted-foreground))] dark:[--avatar-fill:color-mix(in_oklab,var(--bc-blue-edge-hover)_16%,var(--avatar-base))] dark:[--avatar-ink:color-mix(in_oklab,var(--bc-blue-text)_22%,var(--muted-foreground))]",
  sand: "[--avatar-base:color-mix(in_oklab,var(--foreground)_9%,var(--background))] [--avatar-fill:color-mix(in_oklab,var(--bc-sand)_16%,var(--avatar-base))] [--avatar-ink:color-mix(in_oklab,var(--bc-sand-text)_18%,var(--muted-foreground))] dark:[--avatar-fill:color-mix(in_oklab,var(--bc-sand-edge-hover)_16%,var(--avatar-base))] dark:[--avatar-ink:color-mix(in_oklab,var(--bc-sand-text)_22%,var(--muted-foreground))]",
  terracotta:
    "[--avatar-base:color-mix(in_oklab,var(--foreground)_9%,var(--background))] [--avatar-fill:color-mix(in_oklab,var(--bc-terracotta)_16%,var(--avatar-base))] [--avatar-ink:color-mix(in_oklab,var(--bc-terracotta-text)_18%,var(--muted-foreground))] dark:[--avatar-fill:color-mix(in_oklab,var(--bc-terracotta-edge-hover)_16%,var(--avatar-base))] dark:[--avatar-ink:color-mix(in_oklab,var(--bc-terracotta-text)_22%,var(--muted-foreground))]",
  plum: "[--avatar-base:color-mix(in_oklab,var(--foreground)_9%,var(--background))] [--avatar-fill:color-mix(in_oklab,var(--bc-plum)_16%,var(--avatar-base))] [--avatar-ink:color-mix(in_oklab,var(--bc-plum-text)_18%,var(--muted-foreground))] dark:[--avatar-fill:color-mix(in_oklab,var(--bc-plum-edge-hover)_16%,var(--avatar-base))] dark:[--avatar-ink:color-mix(in_oklab,var(--bc-plum-text)_22%,var(--muted-foreground))]",
  sage: "[--avatar-base:color-mix(in_oklab,var(--foreground)_9%,var(--background))] [--avatar-fill:color-mix(in_oklab,var(--bc-sage)_16%,var(--avatar-base))] [--avatar-ink:color-mix(in_oklab,var(--bc-sage-text)_18%,var(--muted-foreground))] dark:[--avatar-fill:color-mix(in_oklab,var(--bc-sage-edge-hover)_16%,var(--avatar-base))] dark:[--avatar-ink:color-mix(in_oklab,var(--bc-sage-text)_22%,var(--muted-foreground))]",
  amber:
    "[--avatar-base:color-mix(in_oklab,var(--foreground)_9%,var(--background))] [--avatar-fill:color-mix(in_oklab,var(--bc-amber)_16%,var(--avatar-base))] [--avatar-ink:color-mix(in_oklab,var(--bc-amber-text)_18%,var(--muted-foreground))] dark:[--avatar-fill:color-mix(in_oklab,var(--bc-amber-edge-hover)_16%,var(--avatar-base))] dark:[--avatar-ink:color-mix(in_oklab,var(--bc-amber-text)_22%,var(--muted-foreground))]",
}

const AVATAR_NEUTRAL_VARS =
  "[--avatar-fill:color-mix(in_oklab,var(--foreground)_9%,var(--background))] [--avatar-ink:var(--muted-foreground)]"

// Flat fill with a hairline rim. Type scales with size, a little larger at xs
// so a single letter still reads.
const AVATAR_FALLBACK_LOOK = cn(
  "relative isolate overflow-hidden bg-(--avatar-fill) text-(--avatar-ink)",
  "shadow-[inset_0_0_0_1px_color-mix(in_oklab,var(--foreground)_7%,transparent)]",
  "dark:shadow-[inset_0_0_0_1px_color-mix(in_oklab,var(--foreground)_10%,transparent)]"
)

const AVATAR_TYPE =
  "text-[calc(3px_+_var(--_avatar-size)_*_0.3)] leading-none font-semibold tracking-[-0.03em]"

type AvatarContextValue = {
  imageStatus: AvatarLoadingStatus
  setImageStatus: (status: AvatarLoadingStatus) => void
  hasAccessibleLabel: boolean
  registerImageAlt: (alt: string | undefined) => void
  color?: AvatarColor
}

const AvatarContext = React.createContext<AvatarContextValue | null>(null)

function useAvatarContext() {
  return React.useContext(AvatarContext)
}

function hashSeed(value: string) {
  let hash = 2166136261
  for (let i = 0; i < value.length; i++) {
    hash ^= value.charCodeAt(i)
    hash = Math.imul(hash, 16777619)
  }
  return hash >>> 0
}

export function avatarColorFromSeed(seed: string): ChartColor {
  return chartPalette[hashSeed(seed) % chartPalette.length]
}

function resolveAvatarColor(
  color: AvatarColor | undefined,
  seed: string | undefined
): AvatarColor | undefined {
  if (color) return color
  if (seed) return avatarColorFromSeed(seed)
  return undefined
}

function avatarColorClass(color: AvatarColor | undefined) {
  if (!color) return AVATAR_NEUTRAL_VARS
  if (isChartColor(color)) return AVATAR_PALETTE_VARS[color]
  return AVATAR_NEUTRAL_VARS
}

function avatarCustomColorStyle(
  color: AvatarColor | undefined
): CSSProperties | undefined {
  if (!color || isChartColor(color)) return undefined
  return {
    "--avatar-fill": `color-mix(in oklab, ${color} 16%, color-mix(in oklab, var(--foreground) 9%, var(--background)))`,
    "--avatar-ink": `color-mix(in oklab, ${color} 18%, var(--muted-foreground))`,
  } as CSSProperties
}

export function getAvatarInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean)
  if (parts.length === 0) return ""
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase()
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase()
}

function AvatarInitials({ value }: { value: string }) {
  const chars = Array.from(value)
  if (chars.length !== 2) return value
  return (
    <>
      <span>{chars[0]}</span>
      {/* Below 26px a pair of letters crowds the circle, so only the first shows. */}
      <span className="@max-[1.624rem]/avatar:hidden">{chars[1]}</span>
    </>
  )
}

function renderFallbackContent(children: React.ReactNode) {
  if (typeof children === "string" || typeof children === "number") {
    return <AvatarInitials value={String(children)} />
  }
  return null
}

function avatarLetters(
  fallback: string | undefined,
  name: string | undefined,
  alt: string | undefined
) {
  const explicit = fallback?.trim()
  if (explicit) return explicit
  if (name) {
    const initials = getAvatarInitials(name)
    if (initials) return initials
  }
  if (alt) {
    const initials = getAvatarInitials(alt)
    if (initials) return initials
  }
  return ""
}

export interface AvatarProps extends React.ComponentProps<"span"> {
  src?: string
  alt?: string
  name?: string
  /** Letters shown when the image is missing. Defaults to initials from `name`. */
  fallback?: string
  size?: AvatarSize
  shape?: AvatarShape
  status?: AvatarStatus
  statusLabel?: string
  /**
   * A Data Foundations palette name, or any CSS color. Overrides the status
   * preset fill. Custom colors are composited onto the page so they stay opaque.
   */
  statusColor?: AvatarColor
  /** Corner for the status mark. Defaults to `bottom-right`. */
  statusPosition?: AvatarStatusPosition
  /** Shape of the status mark. Defaults to `circle`. */
  statusShape?: AvatarShape
  /**
   * A Data Foundations palette name, or any CSS color. When omitted, a named
   * avatar hashes onto the palette so the same person keeps the same fill.
   */
  color?: AvatarColor
  delayMs?: number
  onLoadingStatusChange?: (status: AvatarLoadingStatus) => void
  imgProps?: Omit<React.ComponentProps<"img">, "src" | "alt">
}

export function Avatar({
  src,
  alt,
  name,
  fallback,
  size,
  shape = "circle",
  status,
  statusLabel,
  statusColor,
  statusPosition = "bottom-right",
  statusShape = "circle",
  color,
  delayMs = 0,
  onLoadingStatusChange,
  imgProps,
  children,
  className,
  style,
  "aria-label": ariaLabel,
  "aria-hidden": ariaHidden,
  role,
  ...props
}: AvatarProps) {
  const [imageStatus, setImageStatusState] =
    React.useState<AvatarLoadingStatus>(src ? "loading" : "idle")
  const [imageAlt, setImageAlt] = React.useState<string | undefined>(undefined)

  const onLoadingStatusChangeRef = React.useRef(onLoadingStatusChange)
  React.useLayoutEffect(() => {
    onLoadingStatusChangeRef.current = onLoadingStatusChange
  }, [onLoadingStatusChange])

  const setImageStatus = React.useCallback((next: AvatarLoadingStatus) => {
    setImageStatusState((prev) => {
      if (prev === next) return prev
      return next
    })
  }, [])

  React.useEffect(() => {
    onLoadingStatusChangeRef.current?.(imageStatus)
  }, [imageStatus])

  const registerImageAlt = React.useCallback((nextAlt: string | undefined) => {
    setImageAlt(nextAlt)
  }, [])

  const isComposable = children !== undefined
  const resolvedAlt = alt ?? name ?? imageAlt
  const baseAccessibleLabel = ariaLabel ?? resolvedAlt
  const resolvedStatusLabel = status
    ? (statusLabel ?? AVATAR_STATUS_LABELS[status])
    : undefined
  const resolvedColor = resolveAvatarColor(
    color,
    name ?? alt ?? imageAlt ?? ariaLabel
  )

  const isImageVisible = imageStatus === "loaded"
  const shouldExposeRootImgRole =
    !ariaHidden && !isImageVisible && Boolean(baseAccessibleLabel)
  const rootAriaLabel = shouldExposeRootImgRole
    ? resolvedStatusLabel
      ? `${baseAccessibleLabel}, ${resolvedStatusLabel}`
      : baseAccessibleLabel
    : ariaLabel

  const contextValue = React.useMemo<AvatarContextValue>(
    () => ({
      imageStatus,
      setImageStatus,
      hasAccessibleLabel: Boolean(baseAccessibleLabel) || Boolean(ariaHidden),
      registerImageAlt,
      color: resolvedColor,
    }),
    [
      imageStatus,
      setImageStatus,
      baseAccessibleLabel,
      ariaHidden,
      registerImageAlt,
      resolvedColor,
    ]
  )

  return (
    <AvatarContext.Provider value={contextValue}>
      <span
        aria-hidden={ariaHidden}
        aria-label={rootAriaLabel}
        className={cn(
          "@container/avatar [--_avatar-size:var(--avatar-size,2rem)] relative inline-flex shrink-0 select-none items-center justify-center align-middle size-[var(--_avatar-size)]",
          AVATAR_TYPE,
          chartTokens,
          avatarColorClass(resolvedColor),
          shape === "square"
            ? "rounded-[calc(var(--_avatar-size)_*_0.24)]"
            : "rounded-full",
          isImageVisible && mediaRing,
          size && AVATAR_SIZE_CLASSES[size],
          className
        )}
        data-color={resolvedColor}
        data-shape={shape}
        data-slot="avatar"
        data-status={status}
        role={role ?? (shouldExposeRootImgRole ? "img" : undefined)}
        style={{ ...avatarCustomColorStyle(resolvedColor), ...style }}
        {...props}
      >
        {isComposable ? (
          children
        ) : (
          <>
            {src ? (
              <AvatarImage
                alt={resolvedAlt ?? ""}
                src={src}
                {...imgProps}
              />
            ) : null}
            <AvatarFallback delayMs={delayMs}>
              {avatarLetters(fallback, name, alt ?? imageAlt)}
            </AvatarFallback>
            {status ? (
              <AvatarBadge
                color={statusColor}
                label={resolvedStatusLabel}
                position={statusPosition}
                shape={statusShape}
                status={status}
              />
            ) : null}
          </>
        )}
      </span>
    </AvatarContext.Provider>
  )
}

export interface AvatarImageProps extends React.ComponentProps<"img"> {
  onLoadingStatusChange?: (status: AvatarLoadingStatus) => void
}

export function AvatarImage({
  src,
  alt = "",
  className,
  onLoad,
  onError,
  onLoadingStatusChange,
  ...props
}: AvatarImageProps) {
  const ctx = useAvatarContext()
  const setImageStatus = ctx?.setImageStatus
  const registerImageAlt = ctx?.registerImageAlt
  const imgRef = React.useRef<HTMLImageElement | null>(null)
  const [prevSrc, setPrevSrc] = React.useState(src)
  const [localStatus, setLocalStatus] = React.useState<AvatarLoadingStatus>(
    src ? "loading" : "error"
  )

  if (prevSrc !== src) {
    setPrevSrc(src)
    setLocalStatus(src ? "loading" : "error")
  }

  const onLoadingStatusChangeRef = React.useRef(onLoadingStatusChange)
  React.useLayoutEffect(() => {
    onLoadingStatusChangeRef.current = onLoadingStatusChange
  }, [onLoadingStatusChange])

  const reportStatus = React.useCallback(
    (next: AvatarLoadingStatus) => {
      setImageStatus?.(next)
      onLoadingStatusChangeRef.current?.(next)
    },
    [setImageStatus]
  )

  const updateStatus = (next: AvatarLoadingStatus) => {
    setLocalStatus(next)
    reportStatus(next)
  }

  React.useEffect(() => {
    registerImageAlt?.(alt || undefined)
    return () => registerImageAlt?.(undefined)
  }, [alt, registerImageAlt])

  React.useEffect(() => {
    return () => {
      setImageStatus?.("idle")
    }
  }, [setImageStatus])

  React.useEffect(() => {
    // `localStatus` already starts at "error" or "loading" for each `src`.
    if (!src) {
      reportStatus("error")
      return
    }

    const img = imgRef.current
    if (img && img.complete) {
      const next = img.naturalWidth > 0 ? "loaded" : "error"
      setLocalStatus(next)
      reportStatus(next)
      return
    }

    reportStatus("loading")
  }, [src, reportStatus])

  if (!src || localStatus === "error") {
    return null
  }

  return (
    <img
      alt={alt}
      className={cn(
        "absolute inset-0 size-full rounded-[inherit] object-cover",
        localStatus === "loaded" ? "opacity-100" : "pointer-events-none opacity-0",
        className
      )}
      data-slot="avatar-image"
      data-status={localStatus}
      onError={(event) => {
        updateStatus("error")
        onError?.(event)
      }}
      onLoad={(event) => {
        updateStatus("loaded")
        onLoad?.(event)
      }}
      ref={imgRef}
      src={src}
      {...props}
    />
  )
}

export interface AvatarFallbackProps extends React.ComponentProps<"span"> {
  delayMs?: number
  color?: AvatarColor
}

export function AvatarFallback({
  delayMs = 0,
  color,
  children,
  className,
  style,
  ...props
}: AvatarFallbackProps) {
  const ctx = useAvatarContext()
  const [waited, setWaited] = React.useState(false)
  const resolvedColor = color ?? ctx?.color

  const imageStatus = ctx?.imageStatus
  const immediate =
    delayMs <= 0 || imageStatus === "idle" || imageStatus === "error"

  React.useEffect(() => {
    if (immediate) return
    const timer = window.setTimeout(() => setWaited(true), delayMs)
    return () => {
      window.clearTimeout(timer)
      setWaited(false)
    }
  }, [delayMs, imageStatus, immediate])

  if (imageStatus === "loaded" || !(immediate || waited)) {
    return null
  }

  return (
    <span
      aria-hidden={ctx?.hasAccessibleLabel ? true : undefined}
      className={cn(
        "flex size-full items-center justify-center rounded-[inherit]",
        chartTokens,
        avatarColorClass(resolvedColor),
        AVATAR_FALLBACK_LOOK,
        className
      )}
      data-slot="avatar-fallback"
      style={{ ...avatarCustomColorStyle(resolvedColor), ...style }}
      {...props}
    >
      <span
        className="relative inline-flex items-center justify-center leading-none"
        data-slot="avatar-fallback-content"
      >
        {renderFallbackContent(children)}
      </span>
    </span>
  )
}

export interface AvatarBadgeProps extends React.ComponentProps<"span"> {
  status?: AvatarStatus
  label?: string
  color?: AvatarColor
  position?: AvatarStatusPosition
  shape?: AvatarShape
}

function avatarStatusColorStyle(
  color: AvatarColor | undefined
): CSSProperties | undefined {
  if (!color || isChartColor(color)) return undefined
  return {
    backgroundColor: "var(--background)",
    backgroundImage: `linear-gradient(${color}, ${color})`,
  }
}

export function AvatarBadge({
  status = "online",
  label,
  color,
  position = "bottom-right",
  shape = "circle",
  className,
  style,
  ...props
}: AvatarBadgeProps) {
  const ctx = useAvatarContext()
  const resolvedLabel = label ?? AVATAR_STATUS_LABELS[status]
  const exposeSrText = ctx?.imageStatus === "loaded"
  const paletteColor = color && isChartColor(color) ? color : undefined

  return (
    <span
      aria-hidden={exposeSrText ? undefined : true}
      className={cn(
        chartTokens,
        "pointer-events-none absolute z-10 inline-flex items-center justify-center size-[calc(var(--_avatar-size)_*_0.28)] ring-[calc(var(--_avatar-size)_*_0.06)] ring-background",
        AVATAR_STATUS_POSITIONS[position],
        AVATAR_STATUS_SHAPES[shape],
        paletteColor
          ? AVATAR_STATUS_PALETTE_FILLS[paletteColor]
          : color
            ? "bg-background"
            : AVATAR_STATUS_COLORS[status],
        className
      )}
      data-position={position}
      data-shape={shape}
      data-slot="avatar-badge"
      data-status={status}
      style={{ ...avatarStatusColorStyle(color), ...style }}
      {...props}
    >
      {exposeSrText ? <span className="sr-only">{resolvedLabel}</span> : null}
    </span>
  )
}

export interface AvatarStackCountProps extends React.ComponentProps<"span"> {
  count?: number
  formatLabel?: (count: number) => string
}

export function AvatarStackCount({
  count,
  formatLabel = (n) => `${n} more`,
  children,
  className,
  "aria-label": ariaLabel,
  role,
  ...props
}: AvatarStackCountProps) {
  const displayContent =
    children !== undefined
      ? children
      : count !== undefined
        ? `+${count}`
        : null
  const resolvedLabel =
    ariaLabel ?? (count !== undefined ? formatLabel(count) : undefined)

  return (
    <span
      aria-label={resolvedLabel}
      className={cn(
        "@container/avatar [--_avatar-size:var(--avatar-size,2rem)] relative inline-flex shrink-0 select-none items-center justify-center overflow-hidden rounded-full align-middle size-[var(--_avatar-size)] tabular-nums",
        AVATAR_TYPE,
        chartTokens,
        AVATAR_NEUTRAL_VARS,
        AVATAR_FALLBACK_LOOK,
        className
      )}
      data-slot="avatar"
      data-slot-variant="count"
      role={role ?? (resolvedLabel ? "img" : undefined)}
      {...props}
    >
      <span
        aria-hidden={resolvedLabel ? true : undefined}
        className="relative inline-flex items-center justify-center leading-none"
        data-slot="avatar-fallback-content"
      >
        {displayContent}
      </span>
    </span>
  )
}

// Radial-gradient masks punch a true transparent hole (radius = size/2 + gap) centered on the
// overlapping neighbor, letting any background behind the stack show cleanly through.
const RIGHT_TOPMOST_CLASSES = cn(
  "[&>[data-slot=avatar]:not(:last-child)]:[mask-image:radial-gradient(circle_at_calc(var(--_avatar-size)_*_1.5_-_var(--_avatar-overlap))_50%,transparent_calc(var(--_avatar-cut-r)_-_0.35px),black_calc(var(--_avatar-cut-r)_+_0.35px))]",
  "[&>[data-slot=avatar]:not(:last-child)_[data-slot=avatar-fallback-content]]:translate-x-[calc(var(--_avatar-nudge)_*_-1)]"
)

const LEFT_TOPMOST_CLASSES = cn(
  "[&>[data-slot=avatar]:not(:first-child)]:[mask-image:radial-gradient(circle_at_calc(var(--_avatar-overlap)_-_var(--_avatar-size)_/_2)_50%,transparent_calc(var(--_avatar-cut-r)_-_0.35px),black_calc(var(--_avatar-cut-r)_+_0.35px))]",
  "[&>[data-slot=avatar]:not(:first-child)_[data-slot=avatar-fallback-content]]:translate-x-[var(--_avatar-nudge)]"
)

const HOVER_LIFT_CLASSES = cn(
  "[--avatar-stack-lift:0px]",
  "[--avatar-stack-shift:0px]",
  "motion-safe:transition-[--avatar-stack-lift,--avatar-stack-shift] motion-safe:duration-(--duration-standard) motion-safe:ease-in-out",
  "motion-safe:[&:has(>[data-slot=avatar]:hover)]:[--avatar-stack-lift:calc(var(--_avatar-size)_*_-0.12)]",
  "motion-safe:data-[lift-held]:[--avatar-stack-lift:calc(var(--_avatar-size)_*_-0.12)]",
  "data-[lift-phase=shift]:[--avatar-stack-shift:var(--_avatar-overlap)]",
  "data-[lift-phase=exit]:[--avatar-stack-shift:var(--_avatar-overlap)]",
  "[&>[data-slot=avatar]]:motion-safe:transition-transform [&>[data-slot=avatar]]:motion-safe:duration-(--duration-standard) [&>[data-slot=avatar]]:motion-safe:ease-in-out",
  "[&>[data-slot=avatar]_[data-slot=avatar-fallback-content]]:motion-safe:transition-transform [&>[data-slot=avatar]_[data-slot=avatar-fallback-content]]:motion-safe:duration-(--duration-standard) [&>[data-slot=avatar]_[data-slot=avatar-fallback-content]]:motion-safe:ease-in-out",
  "data-[lift-phase=under]:[&>[data-slot=avatar][data-lifted]]:z-10",
  "data-[lift-phase=exit]:[&>[data-slot=avatar][data-lifted]]:z-10",
  "[&>[data-slot=avatar]:hover]:motion-safe:-translate-y-[calc(var(--_avatar-size)_*_0.12)]",
  // The lift moves the lower edge out from under a stationary pointer. Hold
  // the raise while that pointer is still inside the stack.
  "data-[lift-held]:[&>[data-slot=avatar][data-lifted]]:motion-safe:-translate-y-[calc(var(--_avatar-size)_*_0.12)]",
  "[&>[data-slot=avatar]:not(:last-child):is(:hover,[data-lifted])_[data-slot=avatar-fallback-content]]:translate-x-0",
  "[&>[data-slot=avatar]:not(:first-child):is(:hover,[data-lifted])_[data-slot=avatar-fallback-content]]:translate-x-0",
  // Covering neighbors slide aside, then tuck back underneath the lifted avatar.
  "motion-safe:data-[topmost=right]:data-[lift-phase=shift]:[&>[data-slot=avatar][data-lifted]~[data-slot=avatar]]:translate-x-[var(--_avatar-overlap)]",
  "motion-safe:data-[topmost=right]:data-[lift-phase=exit]:[&>[data-slot=avatar][data-lifted]~[data-slot=avatar]]:translate-x-[var(--_avatar-overlap)]",
  "motion-safe:data-[topmost=left]:data-[lift-phase=shift]:[&>[data-slot=avatar]:has(~[data-slot=avatar][data-lifted])]:-translate-x-[var(--_avatar-overlap)]",
  "motion-safe:data-[topmost=left]:data-[lift-phase=exit]:[&>[data-slot=avatar]:has(~[data-slot=avatar][data-lifted])]:-translate-x-[var(--_avatar-overlap)]",
  // The lifted avatar keeps its cut while the covering neighbor slides. The
  // hole travels with that neighbor, and its Y cancels the lift so the cut
  // stays locked to the neighbor that does not rise.
  "data-[topmost=right]:[&>[data-slot=avatar]:not(:last-child):is(:hover,[data-lifted])]:[mask-image:radial-gradient(circle_at_calc(var(--_avatar-size)_*_1.5_-_var(--_avatar-overlap)_+_var(--avatar-stack-shift))_calc(50%_-_var(--avatar-stack-lift)),transparent_calc(var(--_avatar-cut-r)_-_0.35px),black_calc(var(--_avatar-cut-r)_+_0.35px))]",
  "data-[topmost=right]:[&>[data-slot=avatar]:not(:last-child):is(:hover,[data-lifted])]:[-webkit-mask-image:radial-gradient(circle_at_calc(var(--_avatar-size)_*_1.5_-_var(--_avatar-overlap)_+_var(--avatar-stack-shift))_calc(50%_-_var(--avatar-stack-lift)),transparent_calc(var(--_avatar-cut-r)_-_0.35px),black_calc(var(--_avatar-cut-r)_+_0.35px))]",
  "data-[topmost=left]:[&>[data-slot=avatar]:not(:first-child):is(:hover,[data-lifted])]:[mask-image:radial-gradient(circle_at_calc(var(--_avatar-overlap)_-_var(--_avatar-size)_/_2_-_var(--avatar-stack-shift))_calc(50%_-_var(--avatar-stack-lift)),transparent_calc(var(--_avatar-cut-r)_-_0.35px),black_calc(var(--_avatar-cut-r)_+_0.35px))]",
  "data-[topmost=left]:[&>[data-slot=avatar]:not(:first-child):is(:hover,[data-lifted])]:[-webkit-mask-image:radial-gradient(circle_at_calc(var(--_avatar-overlap)_-_var(--_avatar-size)_/_2_-_var(--avatar-stack-shift))_calc(50%_-_var(--avatar-stack-lift)),transparent_calc(var(--_avatar-cut-r)_-_0.35px),black_calc(var(--_avatar-cut-r)_+_0.35px))]",
  // Once the neighbor is aside, keep sliding the hole off the lifted avatar
  // instead of dropping the mask, then park it clear while that neighbor tucks.
  "data-[topmost=right]:data-[lift-phase=under]:[&>[data-slot=avatar]:not(:last-child):is(:hover,[data-lifted])]:[mask-image:radial-gradient(circle_at_calc(var(--_avatar-size)_*_1.5_+_var(--_avatar-overlap)_-_var(--avatar-stack-shift))_calc(50%_-_var(--avatar-stack-lift)),transparent_calc(var(--_avatar-cut-r)_-_0.35px),black_calc(var(--_avatar-cut-r)_+_0.35px))]",
  "data-[topmost=right]:data-[lift-phase=exit]:[&>[data-slot=avatar]:not(:last-child):is(:hover,[data-lifted])]:[mask-image:radial-gradient(circle_at_calc(var(--_avatar-size)_*_1.5_+_var(--_avatar-overlap))_calc(50%_-_var(--avatar-stack-lift)),transparent_calc(var(--_avatar-cut-r)_-_0.35px),black_calc(var(--_avatar-cut-r)_+_0.35px))]",
  "data-[topmost=right]:data-[lift-phase=under]:[&>[data-slot=avatar]:not(:last-child):is(:hover,[data-lifted])]:[-webkit-mask-image:radial-gradient(circle_at_calc(var(--_avatar-size)_*_1.5_+_var(--_avatar-overlap)_-_var(--avatar-stack-shift))_calc(50%_-_var(--avatar-stack-lift)),transparent_calc(var(--_avatar-cut-r)_-_0.35px),black_calc(var(--_avatar-cut-r)_+_0.35px))]",
  "data-[topmost=right]:data-[lift-phase=exit]:[&>[data-slot=avatar]:not(:last-child):is(:hover,[data-lifted])]:[-webkit-mask-image:radial-gradient(circle_at_calc(var(--_avatar-size)_*_1.5_+_var(--_avatar-overlap))_calc(50%_-_var(--avatar-stack-lift)),transparent_calc(var(--_avatar-cut-r)_-_0.35px),black_calc(var(--_avatar-cut-r)_+_0.35px))]",
  "data-[topmost=left]:data-[lift-phase=under]:[&>[data-slot=avatar]:not(:first-child):is(:hover,[data-lifted])]:[mask-image:radial-gradient(circle_at_calc(var(--avatar-stack-shift)_-_var(--_avatar-size)_/_2_-_var(--_avatar-overlap))_calc(50%_-_var(--avatar-stack-lift)),transparent_calc(var(--_avatar-cut-r)_-_0.35px),black_calc(var(--_avatar-cut-r)_+_0.35px))]",
  "data-[topmost=left]:data-[lift-phase=exit]:[&>[data-slot=avatar]:not(:first-child):is(:hover,[data-lifted])]:[mask-image:radial-gradient(circle_at_calc((var(--_avatar-size)_/_2_+_var(--_avatar-overlap))_*_-1)_calc(50%_-_var(--avatar-stack-lift)),transparent_calc(var(--_avatar-cut-r)_-_0.35px),black_calc(var(--_avatar-cut-r)_+_0.35px))]",
  "data-[topmost=left]:data-[lift-phase=under]:[&>[data-slot=avatar]:not(:first-child):is(:hover,[data-lifted])]:[-webkit-mask-image:radial-gradient(circle_at_calc(var(--avatar-stack-shift)_-_var(--_avatar-size)_/_2_-_var(--_avatar-overlap))_calc(50%_-_var(--avatar-stack-lift)),transparent_calc(var(--_avatar-cut-r)_-_0.35px),black_calc(var(--_avatar-cut-r)_+_0.35px))]",
  "data-[topmost=left]:data-[lift-phase=exit]:[&>[data-slot=avatar]:not(:first-child):is(:hover,[data-lifted])]:[-webkit-mask-image:radial-gradient(circle_at_calc((var(--_avatar-size)_/_2_+_var(--_avatar-overlap))_*_-1)_calc(50%_-_var(--avatar-stack-lift)),transparent_calc(var(--_avatar-cut-r)_-_0.35px),black_calc(var(--_avatar-cut-r)_+_0.35px))]",
  // The neighbor behind follows the lift. The neighbor that was in front is
  // cut as it slides back underneath, and that cut travels with the shift.
  "data-[topmost=right]:[&>[data-slot=avatar]:has(+[data-slot=avatar]:is(:hover,[data-lifted]))]:[mask-image:radial-gradient(circle_at_calc(var(--_avatar-size)_*_1.5_-_var(--_avatar-overlap))_calc(50%_+_var(--avatar-stack-lift)),transparent_calc(var(--_avatar-cut-r)_-_0.35px),black_calc(var(--_avatar-cut-r)_+_0.35px))]",
  "data-[topmost=right]:[&>[data-slot=avatar]:has(+[data-slot=avatar]:is(:hover,[data-lifted]))]:[-webkit-mask-image:radial-gradient(circle_at_calc(var(--_avatar-size)_*_1.5_-_var(--_avatar-overlap))_calc(50%_+_var(--avatar-stack-lift)),transparent_calc(var(--_avatar-cut-r)_-_0.35px),black_calc(var(--_avatar-cut-r)_+_0.35px))]",
  "data-[topmost=right]:data-[lift-phase=under]:[&>[data-slot=avatar][data-lifted]+[data-slot=avatar]:last-child]:[mask-image:radial-gradient(circle_at_calc(var(--_avatar-overlap)_-_var(--_avatar-size)_/_2_-_var(--avatar-stack-shift))_calc(50%_+_var(--avatar-stack-lift)),transparent_calc(var(--_avatar-cut-r)_-_0.35px),black_calc(var(--_avatar-cut-r)_+_0.35px))]",
  "data-[topmost=right]:data-[lift-phase=exit]:[&>[data-slot=avatar][data-lifted]+[data-slot=avatar]:last-child]:[mask-image:radial-gradient(circle_at_calc(var(--_avatar-overlap)_-_var(--_avatar-size)_/_2_-_var(--avatar-stack-shift))_calc(50%_+_var(--avatar-stack-lift)),transparent_calc(var(--_avatar-cut-r)_-_0.35px),black_calc(var(--_avatar-cut-r)_+_0.35px))]",
  "data-[topmost=right]:data-[lift-phase=under]:[&>[data-slot=avatar][data-lifted]+[data-slot=avatar]:last-child]:[-webkit-mask-image:radial-gradient(circle_at_calc(var(--_avatar-overlap)_-_var(--_avatar-size)_/_2_-_var(--avatar-stack-shift))_calc(50%_+_var(--avatar-stack-lift)),transparent_calc(var(--_avatar-cut-r)_-_0.35px),black_calc(var(--_avatar-cut-r)_+_0.35px))]",
  "data-[topmost=right]:data-[lift-phase=exit]:[&>[data-slot=avatar][data-lifted]+[data-slot=avatar]:last-child]:[-webkit-mask-image:radial-gradient(circle_at_calc(var(--_avatar-overlap)_-_var(--_avatar-size)_/_2_-_var(--avatar-stack-shift))_calc(50%_+_var(--avatar-stack-lift)),transparent_calc(var(--_avatar-cut-r)_-_0.35px),black_calc(var(--_avatar-cut-r)_+_0.35px))]",
  "data-[topmost=right]:data-[lift-phase=under]:[&>[data-slot=avatar][data-lifted]+[data-slot=avatar]:not(:last-child)]:[mask-image:radial-gradient(circle_at_calc(var(--_avatar-overlap)_-_var(--_avatar-size)_/_2_-_var(--avatar-stack-shift))_calc(50%_+_var(--avatar-stack-lift)),transparent_calc(var(--_avatar-cut-r)_-_0.35px),black_calc(var(--_avatar-cut-r)_+_0.35px)),radial-gradient(circle_at_calc(var(--_avatar-size)_*_1.5_-_var(--_avatar-overlap))_50%,transparent_calc(var(--_avatar-cut-r)_-_0.35px),black_calc(var(--_avatar-cut-r)_+_0.35px))]",
  "data-[topmost=right]:data-[lift-phase=exit]:[&>[data-slot=avatar][data-lifted]+[data-slot=avatar]:not(:last-child)]:[mask-image:radial-gradient(circle_at_calc(var(--_avatar-overlap)_-_var(--_avatar-size)_/_2_-_var(--avatar-stack-shift))_calc(50%_+_var(--avatar-stack-lift)),transparent_calc(var(--_avatar-cut-r)_-_0.35px),black_calc(var(--_avatar-cut-r)_+_0.35px)),radial-gradient(circle_at_calc(var(--_avatar-size)_*_1.5_-_var(--_avatar-overlap))_50%,transparent_calc(var(--_avatar-cut-r)_-_0.35px),black_calc(var(--_avatar-cut-r)_+_0.35px))]",
  "data-[topmost=right]:data-[lift-phase=under]:[&>[data-slot=avatar][data-lifted]+[data-slot=avatar]:not(:last-child)]:[-webkit-mask-image:radial-gradient(circle_at_calc(var(--_avatar-overlap)_-_var(--_avatar-size)_/_2_-_var(--avatar-stack-shift))_calc(50%_+_var(--avatar-stack-lift)),transparent_calc(var(--_avatar-cut-r)_-_0.35px),black_calc(var(--_avatar-cut-r)_+_0.35px)),radial-gradient(circle_at_calc(var(--_avatar-size)_*_1.5_-_var(--_avatar-overlap))_50%,transparent_calc(var(--_avatar-cut-r)_-_0.35px),black_calc(var(--_avatar-cut-r)_+_0.35px))]",
  "data-[topmost=right]:data-[lift-phase=exit]:[&>[data-slot=avatar][data-lifted]+[data-slot=avatar]:not(:last-child)]:[-webkit-mask-image:radial-gradient(circle_at_calc(var(--_avatar-overlap)_-_var(--_avatar-size)_/_2_-_var(--avatar-stack-shift))_calc(50%_+_var(--avatar-stack-lift)),transparent_calc(var(--_avatar-cut-r)_-_0.35px),black_calc(var(--_avatar-cut-r)_+_0.35px)),radial-gradient(circle_at_calc(var(--_avatar-size)_*_1.5_-_var(--_avatar-overlap))_50%,transparent_calc(var(--_avatar-cut-r)_-_0.35px),black_calc(var(--_avatar-cut-r)_+_0.35px))]",
  "data-[topmost=right]:data-[lift-phase=under]:[&>[data-slot=avatar][data-lifted]+[data-slot=avatar]:not(:last-child)]:[mask-composite:intersect]",
  "data-[topmost=right]:data-[lift-phase=exit]:[&>[data-slot=avatar][data-lifted]+[data-slot=avatar]:not(:last-child)]:[mask-composite:intersect]",
  "data-[topmost=right]:data-[lift-phase=under]:[&>[data-slot=avatar][data-lifted]+[data-slot=avatar]:not(:last-child)]:[mask-size:100%_100%,100%_100%]",
  "data-[topmost=right]:data-[lift-phase=exit]:[&>[data-slot=avatar][data-lifted]+[data-slot=avatar]:not(:last-child)]:[mask-size:100%_100%,100%_100%]",
  "data-[topmost=right]:data-[lift-phase=under]:[&>[data-slot=avatar][data-lifted]+[data-slot=avatar]:not(:last-child)]:[-webkit-mask-size:100%_100%,100%_100%]",
  "data-[topmost=right]:data-[lift-phase=exit]:[&>[data-slot=avatar][data-lifted]+[data-slot=avatar]:not(:last-child)]:[-webkit-mask-size:100%_100%,100%_100%]",
  "data-[topmost=left]:[&>[data-slot=avatar]:is(:hover,[data-lifted])+[data-slot=avatar]]:[mask-image:radial-gradient(circle_at_calc(var(--_avatar-overlap)_-_var(--_avatar-size)_/_2)_calc(50%_+_var(--avatar-stack-lift)),transparent_calc(var(--_avatar-cut-r)_-_0.35px),black_calc(var(--_avatar-cut-r)_+_0.35px))]",
  "data-[topmost=left]:[&>[data-slot=avatar]:is(:hover,[data-lifted])+[data-slot=avatar]]:[-webkit-mask-image:radial-gradient(circle_at_calc(var(--_avatar-overlap)_-_var(--_avatar-size)_/_2)_calc(50%_+_var(--avatar-stack-lift)),transparent_calc(var(--_avatar-cut-r)_-_0.35px),black_calc(var(--_avatar-cut-r)_+_0.35px))]",
  "data-[topmost=left]:data-[lift-phase=under]:[&>[data-slot=avatar]:first-child:has(+[data-slot=avatar][data-lifted])]:[mask-image:radial-gradient(circle_at_calc(var(--_avatar-size)_*_1.5_-_var(--_avatar-overlap)_+_var(--avatar-stack-shift))_calc(50%_+_var(--avatar-stack-lift)),transparent_calc(var(--_avatar-cut-r)_-_0.35px),black_calc(var(--_avatar-cut-r)_+_0.35px))]",
  "data-[topmost=left]:data-[lift-phase=exit]:[&>[data-slot=avatar]:first-child:has(+[data-slot=avatar][data-lifted])]:[mask-image:radial-gradient(circle_at_calc(var(--_avatar-size)_*_1.5_-_var(--_avatar-overlap)_+_var(--avatar-stack-shift))_calc(50%_+_var(--avatar-stack-lift)),transparent_calc(var(--_avatar-cut-r)_-_0.35px),black_calc(var(--_avatar-cut-r)_+_0.35px))]",
  "data-[topmost=left]:data-[lift-phase=under]:[&>[data-slot=avatar]:first-child:has(+[data-slot=avatar][data-lifted])]:[-webkit-mask-image:radial-gradient(circle_at_calc(var(--_avatar-size)_*_1.5_-_var(--_avatar-overlap)_+_var(--avatar-stack-shift))_calc(50%_+_var(--avatar-stack-lift)),transparent_calc(var(--_avatar-cut-r)_-_0.35px),black_calc(var(--_avatar-cut-r)_+_0.35px))]",
  "data-[topmost=left]:data-[lift-phase=exit]:[&>[data-slot=avatar]:first-child:has(+[data-slot=avatar][data-lifted])]:[-webkit-mask-image:radial-gradient(circle_at_calc(var(--_avatar-size)_*_1.5_-_var(--_avatar-overlap)_+_var(--avatar-stack-shift))_calc(50%_+_var(--avatar-stack-lift)),transparent_calc(var(--_avatar-cut-r)_-_0.35px),black_calc(var(--_avatar-cut-r)_+_0.35px))]",
  "data-[topmost=left]:data-[lift-phase=under]:[&>[data-slot=avatar]:not(:first-child):has(+[data-slot=avatar][data-lifted])]:[mask-image:radial-gradient(circle_at_calc(var(--_avatar-overlap)_-_var(--_avatar-size)_/_2)_50%,transparent_calc(var(--_avatar-cut-r)_-_0.35px),black_calc(var(--_avatar-cut-r)_+_0.35px)),radial-gradient(circle_at_calc(var(--_avatar-size)_*_1.5_-_var(--_avatar-overlap)_+_var(--avatar-stack-shift))_calc(50%_+_var(--avatar-stack-lift)),transparent_calc(var(--_avatar-cut-r)_-_0.35px),black_calc(var(--_avatar-cut-r)_+_0.35px))]",
  "data-[topmost=left]:data-[lift-phase=exit]:[&>[data-slot=avatar]:not(:first-child):has(+[data-slot=avatar][data-lifted])]:[mask-image:radial-gradient(circle_at_calc(var(--_avatar-overlap)_-_var(--_avatar-size)_/_2)_50%,transparent_calc(var(--_avatar-cut-r)_-_0.35px),black_calc(var(--_avatar-cut-r)_+_0.35px)),radial-gradient(circle_at_calc(var(--_avatar-size)_*_1.5_-_var(--_avatar-overlap)_+_var(--avatar-stack-shift))_calc(50%_+_var(--avatar-stack-lift)),transparent_calc(var(--_avatar-cut-r)_-_0.35px),black_calc(var(--_avatar-cut-r)_+_0.35px))]",
  "data-[topmost=left]:data-[lift-phase=under]:[&>[data-slot=avatar]:not(:first-child):has(+[data-slot=avatar][data-lifted])]:[-webkit-mask-image:radial-gradient(circle_at_calc(var(--_avatar-overlap)_-_var(--_avatar-size)_/_2)_50%,transparent_calc(var(--_avatar-cut-r)_-_0.35px),black_calc(var(--_avatar-cut-r)_+_0.35px)),radial-gradient(circle_at_calc(var(--_avatar-size)_*_1.5_-_var(--_avatar-overlap)_+_var(--avatar-stack-shift))_calc(50%_+_var(--avatar-stack-lift)),transparent_calc(var(--_avatar-cut-r)_-_0.35px),black_calc(var(--_avatar-cut-r)_+_0.35px))]",
  "data-[topmost=left]:data-[lift-phase=exit]:[&>[data-slot=avatar]:not(:first-child):has(+[data-slot=avatar][data-lifted])]:[-webkit-mask-image:radial-gradient(circle_at_calc(var(--_avatar-overlap)_-_var(--_avatar-size)_/_2)_50%,transparent_calc(var(--_avatar-cut-r)_-_0.35px),black_calc(var(--_avatar-cut-r)_+_0.35px)),radial-gradient(circle_at_calc(var(--_avatar-size)_*_1.5_-_var(--_avatar-overlap)_+_var(--avatar-stack-shift))_calc(50%_+_var(--avatar-stack-lift)),transparent_calc(var(--_avatar-cut-r)_-_0.35px),black_calc(var(--_avatar-cut-r)_+_0.35px))]",
  "data-[topmost=left]:data-[lift-phase=under]:[&>[data-slot=avatar]:not(:first-child):has(+[data-slot=avatar][data-lifted])]:[mask-composite:intersect]",
  "data-[topmost=left]:data-[lift-phase=exit]:[&>[data-slot=avatar]:not(:first-child):has(+[data-slot=avatar][data-lifted])]:[mask-composite:intersect]",
  "data-[topmost=left]:data-[lift-phase=under]:[&>[data-slot=avatar]:not(:first-child):has(+[data-slot=avatar][data-lifted])]:[mask-size:100%_100%,100%_100%]",
  "data-[topmost=left]:data-[lift-phase=exit]:[&>[data-slot=avatar]:not(:first-child):has(+[data-slot=avatar][data-lifted])]:[mask-size:100%_100%,100%_100%]",
  "data-[topmost=left]:data-[lift-phase=under]:[&>[data-slot=avatar]:not(:first-child):has(+[data-slot=avatar][data-lifted])]:[-webkit-mask-size:100%_100%,100%_100%]",
  "data-[topmost=left]:data-[lift-phase=exit]:[&>[data-slot=avatar]:not(:first-child):has(+[data-slot=avatar][data-lifted])]:[-webkit-mask-size:100%_100%,100%_100%]"
)

type AvatarLiftPhase = "shift" | "under" | "exit" | "settle"

function liftDurationMs(root: HTMLElement) {
  const raw = getComputedStyle(root).getPropertyValue("--duration-standard").trim()
  const value = Number.parseFloat(raw)
  if (!Number.isFinite(value)) return 240
  return raw.endsWith("s") && !raw.endsWith("ms") ? value * 1000 : value
}

function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches
}

const HOVER_EXPAND_CLASSES = cn(
  "[&>[data-slot=avatar]]:motion-safe:transition-[margin,transform] [&>[data-slot=avatar]]:motion-safe:duration-(--duration-standard) [&>[data-slot=avatar]]:motion-safe:ease-(--ease-standard)",
  "[&>[data-slot=avatar]_[data-slot=avatar-fallback-content]]:motion-safe:transition-transform [&>[data-slot=avatar]_[data-slot=avatar-fallback-content]]:motion-safe:duration-(--duration-standard) [&>[data-slot=avatar]_[data-slot=avatar-fallback-content]]:motion-safe:ease-(--ease-standard)",
  "motion-safe:hover:[&>[data-slot=avatar]:not(:first-child)]:ml-[var(--_avatar-gap)]",
  "motion-safe:hover:[&>[data-slot=avatar]:not(:last-child)]:[mask-image:none]",
  "motion-safe:hover:[&>[data-slot=avatar]:not(:first-child)]:[mask-image:none]",
  "motion-safe:hover:[&>[data-slot=avatar]:not(:last-child)_[data-slot=avatar-fallback-content]]:translate-x-0",
  "motion-safe:hover:[&>[data-slot=avatar]:not(:first-child)_[data-slot=avatar-fallback-content]]:translate-x-0"
)

export interface AvatarStackProps extends React.ComponentProps<"div"> {
  topmost?: AvatarStackTopmost
  size?: AvatarSize
  max?: number
  label?: string
  formatOverflowLabel?: (count: number) => string
  hover?: AvatarStackHover
}

export function AvatarStack({
  topmost = "right",
  size,
  max,
  label = "Avatars",
  formatOverflowLabel,
  hover = "none",
  children,
  className,
  "aria-label": ariaLabel,
  "aria-labelledby": ariaLabelledBy,
  onPointerEnter,
  onPointerOver,
  onPointerLeave,
  ...props
}: AvatarStackProps) {
  const items = React.Children.toArray(children)
  const shouldTruncate = typeof max === "number" && max >= 0 && items.length > max
  const visibleItems = shouldTruncate ? items.slice(0, max) : items
  const overflowCount = shouldTruncate ? items.length - max : 0
  const rootRef = React.useRef<HTMLDivElement>(null)
  const [liftIndex, setLiftIndex] = React.useState<number | null>(null)
  const [liftPhase, setLiftPhase] = React.useState<AvatarLiftPhase | null>(null)
  const [pointerInside, setPointerInside] = React.useState(false)
  const liftIndexRef = React.useRef<number | null>(null)
  const liftPhaseRef = React.useRef<AvatarLiftPhase | null>(null)
  const clearLiftTimer = React.useRef<number>(0)
  React.useLayoutEffect(() => {
    liftIndexRef.current = liftIndex
    liftPhaseRef.current = liftPhase
  }, [liftIndex, liftPhase])

  const [previousHover, setPreviousHover] = React.useState(hover)
  if (previousHover !== hover) {
    setPreviousHover(hover)
    setLiftIndex(null)
    setLiftPhase(null)
    setPointerInside(false)
  }

  React.useEffect(() => {
    return () => window.clearTimeout(clearLiftTimer.current)
  }, [hover])

  React.useLayoutEffect(() => {
    const root = rootRef.current
    if (!root) return
    if (hover === "lift" && liftPhase) root.setAttribute("data-lift-phase", liftPhase)
    else root.removeAttribute("data-lift-phase")
    if (hover === "lift" && pointerInside && liftIndex !== null) {
      root.setAttribute("data-lift-held", "")
    } else {
      root.removeAttribute("data-lift-held")
    }
    const avatars = root.querySelectorAll(":scope > [data-slot='avatar']")
    avatars.forEach((avatar, index) => {
      if (hover === "lift" && liftIndex === index) {
        avatar.setAttribute("data-lifted", "")
      } else {
        avatar.removeAttribute("data-lifted")
      }
    })
  }, [hover, liftIndex, liftPhase, overflowCount, pointerInside, visibleItems.length])


  function avatarIndex(target: EventTarget | null) {
    const root = rootRef.current
    if (!root || !(target instanceof Element)) return null
    const avatar = target.closest("[data-slot='avatar']")
    if (!avatar || avatar.parentElement !== root) return null
    return [...root.children].indexOf(avatar)
  }

  function hoveredAvatarIndex() {
    const root = rootRef.current
    if (!root) return null
    return avatarIndex(root.querySelector(":scope > [data-slot='avatar']:hover"))
  }

  function coveringNeighbors(index: number) {
    const root = rootRef.current
    if (!root) return 0
    const count = root.querySelectorAll(":scope > [data-slot='avatar']").length
    return topmost === "left" ? index : count - 1 - index
  }

  function clearLift() {
    setLiftIndex(null)
    setLiftPhase(null)
  }

  function beginLift(index: number) {
    const root = rootRef.current
    window.clearTimeout(clearLiftTimer.current)
    setLiftIndex(index)
    if (!root || prefersReducedMotion() || coveringNeighbors(index) === 0) {
      setLiftPhase("under")
      return
    }
    setLiftPhase("shift")
    clearLiftTimer.current = window.setTimeout(() => {
      if (liftIndexRef.current === index) setLiftPhase("under")
    }, liftDurationMs(root))
  }

  function endLift() {
    const root = rootRef.current
    const index = liftIndexRef.current
    window.clearTimeout(clearLiftTimer.current)
    if (!root || prefersReducedMotion() || index === null) {
      clearLift()
      return
    }
    if (coveringNeighbors(index) === 0) {
      clearLiftTimer.current = window.setTimeout(() => {
        const hovered = hoveredAvatarIndex()
        if (hovered !== null) {
          beginLift(hovered)
          return
        }
        clearLift()
      }, liftDurationMs(root))
      return
    }
    setLiftPhase("exit")
    clearLiftTimer.current = window.setTimeout(() => {
      const hovered = hoveredAvatarIndex()
      if (hovered !== null) {
        beginLift(hovered)
        return
      }
      setLiftPhase("settle")
      clearLiftTimer.current = window.setTimeout(() => {
        const nextHovered = hoveredAvatarIndex()
        if (nextHovered !== null) {
          beginLift(nextHovered)
          return
        }
        clearLift()
      }, liftDurationMs(root))
    }, liftDurationMs(root))
  }

  return (
    <div
      ref={rootRef}
      aria-label={ariaLabelledBy ? undefined : (ariaLabel ?? label)}
      aria-labelledby={ariaLabelledBy}
      className={cn(
        "isolate inline-flex items-center",
        "[--_avatar-size:var(--avatar-size,2rem)]",
        "[--_avatar-overlap:var(--avatar-overlap,calc(var(--_avatar-size)_*_0.3))]",
        "[--_avatar-gap:var(--avatar-gap,calc(var(--_avatar-size)_/_16))]",
        "[--_avatar-nudge:var(--avatar-nudge,calc((var(--_avatar-overlap)_+_var(--_avatar-gap))_*_0.3))]",
        "[--_avatar-cut-r:calc(var(--_avatar-size)_/_2_+_var(--_avatar-gap))]",
        "[&>[data-slot=avatar]:not(:first-child)]:ml-[calc(var(--_avatar-overlap)_*_-1)]",
        topmost === "left" ? LEFT_TOPMOST_CLASSES : RIGHT_TOPMOST_CLASSES,
        hover === "lift" && HOVER_LIFT_CLASSES,
        hover === "expand" && HOVER_EXPAND_CLASSES,
        size && AVATAR_SIZE_CLASSES[size],
        className
      )}
      data-hover={hover}
      data-slot="avatar-stack"
      data-topmost={topmost}
      role="group"
      {...props}
      onPointerEnter={(event) => {
        onPointerEnter?.(event)
        if (hover === "lift") setPointerInside(true)
      }}
      onPointerOver={(event) => {
        onPointerOver?.(event)
        if (hover !== "lift") return
        const index = avatarIndex(event.target)
        if (index === null) return
        if (
          index === liftIndexRef.current &&
          (liftPhaseRef.current === "shift" || liftPhaseRef.current === "under")
        ) {
          return
        }
        beginLift(index)
      }}
      onPointerLeave={(event) => {
        onPointerLeave?.(event)
        if (hover !== "lift") return
        setPointerInside(false)
        endLift()
      }}
    >
      {visibleItems}
      {overflowCount > 0 ? (
        <AvatarStackCount
          count={overflowCount}
          formatLabel={formatOverflowLabel}
        />
      ) : null}
    </div>
  )
}
