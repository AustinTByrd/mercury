// @mercury 0.3.0
"use client"

import * as React from "react"

import { prefersReducedMotion } from "@/lib/motion"
import { cn } from "@/lib/utils"

type CanvasPoint = { x: number; y: number }
type CanvasRect = CanvasPoint & { width: number; height: number }

/** `x` and `y` are how far the canvas origin sits from the center of the view, in pixels. */
type CanvasView = CanvasPoint & { zoom: number }

type CanvasState = CanvasView & {
  /** The size of the view on screen. */
  width: number
  height: number
}

/** Space to keep clear at the edges of the view, in pixels. */
type CanvasMargin = number | { top?: number; right?: number; bottom?: number; left?: number }

type CanvasMove = {
  /** Glide there. Reduced motion always jumps. */
  smooth?: boolean
}

type CanvasApi = {
  getState: () => CanvasState
  subscribe: (listener: () => void) => () => void
  /** Moves the view by screen pixels. */
  panBy: (dx: number, dy: number, options?: CanvasMove) => void
  minZoom: number
  maxZoom: number
  /** Zooms around a point measured from the center of the view. */
  zoomBy: (factor: number, around?: CanvasPoint, options?: CanvasMove) => void
  /** Puts a point on the canvas in the center of the view. */
  centerOn: (point: CanvasPoint, options?: CanvasMove & { zoom?: number }) => void
  /** Moves only as far as it takes to show all of a rectangle. */
  reveal: (rect: CanvasRect, options?: CanvasMove & { margin?: CanvasMargin }) => void
  /** Centers a rectangle and zooms until all of it shows, between two limits. */
  fit: (
    rect: CanvasRect,
    options?: CanvasMove & { margin?: CanvasMargin; minZoom?: number; maxZoom?: number }
  ) => void
  /** Keeps going after a drag, and slows to a stop. Velocity is pixels per millisecond. */
  glide: (vx: number, vy: number) => void
  stop: () => void
}

type CanvasStore = CanvasApi & {
  resize: (width: number, height: number) => void
}

/** The server has no view to measure, so it draws for a laptop. */
const SERVER_SIZE = { width: 1280, height: 800 }
/** Pixels a press can wander and still be a click. */
const DRAG_THRESHOLD = 4
const KEY_STEP = 96
/** How much one press zooms. */
const CANVAS_ZOOM_STEP = 1.25
/** Milliseconds for a glide to cover about two thirds of what is left. */
const FOLLOW = 60
const FRICTION = 325

const clamp = (value: number, min: number, max: number) =>
  Math.min(max, Math.max(min, value))

const sides = (margin: CanvasMargin = 24) =>
  typeof margin === "number"
    ? { top: margin, right: margin, bottom: margin, left: margin }
    : { top: 24, right: 24, bottom: 24, left: 24, ...margin }

