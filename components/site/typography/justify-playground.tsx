"use client"

import * as React from "react"
import {
  breakLines,
  prepare,
  type Line,
  type Prepared,
} from "fast-justify"
import {
  PlaygroundOptions,
  PlaygroundRow,
  PlaygroundStage,
} from "@/components/site/playground"
import { cn } from "@/lib/utils"

type Mode = "ragged" | "justified" | "fitted"

type Placement = {
  x: number
  y: number
  width: number
  wordSpacing: number
  letterSpacing: number
}

type Mark = {
  afterWord: number
  x: number
  y: number
  width: number
  flushRight?: boolean
}

type Frame = {
  placements: Placement[]
  marks: Mark[]
  height: number
}

type Frames = Record<Mode, Frame>

type Setting = {
  lines: readonly Line[]
  starts: Float64Array
  ends: Float64Array
  lineIndexes: Int32Array
}

const TABS: { mode: Mode; label: string; note: string }[] = [
  { mode: "ragged", label: "Normal", note: "ragged edge" },
  { mode: "justified", label: "Justify", note: "gaps too wide" },
  { mode: "fitted", label: "fast-justify", note: "even gaps" },
]

const TAB_OPTIONS = TABS.map((tab) => ({
  value: tab.mode,
  label: tab.label,
}))

const SAMPLE =
  "fast-justify is a paragraph justification engine for the web. It set this English paragraph in 0.00 ms and sets it again on every resize. The source is on GitHub and the package is on npm. Install it with npm\u00a0i\u00a0fast-justify."

const MIN_COLUMN = 160
const DEFAULT_COLUMN = 448
const FONT_SIZE = 22
const LINE_HEIGHT = 30
const MORPH = "700ms cubic-bezier(0.645, 0.045, 0.355, 1)"
const MARK_INSET = 0.75

function countNoBreakSpaces(
  prepared: Prepared,
  firstWord: number,
  lastWord: number
) {
  if (prepared.noBreakSpaces === undefined) return 0
  return prepared.noBreakSpaces[lastWord] - prepared.noBreakSpaces[firstWord]
}

function spaceDelta(prepared: Prepared, firstWord: number, lastWord: number) {
  if (prepared.spaceDeltas === undefined) return 0
  return prepared.spaceDeltas[lastWord] - prepared.spaceDeltas[firstWord]
}

function greedyLines(prepared: Prepared, width: number): Line[] {
  const lines: Line[] = []
  let start = 0
  while (start < prepared.words.length) {
    let end = start + 1
    while (
      end < prepared.words.length &&
      prepared.widths[end + 1] -
        prepared.widths[start] +
        (end - start) * prepared.space +
        spaceDelta(prepared, start, end) <=
        width
    ) {
      end++
    }
    const gaps = end - start - 1
    const natural =
      prepared.widths[end] -
      prepared.widths[start] +
      gaps * prepared.space +
      spaceDelta(prepared, start, end - 1)
    const spaces = gaps + countNoBreakSpaces(prepared, start, end)
    const isLast = end === prepared.words.length
    const wordSpacing = !isLast && spaces > 0 ? (width - natural) / spaces : 0
    lines.push({
      start,
      end,
      width,
      naturalWidth: natural,
      wordSpacing,
      letterSpacing: 0,
      startHang: 0,
      endHang: 0,
      residual: width - natural,
      isRelaxed: false,
      demerits: 0,
      isLast,
      isHyphenated: false,
      fitness: 1,
    })
    start = end
  }
  return lines
}

function getSetting(prepared: Prepared, lines: readonly Line[]): Setting {
  const starts = new Float64Array(prepared.words.length)
  const ends = new Float64Array(prepared.words.length)
  const lineIndexes = new Int32Array(prepared.words.length)
  for (const [lineIndex, line] of lines.entries()) {
    let x = -line.startHang
    for (let wordIndex = line.start; wordIndex < line.end; wordIndex++) {
      starts[wordIndex] = x
      ends[wordIndex] =
        x +
        prepared.widths[wordIndex + 1] -
        prepared.widths[wordIndex] +
        (prepared.characters[wordIndex + 1] - prepared.characters[wordIndex]) *
          line.letterSpacing +
        countNoBreakSpaces(prepared, wordIndex, wordIndex + 1) *
          line.wordSpacing
      lineIndexes[wordIndex] = lineIndex
      x =
        ends[wordIndex] +
        prepared.space +
        spaceDelta(prepared, wordIndex, wordIndex + 1) +
        line.wordSpacing +
        line.letterSpacing
    }
  }
  return { lines, starts, ends, lineIndexes }
}

function gapMark(setting: Setting, afterWord: number): Mark {
  return {
    afterWord,
    x: setting.ends[afterWord],
    y: setting.lineIndexes[afterWord] * LINE_HEIGHT,
    width: setting.starts[afterWord + 1] - setting.ends[afterWord],
  }
}

