"use client"

import * as React from "react"
import { ArrowPathIcon, PhotoIcon } from "@heroicons/react/16/solid"

import {
  PlaygroundFigure,
  PlaygroundOptions,
  PlaygroundRow,
} from "@/components/site/playground"
import { Button } from "@/components/ui/button"
import { Image, type ImageAspect } from "@/components/ui/image"
import { Slider } from "@/components/ui/slider"
import { BASKET_OF_FRUIT, PAINTINGS_BY_ID } from "@/lib/docs-paintings"
import { SurfaceProvider } from "@/lib/surface-context"

const PAINTINGS = [
  PAINTINGS_BY_ID["school-of-athens"],
  PAINTINGS_BY_ID["birth-of-venus"],
  PAINTINGS_BY_ID["hunters-in-the-snow"],
  PAINTINGS_BY_ID["the-harvesters"],
] as const

const MODE_OPTIONS = [
  { value: "lqip", label: "lowSrc blur-up" },
  { value: "fallback", label: "no placeholder" },
] as const

const PAINTING_OPTIONS = PAINTINGS.map((p) => ({ value: p.id, label: p.label }))

export function ImageBlurUpDemo() {
  const [paintingId, setPaintingId] = React.useState<(typeof PAINTINGS)[number]["id"]>(
    "school-of-athens",
  )
  const [mode, setMode] = React.useState<"lqip" | "fallback">("lqip")
  const [blurAmount, setBlurAmount] = React.useState(16)
  const [simulating, setSimulating] = React.useState(false)
  const [replayCount, setReplayCount] = React.useState(0)
  const timerRef = React.useRef<number | null>(null)

  const painting = PAINTINGS.find((p) => p.id === paintingId) ?? PAINTINGS[0]

  const triggerReplay = React.useCallback(() => {
    if (timerRef.current) window.clearTimeout(timerRef.current)
    setSimulating(true)
    timerRef.current = window.setTimeout(() => {
      setReplayCount((c) => c + 1)
      setSimulating(false)
    }, 650)
  }, [])

  React.useEffect(
    () => () => {
      if (timerRef.current) window.clearTimeout(timerRef.current)
    },
    [],
  )

  const liveSrc =
    replayCount > 0 ? `${painting.src}?r=${replayCount}` : painting.src

  const code =
    mode === "lqip"
      ? `<Image
  alt="${painting.alt}"
  aspect="video"
  blurAmount={${blurAmount}}
  className="rounded-xl"
  lowSrc="${painting.lowSrc}"
  src="${painting.src}"
/>`
      : `<Image
  alt="${painting.alt}"
  aspect="video"
  className="rounded-xl"
  src="${painting.src}"
/>`

  return (
    <PlaygroundFigure code={code}>
      <SurfaceProvider value={1}>
        <div className="flex flex-col items-center justify-center gap-4 bg-surface-1 px-6 py-8">
          <div className="relative w-full max-w-md overflow-hidden rounded-xl">
            {simulating ? (
              <div className="relative aspect-video w-full overflow-hidden rounded-xl bg-muted after:pointer-events-none after:absolute after:inset-0 after:z-10 after:rounded-[inherit] after:shadow-[inset_0_0_0_1px_var(--media-border)]">
                {mode === "lqip" ? (
                  <img
                    alt=""
                    aria-hidden="true"
                    className="size-full scale-[1.04] object-cover"
                    src={painting.lowSrc}
                    style={{ filter: `blur(${blurAmount}px)` }}
                  />
                ) : null}
              </div>
            ) : (
              <Image
                alt={painting.alt}
                aspect="video"
                blurAmount={blurAmount}
                className="rounded-xl"
                key={`${painting.id}-${mode}-${replayCount}`}
                lowSrc={mode === "lqip" ? painting.lowSrc : undefined}
                src={liveSrc}
              />
            )}
          </div>
          <Button
            disabled={simulating}
            onClick={triggerReplay}
            size="sm"
            variant="outlined"
          >
            <ArrowPathIcon data-icon="inline-start" />
            {simulating ? "Loading full image…" : "Replay blur-up"}
          </Button>
        </div>
      </SurfaceProvider>

      <div className="border-t border-border p-3">
        <Slider
          disabled={mode !== "lqip"}
          formatValue={(v) => `${v}px`}
          label="blurAmount"
          max={28}
          min={4}
          onChange={(v) => setBlurAmount(v as number)}
          step={2}
          value={blurAmount}
        />
      </div>
      <PlaygroundRow label="mode">
        <PlaygroundOptions
          label="Loading mode"
          onValueChange={setMode}
          options={MODE_OPTIONS}
          value={mode}
        />
      </PlaygroundRow>
      <PlaygroundRow label="painting">
        <PlaygroundOptions
          label="Sample painting"
          onValueChange={(v) => {
            setPaintingId(v as (typeof PAINTINGS)[number]["id"])
          }}
          options={PAINTING_OPTIONS}
          value={paintingId}
        />
      </PlaygroundRow>
    </PlaygroundFigure>
  )
}

