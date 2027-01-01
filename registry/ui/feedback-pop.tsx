// @mercury 0.3.0
"use client"

import * as React from "react"
import { createPortal } from "react-dom"
import {
  motion,
  useAnimationControls,
  useReducedMotion,
} from "motion/react"

import { cn } from "@/lib/utils"

export const feedbackPopVariants = ["rise", "bounce"] as const

export type FeedbackPopVariant = (typeof feedbackPopVariants)[number]

const ROOT_SELECTOR = '[data-slot="feedback-pop-root"]'

type PointerEventLike = {
  clientX: number
  clientY: number
  target?: EventTarget | null
}

export type FeedbackPopOptions = {
  /** Motion style. Defaults to `"rise"`. */
  variant?: FeedbackPopVariant
  /** Full lifetime in milliseconds, including exit. Defaults to `2000`. */
  duration?: number
  /** Viewport X. Prefer with `y`, or pass a pointer `event` / `anchor`. */
  x?: number
  /** Viewport Y. Prefer with `x`, or pass a pointer `event` / `anchor`. */
  y?: number
  /** Pointer event — uses `clientX` / `clientY`. */
  event?: PointerEventLike
  /** Anchor element — top-center of its bounding box. */
  anchor?: Element | null
  /**
   * Root to pin the pop inside. Defaults to the nearest
   * `FeedbackPopProvider` above the event target or anchor.
   */
  root?: Element | null
  /** Extra classes on the pop label. */
  className?: string
  /** Pixels above the resolved point. Defaults to `12`. */
  offsetY?: number
  /**
   * Scatter follow-up pops near the same spot. The first pop in a cluster
   * stays centered; later ones jitter. Defaults to `true`.
   */
  scatter?: boolean
}

type FeedbackPopEntry = {
  id: string
  content: React.ReactNode
  variant: FeedbackPopVariant
  duration: number
  /** Final draw position (may include scatter), in root or viewport space. */
  x: number
  y: number
  /** Pre-scatter origin — used to detect clusters. */
  originX: number
  originY: number
  /** Provider root, or `null` for viewport-fixed body pops. */
  root: HTMLElement | null
  /** Signed tilt in degrees — randomized per pop. */
  tilt: number
  className?: string
}

type PointerLike = {
  clientX: number
  clientY: number
  target?: EventTarget | null
}

const DEFAULT_DURATION = 2000
const DEFAULT_OFFSET_Y = 12
/** Pops whose origins fall inside this radius count as one cluster. */
const CLUSTER_RADIUS = 48
/** Max distance (px) from the origin for scattered follow-ups. */
const SCATTER_RADIUS = 22
/** Keep follow-ups off the exact center so they do not cover the first pop. */
const SCATTER_MIN_RADIUS = 8

let nextId = 0
let pops: FeedbackPopEntry[] = []
const listeners = new Set<() => void>()

const FeedbackPopRootContext = React.createContext<HTMLElement | null>(null)

function emit() {
  for (const listener of listeners) listener()
}

function subscribe(listener: () => void) {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}

function getSnapshot() {
  return pops
}

function getServerSnapshot(): FeedbackPopEntry[] {
  return emptyPops
}

const emptyPops: FeedbackPopEntry[] = []

function isPointerLike(value: unknown): value is PointerLike {
  if (typeof value !== "object" || value === null) return false
  if (!("clientX" in value) || !("clientY" in value)) return false
  if (typeof value.clientX !== "number" || typeof value.clientY !== "number") {
    return false
  }
  // Options bags use nested `event` / `x` / `anchor`, not top-level client coords.
  return !(
    "anchor" in value ||
    "event" in value ||
    "x" in value ||
    "y" in value ||
    "variant" in value ||
    "duration" in value ||
    "offsetY" in value ||
    "className" in value ||
    "scatter" in value ||
    "root" in value
  )
}

function randomBetween(min: number, max: number) {
  return min + Math.random() * (max - min)
}

