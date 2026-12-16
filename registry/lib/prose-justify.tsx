// @mercury 0.3.0
"use client"

import * as React from "react"
import {
  addHyphenation,
  addKerning,
  breakLines,
  getLineText,
  prepare,
  type Line,
  type Options,
  type Prepared,
} from "fast-justify"
import { hyphenate as hyphenateEnglish } from "fast-justify/english"

import { cn } from "@/lib/utils"

export type ProseJustifyOptions = Partial<Options>

export type ProseJustifyProps = Omit<React.ComponentProps<"p">, "children"> & {
  /** Plain paragraph text. Inline markup is not laid out. */
  children: string
  /** TeX US English hyphenation. Defaults to `true`. */
  hyphenate?: boolean
  /** Passed to `breakLines`. */
  options?: ProseJustifyOptions
}

export type ProseJustifyLayout = {
  prepared: Prepared
  lines: Line[]
}

function measureFromHost(
  host: HTMLElement,
  cache: Map<string, number>
): (text: string) => number {
  return (text) => {
    const cached = cache.get(text)
    if (cached !== undefined) return cached

    let probe = host.querySelector<HTMLElement>(
      '[data-slot="prose-justify-probe"]'
    )
    if (!probe) {
      probe = document.createElement("span")
      probe.setAttribute("data-slot", "prose-justify-probe")
      host.append(probe)
    }
    probe.textContent = text
    const width = probe.getBoundingClientRect().width
    cache.set(text, width)
    return width
  }
}

/**
 * Measure, hyphenate, and break a paragraph against `width` using the host’s
 * computed font (including Geist `opsz`).
 */
export function layoutProseJustify(
  host: HTMLElement,
  text: string,
  width: number,
  options?: {
    hyphenate?: boolean
    policy?: ProseJustifyOptions
    cache?: Map<string, number>
  }
): ProseJustifyLayout {
  const cache = options?.cache ?? new Map<string, number>()
  const measure = measureFromHost(host, cache)
  let prepared = prepare(text, measure)
  if (options?.hyphenate !== false) {
    prepared = addHyphenation(prepared, hyphenateEnglish, measure)
  }
  prepared = addKerning(prepared, measure)
  return {
    prepared,
    lines: breakLines(prepared, width, options?.policy).lines,
  }
}

function renderLines(prepared: Prepared, lines: Line[]) {
  return lines.map((line, index) => (
    <span
      data-slot="prose-justify-line"
      key={`${index}-${line.start}-${line.end}`}
      style={{
        marginLeft: -line.startHang,
        wordSpacing: line.wordSpacing,
        letterSpacing: line.letterSpacing,
      }}
    >
      {getLineText(prepared, line)}
    </span>
  ))
}

/**
 * Opt-in TeX-quality justification. Not part of `prose`: wrap a reading
 * paragraph when you want even gaps. UI chrome stays ragged.
 */
export function ProseJustify({
  children,
  className,
  hyphenate = true,
  options,
  ...props
}: ProseJustifyProps) {
  const hostRef = React.useRef<HTMLParagraphElement>(null)
  const cacheRef = React.useRef(new Map<string, number>())
  const [layout, setLayout] = React.useState<ProseJustifyLayout | null>(null)

  const policyKey = JSON.stringify(options ?? null)

  React.useLayoutEffect(() => {
    const host = hostRef.current
    if (!host) return

    let cancelled = false
    cacheRef.current = new Map()

    const setFromWidth = (width: number) => {
      if (cancelled || width < 8) return
      try {
        const next = layoutProseJustify(host, children, width, {
          hyphenate,
          policy: options,
          cache: cacheRef.current,
        })
        if (!cancelled) setLayout(next)
      } catch {
        if (!cancelled) setLayout(null)
      }
    }

    const layoutNow = () => {
      setFromWidth(host.clientWidth)
    }

    const start = () => {
      void document.fonts.ready.then(() => {
        if (!cancelled) layoutNow()
      })
    }

    start()
    const observer = new ResizeObserver((entries) => {
      const width = entries[0]?.contentRect.width
      if (width === undefined) return
      requestAnimationFrame(() => setFromWidth(width))
    })
    observer.observe(host)
    document.fonts.addEventListener("loadingdone", start)

    return () => {
      cancelled = true
      observer.disconnect()
      document.fonts.removeEventListener("loadingdone", start)
    }
  }, [children, hyphenate, policyKey, options])

  return (
    <p
      ref={hostRef}
      className={cn("prose-justify", className)}
      data-slot="prose-justify"
      {...props}
    >
      {layout ? renderLines(layout.prepared, layout.lines) : children}
    </p>
  )
}