const BORDER_OPTIONS = [
  { value: "true", label: "bordered (default)" },
  { value: "false", label: "bordered={false}" },
] as const

export function ImageBorderDemo() {
  const [borderedStr, setBorderedStr] = React.useState<"true" | "false">("true")
  const bordered = borderedStr === "true"

  const code = bordered
    ? `<Image
  alt="${BASKET_OF_FRUIT.alt}"
  aspect="4/3"
  className="rounded-xl"
  lowSrc="${BASKET_OF_FRUIT.lowSrc}"
  src="${BASKET_OF_FRUIT.src}"
/>`
    : `<Image
  alt="${BASKET_OF_FRUIT.cutoutAlt}"
  aspect="4/3"
  bordered={false}
  className="rounded-xl"
  fit="contain"
  src="${BASKET_OF_FRUIT.cutoutSrc}"
/>`

  return (
    <PlaygroundFigure code={code}>
      <SurfaceProvider value={1}>
        <div className="grid gap-4 bg-surface-1 p-6 sm:grid-cols-2">
          <figure className="flex flex-col gap-2">
            <Image
              alt={BASKET_OF_FRUIT.alt}
              aspect="4/3"
              bordered={bordered}
              className="rounded-xl"
              lowSrc={BASKET_OF_FRUIT.lowSrc}
              src={BASKET_OF_FRUIT.src}
            />
            <figcaption className="text-xs text-muted-foreground">
              Light-ground paintings like Caravaggio&apos;s{" "}
              <em>Basket of Fruit</em> keep crisp edges with{" "}
              <code>--media-border</code>.
            </figcaption>
          </figure>
          <figure className="flex flex-col gap-2">
            <Image
              alt={BASKET_OF_FRUIT.cutoutAlt}
              aspect="4/3"
              bordered={bordered}
              className="rounded-xl"
              fit="contain"
              imgClassName="p-4"
              src={BASKET_OF_FRUIT.cutoutSrc}
            />
            <figcaption className="text-xs text-muted-foreground">
              Pass <code>bordered=&#123;false&#125;</code> for transparent
              cutouts, marks, or isolated subjects.
            </figcaption>
          </figure>
        </div>
      </SurfaceProvider>
      <PlaygroundRow label="border">
        <PlaygroundOptions
          label="Inset border"
          onValueChange={setBorderedStr}
          options={BORDER_OPTIONS}
          value={borderedStr}
        />
      </PlaygroundRow>
    </PlaygroundFigure>
  )
}

const ASPECT_OPTIONS: { value: ImageAspect; label: string }[] = [
  { value: "square", label: "square" },
  { value: "4/3", label: "4/3" },
  { value: "video", label: "video" },
  { value: "portrait", label: "portrait" },
  { value: "wide", label: "wide" },
]

export function ImageAspectFallbackDemo() {
  const [aspect, setAspect] = React.useState<ImageAspect>("4/3")
  const [broken, setBroken] = React.useState(false)
  const sample = PAINTINGS_BY_ID["hunters-in-the-snow"]

  const code = broken
    ? `<Image
  alt="Missing asset"
  aspect="${aspect}"
  className="rounded-xl"
  fallback={
    <span className="flex flex-col items-center gap-1.5 text-xs text-muted-foreground">
      <PhotoIcon className="size-5 opacity-60" />
      Image unavailable
    </span>
  }
  src="/missing-image.webp"
/>`
    : `<Image
  alt="${sample.alt}"
  aspect="${aspect}"
  className="rounded-xl"
  lowSrc="${sample.lowSrc}"
  src="${sample.src}"
/>`

  return (
    <PlaygroundFigure code={code}>
      <SurfaceProvider value={1}>
        <div className="flex flex-col items-center justify-center gap-4 bg-surface-1 px-6 py-8">
          <div className="w-full max-w-sm">
            <Image
              alt={broken ? "Missing asset" : sample.alt}
              aspect={aspect}
              className="rounded-xl"
              fallback={
                <span className="flex flex-col items-center gap-1.5 text-xs text-muted-foreground">
                  <PhotoIcon className="size-5 opacity-60" />
                  Image unavailable
                </span>
              }
              lowSrc={broken ? undefined : sample.lowSrc}
              src={broken ? "/does-not-exist.webp" : sample.src}
            />
          </div>
        </div>
      </SurfaceProvider>
      <PlaygroundRow label="aspect">
        <PlaygroundOptions
          label="Aspect ratio"
          onValueChange={setAspect}
          options={ASPECT_OPTIONS}
          value={aspect}
        />
      </PlaygroundRow>
      <PlaygroundRow label="state">
        <PlaygroundOptions
          label="Image state"
          onValueChange={(v) => setBroken(v === "error")}
          options={[
            { value: "loaded", label: "loaded" },
            { value: "error", label: "error fallback" },
          ]}
          value={broken ? "error" : "loaded"}
        />
      </PlaygroundRow>
    </PlaygroundFigure>
  )
}
