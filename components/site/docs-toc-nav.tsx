"use client"

import { useCallback, useEffect, useRef, useState } from "react"

import type { TocItem } from "@/lib/catalog"
import { cn } from "@/lib/utils"

/** Distance from the viewport top where a section counts as "current". */
const ACTIVATION_OFFSET = 128

/** Horizontal indent (px) of the active item; the rail jogs by the same amount. */
const INDENT = 8
/** Vertical run (px) of each S-curve; taller than the indent reads rounder. */
const CURVE = 14
/** Resting x of the rail inside its svg (centers a 2px stroke at the edge). */
const RAIL_X = 1

/** Rail path with an S-curve jog to the right alongside the active item. */
function railPath(top: number, bottom: number, height: number) {
  const x = RAIL_X
  const jog = x + INDENT
  const curve = Math.min(CURVE, Math.max((bottom - top) / 2, 0))
  const mid = curve / 2
  return [
    `M${x} 0`,
    `V${top}`,
    `C${x} ${top + mid} ${jog} ${top + mid} ${jog} ${top + curve}`,
    `V${bottom - curve}`,
    `C${jog} ${bottom - mid} ${x} ${bottom - mid} ${x} ${bottom}`,
    `V${Math.max(height, bottom)}`,
  ].join(" ")
}

function flatten(items: TocItem[]): string[] {
  return items.flatMap((item) => [item.id, ...flatten(item.items ?? [])])
}

function TocList({
  items,
  activeId,
  nested,
  setLink,
}: {
  items: TocItem[]
  activeId: string | null
  nested?: boolean
  setLink: (id: string, node: HTMLAnchorElement | null) => void
}) {
  return (
    <ul className={cn("flex flex-col", nested && "ml-3")}>
      {items.map((item) => (
        <li key={item.id}>
          <a
            aria-current={item.id === activeId ? "location" : undefined}
            className={cn(
              "block rounded-sm px-2 py-1 text-sm font-medium transition-[color,translate] duration-(--duration-standard) ease-(--ease-enter) motion-reduce:transition-none",
              item.id === activeId
                ? "translate-x-2 text-foreground"
                : "text-muted-foreground hover:text-foreground",
            )}
            href={`#${item.id}`}
            ref={(node) => setLink(item.id, node)}
          >
            {item.title}
          </a>
          {item.items?.length ? (
            <TocList
              activeId={activeId}
              items={item.items}
              nested
              setLink={setLink}
            />
          ) : null}
        </li>
      ))}
    </ul>
  )
}