function createCanvasStore(minZoom: number, maxZoom: number, view: CanvasView): CanvasStore {
  let state: CanvasState = { ...view, ...SERVER_SIZE }
  let target: CanvasView | null = null
  let frame = 0
  const listeners = new Set<() => void>()

  const set = (next: Partial<CanvasState>) => {
    state = { ...state, ...next }
    for (const listener of listeners) listener()
  }

  const stop = () => {
    cancelAnimationFrame(frame)
    target = null
  }

  /** Runs `step` with the milliseconds since the last frame, until it returns false. */
  const animate = (step: (elapsed: number) => boolean) => {
    cancelAnimationFrame(frame)
    let last = performance.now()
    const tick = (now: number) => {
      const elapsed = Math.min(64, Math.max(0, now - last))
      last = now
      if (step(elapsed)) frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
  }

  const goTo = (next: CanvasView, smooth = false) => {
    if (!smooth || prefersReducedMotion()) {
      stop()
      set(next)
      return
    }
    target = next
    animate((elapsed) => {
      const share = 1 - Math.exp(-elapsed / FOLLOW)
      const x = state.x + (next.x - state.x) * share
      const y = state.y + (next.y - state.y) * share
      const zoom = state.zoom + (next.zoom - state.zoom) * share
      const near =
        Math.abs(next.x - x) < 0.5 &&
        Math.abs(next.y - y) < 0.5 &&
        Math.abs(next.zoom - zoom) < 0.001
      if (near) target = null
      set(near ? next : { x, y, zoom })
      return !near
    })
  }

  /** Repeated presses add up, so they start from where the last one was going. */
  const from = (smooth?: boolean): CanvasView =>
    (smooth && target) || { x: state.x, y: state.y, zoom: state.zoom }

  return {
    minZoom,
    maxZoom,
    getState: () => state,
    subscribe: (listener) => {
      listeners.add(listener)
      return () => listeners.delete(listener)
    },
    resize: (width, height) => {
      if (width !== state.width || height !== state.height) set({ width, height })
    },
    panBy: (dx, dy, options) => {
      const view = from(options?.smooth)
      goTo({ ...view, x: view.x + dx, y: view.y + dy }, options?.smooth)
    },
    zoomBy: (factor, around = { x: 0, y: 0 }, options) => {
      const view = from(options?.smooth)
      const zoom = clamp(view.zoom * factor, minZoom, maxZoom)
      const ratio = zoom / view.zoom
      goTo(
        {
          x: around.x - (around.x - view.x) * ratio,
          y: around.y - (around.y - view.y) * ratio,
          zoom,
        },
        options?.smooth
      )
    },
    centerOn: (point, options) => {
      const zoom = clamp(options?.zoom ?? from(options?.smooth).zoom, minZoom, maxZoom)
      goTo({ x: -point.x * zoom, y: -point.y * zoom, zoom }, options?.smooth)
    },
    reveal: (rect, options) => {
      const view = from(options?.smooth)
      const margin = sides(options?.margin)
      const shift = (start: number, length: number, size: number, before: number, after: number) => {
        const low = start + size / 2 - before
        const high = start + length - (size / 2 - after)
        // Too big to fit, so its start wins.
        if (low < 0 || length > size - before - after) return -low
        return high > 0 ? -high : 0
      }
      const { x, y, zoom } = view
      const dx = shift(rect.x * zoom + x, rect.width * zoom, state.width, margin.left, margin.right)
      const dy = shift(rect.y * zoom + y, rect.height * zoom, state.height, margin.top, margin.bottom)
      if (dx || dy) goTo({ zoom, x: x + dx, y: y + dy }, options?.smooth)
    },
    fit: (rect, options) => {
      const margin = sides(options?.margin)
      const width = Math.max(1, state.width - margin.left - margin.right)
      const height = Math.max(1, state.height - margin.top - margin.bottom)
      const zoom = clamp(
        Math.min(width / Math.max(1, rect.width), height / Math.max(1, rect.height)),
        Math.max(minZoom, options?.minZoom ?? minZoom),
        Math.min(maxZoom, options?.maxZoom ?? 1)
      )
      goTo(
        {
          x: (margin.left - margin.right) / 2 - (rect.x + rect.width / 2) * zoom,
          y: (margin.top - margin.bottom) / 2 - (rect.y + rect.height / 2) * zoom,
          zoom,
        },
        options?.smooth
      )
    },
    glide: (vx, vy) => {
      if (prefersReducedMotion()) return
      target = null
      animate((elapsed) => {
        const decay = Math.exp(-elapsed / FRICTION)
        const travel = FRICTION * (1 - decay)
        set({ x: state.x + vx * travel, y: state.y + vy * travel })
        vx *= decay
        vy *= decay
        return Math.hypot(vx, vy) > 0.02
      })
    },
    stop,
  }
}

const CanvasContext = React.createContext<CanvasStore | null>(null)

function useCanvasStore() {
  const store = React.useContext(CanvasContext)
  if (!store) throw new Error("Canvas parts must be used within Canvas.")
  return store
}

/** Moves the view from inside a `Canvas`. */
function useCanvas(): CanvasApi {
  return useCanvasStore()
}

/**
 * Reads the view, and renders again only when the answer changes. Return a
 * string or number, such as the range of what is showing.
 */
function useCanvasValue<T extends string | number | boolean>(read: (state: CanvasState) => T): T {
  const store = useCanvasStore()
  const snapshot = () => read(store.getState())
  return React.useSyncExternalStore(store.subscribe, snapshot, snapshot)
}

/** What the view shows, in canvas coordinates. */
function canvasBounds({ x, y, zoom, width, height }: CanvasState): CanvasRect {
  return {
    x: (-width / 2 - x) / zoom,
    y: (-height / 2 - y) / zoom,
    width: width / zoom,
    height: height / zoom,
  }
}

/**
 * A surface that moves in every direction. Drag it, scroll it, pinch it, or use
 * the arrow keys. It has no edges, so what goes on it decides where it ends.
 */
function Canvas({
  label,
  minZoom = 0.5,
  maxZoom = 2,
  defaultView,
  scroll = true,
  className,
  children,
  onKeyDown,
  ...props
}: Omit<React.ComponentProps<"div">, "ref"> & {
  /** Names the canvas for screen readers. */
  label: string
  /** Read once, when the canvas mounts. */
  minZoom?: number
  maxZoom?: number
  defaultView?: Partial<CanvasView>
  /** Turn off when the page around the canvas scrolls. Pinching still zooms. */
  scroll?: boolean
}) {
  const ref = React.useRef<HTMLDivElement>(null)
  const [store] = React.useState(() =>
    createCanvasStore(minZoom, maxZoom, { x: 0, y: 0, zoom: 1, ...defaultView })
  )
  const pointers = React.useRef(new Map<number, CanvasPoint>())
  const press = React.useRef({ dragging: false, x: 0, y: 0 })
  const trail = React.useRef<(CanvasPoint & { time: number })[]>([])

  React.useLayoutEffect(() => {
    const el = ref.current
    if (!el) return
    const measure = () => store.resize(el.clientWidth, el.clientHeight)
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(el)
    return () => {
      observer.disconnect()
      store.stop()
    }
  }, [store])

  // React's wheel listener is passive, and the page would scroll or zoom too.
  React.useEffect(() => {
    const el = ref.current
    if (!el) return
    const around = (event: { clientX: number; clientY: number }) => {
      const box = el.getBoundingClientRect()
      return {
        x: event.clientX - box.left - box.width / 2,
        y: event.clientY - box.top - box.height / 2,
      }
    }
    const onWheel = (event: WheelEvent) => {
      if (!scroll && !event.ctrlKey && !event.metaKey) return
      event.preventDefault()
      const unit = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? el.clientHeight : 1
      let dx = event.deltaX * unit
      let dy = event.deltaY * unit
      if (event.ctrlKey || event.metaKey) {
        // A pinch sends small steps and a wheel sends big ones.
        store.zoomBy(Math.exp(-clamp(dy, -24, 24) * 0.01), around(event))
        return
      }
      if (event.shiftKey && dx === 0) [dx, dy] = [dy, 0]
      store.panBy(-dx, -dy)
    }
    // Safari on a Mac sends a trackpad pinch as gesture events.
    let scale = 1
    const onGesture = (event: Event) => {
      event.preventDefault()
      const gesture = event as Event & { scale: number; clientX: number; clientY: number }
      if (event.type === "gesturechange" && pointers.current.size === 0) {
        store.zoomBy(gesture.scale / scale, around(gesture))
      }
      scale = event.type === "gesturestart" ? 1 : gesture.scale
    }
    el.addEventListener("wheel", onWheel, { passive: false })
    el.addEventListener("gesturestart", onGesture)
    el.addEventListener("gesturechange", onGesture)
    return () => {
      el.removeEventListener("wheel", onWheel)
      el.removeEventListener("gesturestart", onGesture)
      el.removeEventListener("gesturechange", onGesture)
    }
  }, [scroll, store])

  /** The middle of every finger, and how far apart they are. */
  const measureTouch = () => {
    const points = [...pointers.current.values()]
    const x = points.reduce((sum, point) => sum + point.x, 0) / points.length
    const y = points.reduce((sum, point) => sum + point.y, 0) / points.length
    const spread =
      points.length > 1 ? Math.hypot(points[0].x - points[1].x, points[0].y - points[1].y) : 0
    return { x, y, spread }
  }

  const startDrag = (el: HTMLElement) => {
    press.current.dragging = true
    el.toggleAttribute("data-dragging", true)
    // What was pressed can scroll out of the canvas and be removed.
    for (const id of pointers.current.keys()) el.setPointerCapture(id)
  }

  const endPointer = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!pointers.current.delete(event.pointerId) || pointers.current.size > 0) return
    event.currentTarget.toggleAttribute("data-dragging", false)
    if (!press.current.dragging || event.type === "pointercancel") return
    const recent = trail.current.filter((point) => event.timeStamp - point.time < 80)
    const first = recent[0]
    const last = recent.at(-1)
    if (!first || !last || last.time - first.time < 8) return
    const time = last.time - first.time
    store.glide((last.x - first.x) / time, (last.y - first.y) / time)
  }

  return (
    <CanvasContext.Provider value={store}>
      <div
        aria-label={label}
        className={cn(
          "relative touch-none overflow-clip cursor-grab select-none outline-none focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-foreground data-dragging:cursor-grabbing data-dragging:**:cursor-grabbing",
          className
        )}
        data-slot="canvas"
        ref={ref}
        role="region"
        tabIndex={0}
        {...props}
        onClickCapture={(event) => {
          // Letting go of a drag is not a click. Keyboard clicks have no detail.
          if (!press.current.dragging || event.detail === 0) return
          if (!event.currentTarget.contains(event.target as Node)) return
          event.preventDefault()
          event.stopPropagation()
        }}
        onDragStart={(event) => event.preventDefault()}
        onKeyDown={(event) => {
          onKeyDown?.(event)
          if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey) return
          // Events from a dialog opened on the canvas arrive here as well.
          if (!event.currentTarget.contains(event.target as Node)) return
          if ((event.target as HTMLElement).closest("input, textarea, select, [contenteditable]")) return
          const step = event.shiftKey ? KEY_STEP * 3 : KEY_STEP
          const smooth = { smooth: true }
          if (event.key === "ArrowLeft") store.panBy(step, 0, smooth)
          else if (event.key === "ArrowRight") store.panBy(-step, 0, smooth)
          else if (event.key === "ArrowUp") store.panBy(0, step, smooth)
          else if (event.key === "ArrowDown") store.panBy(0, -step, smooth)
          else if (event.key === "+" || event.key === "=") store.zoomBy(CANVAS_ZOOM_STEP, undefined, smooth)
          else if (event.key === "-") store.zoomBy(1 / CANVAS_ZOOM_STEP, undefined, smooth)
          else if (event.key === "0") store.zoomBy(1 / store.getState().zoom, undefined, smooth)
          else return
          event.preventDefault()
        }}
        onPointerCancel={endPointer}
        onPointerDown={(event) => {
          if (event.button !== 0 || !event.currentTarget.contains(event.target as Node)) return
          store.stop()
          pointers.current.set(event.pointerId, { x: event.clientX, y: event.clientY })
          if (pointers.current.size === 1) {
            press.current = { dragging: false, x: event.clientX, y: event.clientY }
          } else {
            startDrag(event.currentTarget)
          }
          trail.current = []
        }}
        onPointerMove={(event) => {
          if (!pointers.current.has(event.pointerId)) return
          const before = measureTouch()
          if (!press.current.dragging) {
            const moved = Math.hypot(event.clientX - press.current.x, event.clientY - press.current.y)
            if (moved < DRAG_THRESHOLD) return
            startDrag(event.currentTarget)
          }
          pointers.current.set(event.pointerId, { x: event.clientX, y: event.clientY })
          const after = measureTouch()
          store.panBy(after.x - before.x, after.y - before.y)
          if (before.spread > 0 && after.spread > 0) {
            const box = event.currentTarget.getBoundingClientRect()
            store.zoomBy(after.spread / before.spread, {
              x: after.x - box.left - box.width / 2,
              y: after.y - box.top - box.height / 2,
            })
          }
          // A pinch ends still. Only one finger throws the canvas.
          if (pointers.current.size === 1) {
            trail.current.push({ x: after.x, y: after.y, time: event.timeStamp })
            if (trail.current.length > 12) trail.current.shift()
          }
        }}
        onPointerUp={endPointer}
      >
        {children}
      </div>
    </CanvasContext.Provider>
  )
}