function getFrame(width: number, setting: Setting, marks: Mark[]): Frame {
  return {
    placements: Array.from(setting.starts, (start, wordIndex) => {
      const line = setting.lines[setting.lineIndexes[wordIndex]]
      return {
        x: start,
        y: setting.lineIndexes[wordIndex] * LINE_HEIGHT,
        width: setting.ends[wordIndex] - start,
        wordSpacing: line.wordSpacing,
        letterSpacing: line.letterSpacing,
      }
    }),
    marks,
    height: setting.lines.length * LINE_HEIGHT,
  }
}

function getFrames(
  prepared: Prepared,
  fittedLines: readonly Line[],
  width: number
): Frames {
  const greedy = greedyLines(prepared, width)
  const raggedSetting = getSetting(
    prepared,
    greedy.map((line) => ({ ...line, wordSpacing: 0 }))
  )
  const justifiedSetting = getSetting(prepared, greedy)
  const fittedSetting = getSetting(prepared, fittedLines)

  const raggedMarks = raggedSetting.lines
    .slice(0, -1)
    .map((line, lineIndex) => ({
      afterWord: line.end - 1,
      x: raggedSetting.ends[line.end - 1],
      y: lineIndex * LINE_HEIGHT,
      // Stop on the inner edge of the 1px right column guide.
      width: width - 1 - raggedSetting.ends[line.end - 1],
      flushRight: true,
    }))
    .filter((mark) => mark.width >= 1)
    .toSorted((left, right) => right.width - left.width)

  const justifiedMarks = justifiedSetting.lines
    .slice(0, -1)
    .filter((line) => line.end - line.start > 1)
    .toSorted((left, right) => right.wordSpacing - left.wordSpacing)
    .slice(0, 1)
    .flatMap((line) =>
      Array.from({ length: line.end - line.start - 1 }, (_value, index) =>
        gapMark(justifiedSetting, line.start + index)
      )
    )

  return {
    ragged: getFrame(width, raggedSetting, raggedMarks),
    justified: getFrame(width, justifiedSetting, justifiedMarks),
    fitted: getFrame(
      width,
      fittedSetting,
      justifiedMarks
        .filter(
          (mark) =>
            fittedSetting.lineIndexes[mark.afterWord] ===
            fittedSetting.lineIndexes[mark.afterWord + 1]
        )
        .map((mark) => gapMark(fittedSetting, mark.afterWord))
    ),
  }
}

function measureFromHost(host: HTMLElement) {
  const cache = new Map<string, number>()
  return (text: string) => {
    const cached = cache.get(text)
    if (cached !== undefined) return cached
    let probe = host.querySelector<HTMLElement>("[data-justify-probe]")
    if (!probe) {
      probe = document.createElement("span")
      probe.setAttribute("data-justify-probe", "")
      probe.style.cssText =
        "position:absolute;visibility:hidden;white-space:pre;pointer-events:none"
      host.append(probe)
    }
    probe.textContent = text
    const width = probe.getBoundingClientRect().width
    cache.set(text, width)
    return width
  }
}

function GapMark({
  mark,
  tone,
}: {
  mark: Mark
  tone: "bad" | "good"
}) {
  const rightInset = mark.flushRight ? 0 : MARK_INSET
  const width = Math.max(0, mark.width - MARK_INSET - rightInset)
  return (
    <span
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute top-0 left-0",
        tone === "good" ? "text-[#2f9e66]" : "text-[#e5484d]"
      )}
      style={{
        transform: `translate(${mark.x + MARK_INSET}px, ${mark.y}px)`,
      }}
    >
      <span
        className="absolute top-[0.9lh] left-0 h-px w-px origin-top-left bg-current"
        style={{ transform: `scaleX(${width})` }}
      >
        <span className="absolute bottom-0 left-0 h-[0.9lh] w-px bg-current opacity-[0.14]" />
      </span>
      <span className="absolute top-[calc(0.9lh-4px)] left-0 h-[5px] w-px bg-current" />
      {mark.flushRight ? null : (
        <span
          className="absolute top-[calc(0.9lh-4px)] left-0 h-[5px] w-px bg-current"
          style={{ transform: `translateX(${width}px)` }}
        />
      )}
    </span>
  )
}