/** Random signed tilt; magnitude stays inside `[minAbs, maxAbs]`. */
function randomTilt(minAbs: number, maxAbs: number) {
  const magnitude = randomBetween(minAbs, maxAbs)
  return Math.random() < 0.5 ? -magnitude : magnitude
}

function pickTilt(variant: FeedbackPopVariant) {
  // Bounce reads clearer with a bit more lean than rise.
  return variant === "bounce" ? randomTilt(5, 11) : randomTilt(4, 9)
}

function countNearby(
  origin: { x: number; y: number },
  root: HTMLElement | null
) {
  const r2 = CLUSTER_RADIUS * CLUSTER_RADIUS
  let count = 0
  for (const pop of pops) {
    if (pop.root !== root) continue
    const dx = pop.originX - origin.x
    const dy = pop.originY - origin.y
    if (dx * dx + dy * dy <= r2) count += 1
  }
  return count
}

/**
 * First pop in a cluster stays on the origin. Later ones pick a random point
 * inside a small ring around the cursor — never farther than `SCATTER_RADIUS`.
 */
function placeInCluster(
  origin: { x: number; y: number },
  scatter: boolean,
  root: HTMLElement | null
): { x: number; y: number } {
  const nearby = countNearby(origin, root)
  if (!scatter || nearby === 0) return origin

  const angle = Math.random() * Math.PI * 2
  // Uniform in the annulus so corners of a box cannot overshoot the cap.
  const radius = Math.sqrt(
    randomBetween(
      SCATTER_MIN_RADIUS * SCATTER_MIN_RADIUS,
      SCATTER_RADIUS * SCATTER_RADIUS
    )
  )

  return {
    x: origin.x + Math.cos(angle) * radius,
    y: origin.y + Math.sin(angle) * radius,
  }
}

function normalizeOptions(
  source: PointerLike | FeedbackPopOptions
): FeedbackPopOptions {
  if (isPointerLike(source)) return { event: source }
  return source
}

function resolveClientPoint(
  options: FeedbackPopOptions
): { x: number; y: number } | null {
  const offsetY = options.offsetY ?? DEFAULT_OFFSET_Y

  if (typeof options.x === "number" && typeof options.y === "number") {
    return { x: options.x, y: options.y - offsetY }
  }

  if (options.event) {
    return {
      x: options.event.clientX,
      y: options.event.clientY - offsetY,
    }
  }

  if (options.anchor) {
    const rect = options.anchor.getBoundingClientRect()
    return {
      x: rect.left + rect.width / 2,
      y: rect.top - offsetY,
    }
  }

  return null
}

function toRootPoint(
  client: { x: number; y: number },
  root: HTMLElement
): { x: number; y: number } {
  const rect = root.getBoundingClientRect()
  return {
    x: client.x - rect.left,
    y: client.y - rect.top,
  }
}

function resolveRoot(options: FeedbackPopOptions): HTMLElement | null {
  if (options.root instanceof HTMLElement) {
    if (options.root.matches(ROOT_SELECTOR)) return options.root
    const nested = options.root.closest(ROOT_SELECTOR)
    return nested instanceof HTMLElement ? nested : options.root
  }

  const from =
    (options.anchor instanceof Element ? options.anchor : null) ??
    (options.event?.target instanceof Element ? options.event.target : null)

  if (!from) return null
  const closest = from.closest(ROOT_SELECTOR)
  return closest instanceof HTMLElement ? closest : null
}

function removePop(id: string) {
  const next = pops.filter((pop) => pop.id !== id)
  if (next.length === pops.length) return
  pops = next
  emit()
}

const popLabelClassName =
  "inline-flex items-center justify-center text-sm font-medium text-foreground"

function sleep(ms: number) {
  return new Promise<void>((resolve) => {
    window.setTimeout(resolve, ms)
  })
}