const transformOf = ({ x, y, zoom }: CanvasView) =>
  `translate3d(${x}px, ${y}px, 0) scale(${zoom})`

/**
 * Holds what is on the canvas. Position children with `absolute` and a
 * translate. The origin starts in the center of the view.
 */
function CanvasPlane({ className, style, ...props }: Omit<React.ComponentProps<"div">, "ref">) {
  const store = useCanvasStore()
  const ref = React.useRef<HTMLDivElement>(null)
  // Later moves skip React and write to the element.
  const [transform] = React.useState(() => transformOf(store.getState()))

  React.useLayoutEffect(() => {
    const sync = () => {
      if (ref.current) ref.current.style.transform = transformOf(store.getState())
    }
    sync()
    return store.subscribe(sync)
  }, [store])

  return (
    <div
      className={cn("absolute top-1/2 left-1/2 size-0 origin-top-left", className)}
      data-slot="canvas-plane"
      ref={ref}
      style={{ ...style, transform }}
      {...props}
    />
  )
}

export {
  Canvas,
  CanvasPlane,
  CANVAS_ZOOM_STEP,
  canvasBounds,
  useCanvas,
  useCanvasValue,
  type CanvasApi,
  type CanvasMargin,
  type CanvasPoint,
  type CanvasRect,
  type CanvasState,
  type CanvasView,
}
