// @mercury 0.3.0
"use client"

import * as React from "react"
import { XMarkIcon } from "@heroicons/react/16/solid"

import { useMercury } from "@/components/mercury-provider"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTitle } from "@/components/ui/sheet"
import { DragHandleGrip, useDragHandle } from "@/lib/drag-handle"
import { Elevated } from "@/lib/elevated"
import { duration, prefersReducedMotion } from "@/lib/motion"
import { SURFACE_BG, SURFACE_OFFSET } from "@/lib/surface-classes"
import { useSurface } from "@/lib/surface-context"
import { emitSound } from "@/lib/theme"
import { cn } from "@/lib/utils"

/**
 * `push` takes room from the content beside it. `float` sits over the content
 * and leaves it usable. `cover` is a modal Sheet.
 */
type PaneMode = "push" | "float" | "cover"

/** Height of the header once it has shrunk, and of the media inside it. */
const COMPACT_HEIGHT = 52
const COMPACT_MEDIA = 24
const COMPACT_TITLE_SCALE = 0.6
const HEADER_PADDING = 20
/** A pushing pane always leaves this much of the content. */
const MIN_CONTENT = 320

type PaneContextValue = {
  close: () => void
  scrollRef: React.RefObject<HTMLDivElement | null>
  /** Pixels of scroll that take the header from full to compact. */
  travelRef: React.RefObject<number>
  sync: () => void
}

const PaneContext = React.createContext<PaneContextValue | null>(null)

function usePane() {
  const context = React.useContext(PaneContext)
  if (!context) throw new Error("Pane parts must be used within Pane.")
  return context
}

const LayoutWidthContext = React.createContext(Infinity)