/**
 * Imperative click-anchored pops. Works once a `FeedbackPopHost` is mounted
 * inside a `FeedbackPopProvider`:
 *
 *     feedbackPop("+1", event)
 *     feedbackPop(<HeartIcon className="size-4" />, { x, y, variant: "bounce" })
 *     feedbackPop("Copied", { anchor: buttonEl })
 *
 * Pops pin to the nearest provider root (local coordinates) so they scroll
 * with that container instead of the viewport.
 */
function feedbackPop(
  content: React.ReactNode,
  source: PointerLike | FeedbackPopOptions
) {
  const options = normalizeOptions(source)
  const clientPoint = resolveClientPoint(options)

  if (!clientPoint) {
    if (process.env.NODE_ENV !== "production") {
      console.warn(
        "feedbackPop: pass a pointer event, `{ x, y }`, or `{ anchor }`."
      )
    }
    return ""
  }

  const root = resolveRoot(options)
  const point = root ? toRootPoint(clientPoint, root) : clientPoint
  const scatter = options.scatter ?? true
  const placed = placeInCluster(point, scatter, root)
  const variant = options.variant ?? "rise"

  const id = String(++nextId)
  const entry: FeedbackPopEntry = {
    id,
    content,
    variant,
    duration: options.duration ?? DEFAULT_DURATION,
    x: placed.x,
    y: placed.y,
    originX: point.x,
    originY: point.y,
    root,
    tilt: pickTilt(variant),
    className: options.className,
  }

  pops = [...pops, entry]
  emit()

  window.setTimeout(() => removePop(id), entry.duration)
  return id
}

type FeedbackPopProviderProps = {
  children: React.ReactNode
  className?: string
  /**
   * Clip pops to this root so they cannot paint outside or drift over the
   * page. Defaults to `true`. Pass `false` for a full-app shell.
   */
  clip?: boolean
}

/**
 * Positioning root for pops. Host mounts inside; clicks resolve to this box
 * so pops stay locked to the container as the page scrolls.
 */
function FeedbackPopProvider({
  children,
  className,
  clip = true,
}: FeedbackPopProviderProps) {
  const [root, setRoot] = React.useState<HTMLElement | null>(null)

  return (
    <FeedbackPopRootContext.Provider value={root}>
      <div
        className={cn("relative", clip && "overflow-hidden", className)}
        data-slot="feedback-pop-root"
        ref={setRoot}
      >
        {children}
      </div>
    </FeedbackPopRootContext.Provider>
  )
}

function RisePop({ entry }: { entry: FeedbackPopEntry }) {
  const reducedMotion = useReducedMotion()
  const seconds = entry.duration / 1000
  const tilt = entry.tilt

  if (reducedMotion) {
    return (
      <motion.span
        animate={{
          opacity: [0, 1, 1, 0],
          y: [0, -8, -16, -24],
        }}
        className={cn(popLabelClassName, entry.className)}
        initial={{ opacity: 0, y: 0 }}
        transition={{
          duration: Math.min(seconds, 0.7),
          ease: "easeOut",
          times: [0, 0.12, 0.65, 1],
        }}
      >
        {entry.content}
      </motion.span>
    )
  }

  return (
    <motion.span
      animate={{
        opacity: [0, 1, 1, 0],
        scale: [0.35, 1.14, 1],
        rotate: [0, tilt, -tilt * 0.55, tilt * 0.35, -tilt * 0.2, tilt * 0.1, 0],
        x: [0, 6, -5, 4, -3, 1, 0],
        y: [0, -14, -30, -46, -58, -68, -76],
      }}
      className={cn(popLabelClassName, entry.className)}
      initial={{ opacity: 0, scale: 0.35, x: 0, y: 0, rotate: 0 }}
      transition={{
        duration: seconds,
        opacity: {
          duration: seconds,
          times: [0, 0.06, 0.62, 1],
          ease: "easeOut",
        },
        scale: {
          duration: Math.min(0.38, seconds * 0.2),
          times: [0, 0.55, 1],
          ease: [0.16, 1, 0.3, 1],
        },
        rotate: {
          duration: seconds,
          times: [0, 0.14, 0.3, 0.46, 0.62, 0.8, 1],
          ease: "easeInOut",
        },
        x: {
          duration: seconds,
          times: [0, 0.14, 0.3, 0.46, 0.62, 0.8, 1],
          ease: "easeInOut",
        },
        y: {
          duration: seconds,
          times: [0, 0.14, 0.3, 0.46, 0.62, 0.8, 1],
          ease: "easeOut",
        },
      }}
    >
      {entry.content}
    </motion.span>
  )
}