export function TypographyJustifyPlayground() {
  const stageRef = React.useRef<HTMLDivElement>(null)
  const [mode, setMode] = React.useState<Mode>("ragged")
  const [column, setColumn] = React.useState(DEFAULT_COLUMN)
  const [resizing, setResizing] = React.useState(false)
  const [layout, setLayout] = React.useState<{
    words: string[]
    frames: Frames
    milliseconds: string
  } | null>(null)

  const reduced = React.useSyncExternalStore(
    (onStoreChange) => {
      const media = window.matchMedia("(prefers-reduced-motion: reduce)")
      media.addEventListener("change", onStoreChange)
      return () => media.removeEventListener("change", onStoreChange)
    },
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    () => false
  )

  React.useLayoutEffect(() => {
    const stage = stageRef.current
    if (!stage) return
    let cancelled = false

    const compute = () => {
      const width = stage.clientWidth
      if (width < 8) return
      try {
        const measure = measureFromHost(stage)
        const placeholder = prepare(SAMPLE, measure)
        const started = performance.now()
        breakLines(placeholder, width)
        const milliseconds = (performance.now() - started).toFixed(2)
        const text = SAMPLE.replace("0.00", milliseconds)
        const prepared = prepare(text, measure)
        const fitted = breakLines(prepared, width).lines
        if (cancelled) return
        setLayout({
          words: prepared.words,
          frames: getFrames(prepared, fitted, width),
          milliseconds,
        })
      } catch {
        if (!cancelled) setLayout(null)
      }
    }

    const start = () => {
      void document.fonts.ready.then(() => {
        if (!cancelled) compute()
      })
    }

    start()
    const observer = new ResizeObserver(() => {
      requestAnimationFrame(compute)
    })
    observer.observe(stage)
    return () => {
      cancelled = true
      observer.disconnect()
    }
  }, [column])

  const frame = layout?.frames[mode]
  const note = TABS.find((tab) => tab.mode === mode)

  const onResizePointerDown = (
    event: React.PointerEvent<HTMLSpanElement>,
    direction: 1 | -1
  ) => {
    if (event.button !== 0) return
    event.preventDefault()
    const handle = event.currentTarget
    handle.setPointerCapture(event.pointerId)
    const startX = event.clientX
    const startWidth = column
    setResizing(true)
    const move = (moveEvent: PointerEvent) => {
      setColumn(
        Math.max(MIN_COLUMN, startWidth + 2 * direction * (moveEvent.clientX - startX))
      )
    }
    handle.addEventListener("pointermove", move)
    handle.addEventListener(
      "lostpointercapture",
      () => {
        handle.removeEventListener("pointermove", move)
        setResizing(false)
      },
      { once: true }
    )
  }

  return (
    <>
      <PlaygroundStage className="flex-col items-stretch px-8 py-10">
        <div className="relative mx-auto w-full" style={{ maxWidth: column }}>
          <div
            className="relative"
            data-mode={mode}
            ref={stageRef}
            style={{
              fontFamily: 'var(--font-geist-serif), "Times New Roman", serif',
              fontSize: FONT_SIZE,
              lineHeight: `${LINE_HEIGHT}px`,
              fontWeight: 400,
              fontVariantLigatures: "none",
              height: frame?.height ?? LINE_HEIGHT * 5,
              transition:
                reduced || resizing ? undefined : `height ${MORPH}`,
            }}
          >
            <p className="sr-only">
              {layout
                ? SAMPLE.replace("0.00", layout.milliseconds)
                : SAMPLE}
            </p>
            <div aria-hidden="true" className="absolute inset-0 overflow-hidden">
              <span
                className={cn(
                  "pointer-events-none absolute top-0 left-0 w-px origin-top-left bg-[#d4d4d4]",
                  resizing && "bg-[#868686]"
                )}
                style={{
                  height: 1,
                  transform: `scaleY(${frame?.height ?? 0})`,
                  transition:
                    reduced || resizing ? undefined : `transform ${MORPH}`,
                }}
              />
              <span
                className={cn(
                  "pointer-events-none absolute top-0 right-0 w-px origin-top-right bg-[#d4d4d4]",
                  resizing && "bg-[#868686]"
                )}
                style={{
                  height: 1,
                  transform: `scaleY(${frame?.height ?? 0})`,
                  transition:
                    reduced || resizing ? undefined : `transform ${MORPH}`,
                }}
              />
              {layout &&
                frame?.placements.map((placement, index) => (
                  <span
                    className="absolute top-0 left-0 whitespace-pre"
                    key={`${layout.words[index]}-${index}`}
                    style={{
                      transform: `translate(${placement.x}px, ${placement.y}px)`,
                      wordSpacing: placement.wordSpacing,
                      letterSpacing: placement.letterSpacing,
                      transition: reduced ? undefined : `transform ${MORPH}`,
                    }}
                  >
                    {layout.words[index]}
                  </span>
                ))}
              {frame?.marks.map((mark) => (
                <GapMark
                  key={mark.afterWord}
                  mark={mark}
                  tone={mode === "fitted" ? "good" : "bad"}
                />
              ))}
            </div>
            <span
              aria-hidden="true"
              className="absolute top-0 bottom-0 -left-3 z-10 w-6 cursor-ew-resize touch-none"
              onPointerDown={(event) => onResizePointerDown(event, -1)}
            />
            <span
              aria-hidden="true"
              className="absolute top-0 bottom-0 -right-3 z-10 w-6 cursor-ew-resize touch-none"
              onPointerDown={(event) => onResizePointerDown(event, 1)}
            />
          </div>
          {note ? (
            <span
              aria-hidden="true"
              className={cn(
                "pointer-events-none mt-2 block text-right font-[family-name:var(--font-hand),cursive] text-[20px] leading-none",
                mode === "fitted" ? "text-[#2f9e66]" : "text-[#e5484d]"
              )}
            >
              {note.note}
            </span>
          ) : null}
        </div>
      </PlaygroundStage>
      <PlaygroundRow>
        <PlaygroundOptions
          label="Alignment"
          onValueChange={setMode}
          options={TAB_OPTIONS}
          value={mode}
        />
      </PlaygroundRow>
    </>
  )
}