/** Holds the content and its Pane side by side. */
function PaneLayout({ className, ...props }: Omit<React.ComponentProps<"div">, "ref">) {
  const ref = React.useRef<HTMLDivElement>(null)
  const [width, setWidth] = React.useState(Infinity)

  React.useLayoutEffect(() => {
    const el = ref.current
    if (!el) return
    const measure = () => setWidth(el.clientWidth)
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <LayoutWidthContext value={width}>
      <div
        className={cn("relative flex min-h-0 min-w-0 flex-1 overflow-hidden", className)}
        data-slot="pane-layout"
        ref={ref}
        {...props}
      />
    </LayoutWidthContext>
  )
}

function PaneScroller({
  onClose,
  className,
  children,
}: {
  onClose: () => void
  className?: string
  children: React.ReactNode
}) {
  const scrollRef = React.useRef<HTMLDivElement>(null)
  const contentRef = React.useRef<HTMLDivElement>(null)
  const travelRef = React.useRef(0)
  const last = React.useRef({ top: 0, down: true })

  const sync = React.useCallback(() => {
    const el = scrollRef.current
    const content = contentRef.current
    if (!el || !content) return
    const travel = travelRef.current
    const top = el.scrollTop
    if (top !== last.current.top) last.current = { top, down: top > last.current.top }
    // Content that scrolls at all gets enough room to finish the collapse.
    let height = 0
    for (const child of content.children) height += (child as HTMLElement).offsetHeight
    content.toggleAttribute("data-scrolls", top > 0 || height > el.clientHeight)
    let progress = travel > 0 ? Math.min(1, Math.max(0, top / travel)) : 0
    // Reduced motion swaps the two headers instead of moving between them.
    if (prefersReducedMotion()) progress = progress > 0.6 ? 1 : 0
    el.style.setProperty("--pane-progress", progress.toFixed(4))
    el.toggleAttribute("data-collapsed", progress > 0.4)
  }, [])

  React.useLayoutEffect(() => {
    const observer = new ResizeObserver(sync)
    if (scrollRef.current) observer.observe(scrollRef.current)
    if (contentRef.current) observer.observe(contentRef.current)
    return () => observer.disconnect()
  }, [sync])

  // The header never rests halfway. It finishes in the direction of the scroll.
  const settle = () => {
    const el = scrollRef.current
    if (!el || el.scrollTop <= 0 || el.scrollTop >= travelRef.current - 1) return
    el.scrollTo({
      top: last.current.down ? travelRef.current : 0,
      behavior: prefersReducedMotion() ? "instant" : "smooth",
    })
  }

  const context = React.useMemo(
    () => ({ close: onClose, scrollRef, travelRef, sync }),
    [onClose, sync]
  )

  return (
    <PaneContext.Provider value={context}>
      <div
        className={cn(
          "[container-type:size] h-full min-h-0 flex-1 overflow-x-hidden overflow-y-auto overscroll-contain [--pane-progress:0]",
          SURFACE_BG[useSurface()],
          className
        )}
        data-slot="pane-scroll"
        onScroll={sync}
        onScrollEnd={(event) => {
          if (event.target === event.currentTarget) settle()
        }}
        ref={scrollRef}
      >
        <div
          className="data-scrolls:min-h-[calc(100cqh+var(--pane-travel,0px))]"
          ref={contentRef}
        >
          {children}
        </div>
      </div>
    </PaneContext.Provider>
  )
}

function PaneResizeHandle({
  size,
  min,
  max,
  initial,
  onResize,
  onDragging,
}: {
  size: number
  min: number
  max: number
  initial: number
  onResize: (size: number) => void
  onDragging: (dragging: boolean) => void
}) {
  const [dragging, setDragging] = React.useState(false)
  const start = React.useRef({ x: 0, size: 0 })
  const handle = useDragHandle<HTMLDivElement>({ orientation: "vertical", dragging })
  const clamp = (next: number) => Math.round(Math.min(max, Math.max(min, next)))

  const end = () => {
    setDragging(false)
    onDragging(false)
  }

  return (
    <div
      aria-label="Resize pane"
      aria-orientation="vertical"
      aria-valuemax={max}
      aria-valuemin={min}
      aria-valuenow={size}
      className="absolute inset-y-0 left-0 z-40 flex w-3 cursor-ew-resize touch-none items-center justify-center outline-none"
      data-slot="pane-resize"
      ref={handle.ref}
      role="separator"
      tabIndex={0}
      {...handle.dataAttributes}
      onBlur={() => handle.handlers.onBlur()}
      onDoubleClick={() => onResize(initial)}
      onFocus={handle.handlers.onFocus}
      onKeyDown={(event) => {
        const step = event.shiftKey ? 48 : 16
        if (event.key === "ArrowLeft") onResize(clamp(size + step))
        else if (event.key === "ArrowRight") onResize(clamp(size - step))
        else if (event.key === "Home") onResize(min)
        else if (event.key === "End") onResize(max)
        else return
        event.preventDefault()
      }}
      onPointerCancel={end}
      onPointerDown={(event) => {
        if (event.button !== 0) return
        event.preventDefault()
        event.currentTarget.setPointerCapture(event.pointerId)
        start.current = { x: event.clientX, size }
        setDragging(true)
        onDragging(true)
      }}
      onPointerEnter={handle.handlers.onPointerEnter}
      onPointerLeave={handle.handlers.onPointerLeave}
      onPointerMove={(event) => {
        handle.handlers.onPointerMove(event)
        if (dragging) onResize(clamp(start.current.size + start.current.x - event.clientX))
      }}
      onPointerUp={end}
    >
      <DragHandleGrip handle={handle} />
    </div>
  )
}

/**
 * Detail beside a list, table, or canvas. `push` floats instead when the
 * layout is too narrow to share. Below `breakpoints.md` every mode is a bottom
 * sheet.
 */
function Pane({
  open,
  onOpenChange,
  mode: requested = "push",
  label,
  defaultSize = 440,
  minSize = 360,
  maxSize: limit = 640,
  className,
  children,
  ref,
}: {
  open: boolean
  onOpenChange: (open: boolean) => void
  mode?: PaneMode
  /** Names the pane for screen readers, such as the record's name. */
  label: string
  defaultSize?: number
  minSize?: number
  maxSize?: number
  className?: string
  children: React.ReactNode
  /** The pane beside the content. Focus it to move into the pane. */
  ref?: React.Ref<HTMLDivElement>
}) {
  const { isMobile } = useMercury()
  const [size, setSize] = React.useState(defaultSize)
  const [dragging, setDragging] = React.useState(false)
  const [present, setPresent] = React.useState(open)
  // What was showing stays through the exit, after the caller clears it.
  const [kept, setKept] = React.useState({ children, label })
  const paneRef = React.useRef<HTMLDivElement | null>(null)
  const returnTo = React.useRef<HTMLElement | null>(null)
  const room = React.useContext(LayoutWidthContext) - MIN_CONTENT
  const mode = requested === "push" && room < defaultSize ? "float" : requested
  const maxSize = mode === "push" ? Math.max(minSize, Math.min(limit, room)) : limit
  const modal = isMobile || mode === "cover"

  if (open && !present) setPresent(true)
  if (open && kept.children !== children) setKept({ children, label })

  const close = React.useCallback(() => onOpenChange(false), [onOpenChange])

  // Before paint: a closing pane is inert, and the browser drops its focus.
  React.useLayoutEffect(() => {
    if (open) return
    if (paneRef.current?.contains(document.activeElement)) returnTo.current?.focus()
  }, [open])

  React.useEffect(() => {
    if (open) return
    const timer = window.setTimeout(() => setPresent(false), duration.standard)
    return () => window.clearTimeout(timer)
  }, [open])

  const wasOpen = React.useRef(open)
  React.useEffect(() => {
    // The Sheet has its own cue.
    if (wasOpen.current !== open && !modal) {
      emitSound(open ? "open" : "close", { emphasis: "subtle" })
    }
    wasOpen.current = open
  }, [modal, open])

  const content = open ? children : kept.children
  const name = open ? label : kept.label

  if (modal) {
    return (
      <Sheet onOpenChange={onOpenChange} open={open}>
        <SheetContent
          className={cn("gap-0 overflow-hidden", isMobile ? "h-[calc(100dvh-4rem)]" : "h-full")}
          defaultSize={defaultSize}
          maxSize={maxSize}
          minSize={minSize}
          resizable={!isMobile}
          showCloseButton={false}
          showDragHandle
          side={isMobile ? "bottom" : "right"}
        >
          <SheetTitle className="sr-only">{name}</SheetTitle>
          <PaneScroller className={className} onClose={close}>
            {content}
          </PaneScroller>
        </SheetContent>
      </Sheet>
    )
  }

  if (!present) return null

  const setRef = (node: HTMLDivElement | null) => {
    paneRef.current = node
    if (typeof ref === "function") ref(node)
    else if (ref) ref.current = node
  }

  const shared = {
    "aria-label": name,
    "data-closing": open ? undefined : "",
    "data-dragging": dragging ? "" : undefined,
    "data-mode": mode,
    "data-slot": "pane",
    inert: !open,
    onFocus: (event: React.FocusEvent<HTMLDivElement>) => {
      const from = event.relatedTarget as HTMLElement | null
      if (from && !event.currentTarget.contains(from)) returnTo.current = from
    },
    onKeyDown: (event: React.KeyboardEvent<HTMLDivElement>) => {
      // A menu opened from the pane handles its own Escape.
      if (event.key !== "Escape" || !event.currentTarget.contains(event.target as Node)) return
      event.stopPropagation()
      close()
    },
    ref: setRef,
    role: "region",
    style: { "--pane-size": `${Math.min(size, maxSize)}px` } as React.CSSProperties,
    tabIndex: -1,
  }

  const handle = (
    <PaneResizeHandle
      initial={defaultSize}
      max={maxSize}
      min={minSize}
      onDragging={setDragging}
      onResize={setSize}
      size={Math.min(size, maxSize)}
    />
  )

  if (mode === "float") {
    return (
      <div
        {...shared}
        className="absolute inset-y-2 right-2 z-30 w-(--pane-size) max-w-[calc(100%-1rem)] outline-none transition-[translate,opacity] duration-(--duration-standard) ease-(--ease-enter) data-closing:translate-x-10 data-closing:opacity-0 motion-reduce:data-closing:translate-x-0 starting:translate-x-10 starting:opacity-0 motion-reduce:starting:translate-x-0"
      >
        <Elevated
          className="flex h-full overflow-hidden"
          corners="2xl"
          offset={SURFACE_OFFSET.dialog}
        >
          <PaneScroller className={className} onClose={close}>
            {content}
          </PaneScroller>
        </Elevated>
        {handle}
      </div>
    )
  }

  return (
    <div
      {...shared}
      className="relative h-full w-(--pane-size) shrink-0 overflow-clip outline-none data-closing:w-0 data-dragging:transition-none motion-safe:transition-[width] motion-safe:duration-(--duration-standard) motion-safe:ease-(--ease-standard) starting:w-0"
    >
      {/* Full width from the start, so the content slides in and never reflows. */}
      <div className="absolute inset-y-0 left-0 flex w-(--pane-size) border-l border-border">
        <PaneScroller className={className} onClose={close}>
          {content}
        </PaneScroller>
        {handle}
      </div>
    </div>
  )
}

/**
 * Large at the top of the scroll. As the content scrolls, the media and title
 * shrink into a 52px bar and stay there. The controls never move.
 */
function PaneHeader({
  title,
  media,
  description,
  actions,
  children,
  className,
}: {
  title: string
  /** An avatar or image, 48px square. */
  media?: React.ReactNode
  description?: React.ReactNode
  /** Icon buttons before the close button. */
  actions?: React.ReactNode
  /** Buttons under the title. They leave with the large header. */
  children?: React.ReactNode
  className?: string
}) {
  const { close, scrollRef, travelRef, sync } = usePane()
  const headerRef = React.useRef<HTMLElement>(null)
  const mediaRef = React.useRef<HTMLDivElement>(null)
  const titleRef = React.useRef<HTMLHeadingElement>(null)
  const surface = SURFACE_BG[useSurface()]

  React.useLayoutEffect(() => {
    const header = headerRef.current
    if (!header) return
    const measure = () => {
      const height = header.offsetHeight
      const center = height - COMPACT_HEIGHT / 2
      const drop = (el: HTMLElement | null) =>
        el ? `${center - (el.offsetTop + el.offsetHeight / 2)}px` : "0px"
      travelRef.current = height - COMPACT_HEIGHT
      scrollRef.current?.style.setProperty("--pane-travel", `${travelRef.current}px`)
      header.style.setProperty("--pane-media-drop", drop(mediaRef.current))
      header.style.setProperty("--pane-title-drop", drop(titleRef.current))
      sync()
    }
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(header)
    return () => observer.disconnect()
  }, [scrollRef, sync, travelRef])

  // The title follows the edge of the media as it shrinks, so they never cross.
  const titleShift = media ? COMPACT_MEDIA - 48 - 2 : 0

  return (
    <header
      className={cn("sticky z-20", surface, className)}
      data-slot="pane-header"
      ref={headerRef}
      style={{ top: "calc(var(--pane-travel, 0px) * -1)" }}
    >
      <div
        className="absolute top-3 right-3 z-10 flex items-center gap-0.5"
        style={{ translate: "0 calc(var(--pane-progress) * var(--pane-travel, 0px))" }}
      >
        {actions}
        <Button aria-label="Close" onClick={close} size="icon-sm" sound={false} variant="ghost">
          <XMarkIcon />
        </Button>
      </div>
      <div
        className="flex flex-col items-start gap-4 pt-12 pb-4"
        style={{ paddingInline: HEADER_PADDING }}
      >
        <div className="flex w-full items-center gap-3">
          {media ? (
            <div
              className="flex size-12 shrink-0 origin-left items-center"
              ref={mediaRef}
              style={{
                translate: "0 calc(var(--pane-progress) * var(--pane-media-drop, 0px))",
                scale: `calc(1 - var(--pane-progress) * ${1 - COMPACT_MEDIA / 48})`,
              }}
            >
              {media}
            </div>
          ) : null}
          <div className="flex min-w-0 flex-1 flex-col">
            <h2
              className="w-fit max-w-full origin-left truncate font-display text-2xl text-foreground"
              ref={titleRef}
              style={{
                translate: `calc(var(--pane-progress) * ${titleShift}px) calc(var(--pane-progress) * var(--pane-title-drop, 0px))`,
                scale: `calc(1 - var(--pane-progress) * ${1 - COMPACT_TITLE_SCALE})`,
              }}
              title={title}
            >
              {title}
            </h2>
            {description ? (
              <div
                className="text-sm text-muted-foreground"
                style={{ opacity: "calc(1 - var(--pane-progress) * 2.5)" }}
              >
                {description}
              </div>
            ) : null}
          </div>
        </div>
        {children ? (
          <div
            className="flex w-full flex-wrap items-center gap-2 in-data-collapsed:invisible"
            style={{ opacity: "calc(1 - var(--pane-progress) * 2.5)" }}
          >
            {children}
          </div>
        ) : null}
      </div>
    </header>
  )
}

/** Stays pinned under the compact header. */
function PaneTabs({
  value,
  className,
  ...props
}: React.ComponentProps<"div"> & {
  /** The selected tab. When it changes, the new content starts at its top. */
  value: string | number
}) {
  const { scrollRef, travelRef } = usePane()
  const previous = React.useRef(value)

  React.useLayoutEffect(() => {
    if (previous.current === value) return
    previous.current = value
    const el = scrollRef.current
    if (el && el.scrollTop > travelRef.current) el.scrollTop = travelRef.current
  }, [scrollRef, travelRef, value])

  return (
    <div
      className={cn(
        "sticky z-20 flex h-12 items-center border-b border-border",
        SURFACE_BG[useSurface()],
        className
      )}
      data-slot="pane-tabs"
      style={{ top: COMPACT_HEIGHT, paddingInline: HEADER_PADDING }}
      {...props}
    />
  )
}

function PaneBody({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      className={cn("flex flex-col gap-6 p-5", className)}
      data-slot="pane-body"
      {...props}
    />
  )
}

export { Pane, PaneBody, PaneHeader, PaneLayout, PaneTabs, type PaneMode }