/** Bouncy scale in (with a slight tilt), hold, then reverse scale out. */
function BouncePop({ entry }: { entry: FeedbackPopEntry }) {
  const reducedMotion = useReducedMotion()
  const controls = useAnimationControls()
  const tilt = entry.tilt
  const enterFrom = -tilt * 0.85
  const exitNudge = tilt * 1.25
  const exitTo = -tilt * 0.9

  React.useEffect(() => {
    let cancelled = false

    const run = async () => {
      if (reducedMotion) {
        await controls.start({
          opacity: 1,
          scale: 1,
          transition: { duration: 0.16, ease: "easeOut" },
        })
        if (cancelled) return
        await sleep(Math.max(0, entry.duration - 360))
        if (cancelled) return
        await controls.start({
          opacity: 0,
          scale: 0.92,
          transition: { duration: 0.2, ease: "easeIn" },
        })
        return
      }

      await controls.start({
        opacity: 1,
        scale: 1,
        rotate: tilt,
        transition: {
          type: "spring",
          visualDuration: 0.32,
          bounce: 0.55,
        },
      })
      if (cancelled) return

      // Enter ~320ms, exit ~380ms; remainder is the hold.
      await sleep(Math.max(0, entry.duration - 700))
      if (cancelled) return

      // Nudge up, then snap shut — bounce without springing through 0.
      await controls.start({
        opacity: [1, 1, 0],
        scale: [1, 1.16, 0],
        rotate: [tilt, exitNudge, exitTo],
        transition: {
          duration: 0.38,
          times: [0, 0.28, 1],
          ease: ["easeOut", [0.34, 1.56, 0.64, 1]],
        },
      })
    }

    void run()
    return () => {
      cancelled = true
      controls.stop()
    }
  }, [controls, entry.duration, exitNudge, exitTo, reducedMotion, tilt])

  return (
    <motion.span
      animate={controls}
      className={cn(popLabelClassName, entry.className)}
      initial={
        reducedMotion
          ? { opacity: 0, scale: 0.92 }
          : { opacity: 0, scale: 0, rotate: enterFrom }
      }
    >
      {entry.content}
    </motion.span>
  )
}

function FeedbackPopItem({ entry }: { entry: FeedbackPopEntry }) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none z-[1000] -translate-x-1/2 -translate-y-full",
        entry.root ? "absolute" : "fixed"
      )}
      style={{ left: entry.x, top: entry.y }}
    >
      {entry.variant === "bounce" ? (
        <BouncePop entry={entry} />
      ) : (
        <RisePop entry={entry} />
      )}
    </div>
  )
}

const neverChanges = () => () => {}

/** Renders active pops for the nearest provider root (or the viewport). */
function FeedbackPopHost() {
  const root = React.useContext(FeedbackPopRootContext)
  const items = React.useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot
  )
  const mounted = React.useSyncExternalStore(
    neverChanges,
    () => true,
    () => false
  )

  if (!mounted) return null

  const scoped = items.filter((entry) => entry.root === root)
  const target = root ?? document.body

  return createPortal(
    <>
      {scoped.map((entry) => (
        <FeedbackPopItem entry={entry} key={entry.id} />
      ))}
    </>,
    target
  )
}

export {
  feedbackPop,
  FeedbackPopHost,
  FeedbackPopProvider,
}