export function DocsTocNav({ items }: { items: TocItem[] }) {
  const ids = flatten(items)
  const idsKey = ids.join("|")
  const [activeId, setActiveId] = useState<string | null>(ids[0] ?? null)
  const containerRef = useRef<HTMLDivElement>(null)
  const fillYRef = useRef(0)
  const trackPathRef = useRef<SVGPathElement>(null)
  const fillPathRef = useRef<SVGPathElement>(null)
  const jogRef = useRef<{ top: number; bottom: number } | null>(null)
  const linksRef = useRef(new Map<string, HTMLAnchorElement>())

  // Reveal the fill path up to `fillYRef` using a dash, so the end is a real
  // round cap instead of a clipped edge. The rail is monotonic in y, so the
  // matching arc length is found by bisection.
  const applyFill = useCallback(() => {
    const path = fillPathRef.current
    if (!path || !path.getAttribute("d")) return
    const total = path.getTotalLength()
    const y = fillYRef.current
    let lo = 0
    let hi = total
    for (let i = 0; i < 16; i++) {
      const mid = (lo + hi) / 2
      if (path.getPointAtLength(mid).y < y) lo = mid
      else hi = mid
    }
    const length = y <= 0 ? 0 : hi
    path.style.strokeDasharray = `${length} ${total + 2}`
    path.style.opacity = length > 0 ? "1" : "0"
  }, [])

  const setLink = useCallback((id: string, node: HTMLAnchorElement | null) => {
    if (node) linksRef.current.set(id, node)
    else linksRef.current.delete(id)
  }, [])

  useEffect(() => {
    const sectionIds = idsKey ? idsKey.split("|") : []
    if (sectionIds.length === 0) return

    let frame = 0

    const update = () => {
      frame = 0
      const container = containerRef.current
      const containerTop = container?.getBoundingClientRect().top ?? 0

      const tops = sectionIds.map(
        (id) => document.getElementById(id)?.getBoundingClientRect().top,
      )
      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight
      const remaining = Math.max(maxScroll - window.scrollY, 0)

      let index = 0
      for (let i = 0; i < sectionIds.length; i++) {
        const top = tops[i]
        if (top === undefined) continue
        if (top <= ACTIVATION_OFFSET) index = i
        else break
      }
      if (remaining <= 2) index = sectionIds.length - 1

      // Progress through the current section: 0 when its heading reaches the
      // activation line, 1 when the next heading does (or the page ends).
      const start = tops[index] ?? ACTIVATION_OFFSET
      const next = tops[index + 1]
      const span =
        next !== undefined
          ? next - start
          : ACTIVATION_OFFSET - start + remaining
      const raw = span > 0 ? (ACTIVATION_OFFSET - start) / span : 1
      const progress = Math.min(Math.max(raw, 0), 1)

      const bottomOf = (i: number) => {
        const link = linksRef.current.get(sectionIds[i])
        return link ? link.getBoundingClientRect().bottom - containerTop : 0
      }
      const from = index === 0 ? 0 : bottomOf(index - 1)
      const to = bottomOf(index)
      fillYRef.current = from + (to - from) * progress
      applyFill()

      setActiveId(sectionIds[index])
    }

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }

    update()
    window.addEventListener("scroll", onScroll, { passive: true })
    window.addEventListener("resize", onScroll)
    return () => {
      window.removeEventListener("scroll", onScroll)
      window.removeEventListener("resize", onScroll)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [idsKey, applyFill])

  // Tween the rail's jog to the active item's vertical extent.
  useEffect(() => {
    const container = containerRef.current
    const link = activeId ? linksRef.current.get(activeId) : null
    if (!container || !link) return

    const measure = () => {
      const containerRect = container.getBoundingClientRect()
      const linkRect = link.getBoundingClientRect()
      return {
        top: linkRect.top - containerRect.top,
        bottom: linkRect.bottom - containerRect.top,
        height: containerRect.height,
      }
    }

    const draw = (top: number, bottom: number, height: number) => {
      const d = railPath(top, bottom, height)
      trackPathRef.current?.setAttribute("d", d)
      fillPathRef.current?.setAttribute("d", d)
      applyFill()
    }

    let frame = 0
    let last = 0
    const step = (now: number) => {
      const target = measure()
      const current = jogRef.current ?? target
      const dt = last ? now - last : 16
      last = now
      const k = 1 - Math.exp(-dt / 70)
      const top = current.top + (target.top - current.top) * k
      const bottom = current.bottom + (target.bottom - current.bottom) * k
      const settled =
        Math.abs(target.top - top) < 0.1 && Math.abs(target.bottom - bottom) < 0.1
      jogRef.current = settled
        ? { top: target.top, bottom: target.bottom }
        : { top, bottom }
      draw(jogRef.current.top, jogRef.current.bottom, target.height)
      frame = settled ? 0 : requestAnimationFrame(step)
    }

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (!jogRef.current || reduce) {
      const target = measure()
      jogRef.current = { top: target.top, bottom: target.bottom }
      draw(target.top, target.bottom, target.height)
    } else {
      frame = requestAnimationFrame(step)
    }

    const onResize = () => {
      const target = measure()
      jogRef.current = { top: target.top, bottom: target.bottom }
      draw(target.top, target.bottom, target.height)
    }
    window.addEventListener("resize", onResize)
    return () => {
      window.removeEventListener("resize", onResize)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [activeId, idsKey, applyFill])

  return (
    <div className="relative pl-2" ref={containerRef}>
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 h-full w-3 overflow-visible text-border"
      >
        <path
          fill="none"
          ref={trackPathRef}
          stroke="currentColor"
          strokeWidth={1}
        />
      </svg>
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 h-full w-3 overflow-visible text-muted-foreground/50"
      >
        <path
          fill="none"
          ref={fillPathRef}
          stroke="currentColor"
          strokeLinecap="round"
          strokeWidth={2}
        />
      </svg>
      <TocList activeId={activeId} items={items} setLink={setLink} />
    </div>
  )
}
