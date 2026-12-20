"use client"

import * as React from "react"

import {
  PlaygroundFigure,
  PlaygroundOptions,
  PlaygroundRow,
  PlaygroundStage,
} from "@/components/site/playground"
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
  AvatarStack,
  type AvatarSize,
  type AvatarStackHover,
  type AvatarStackTopmost,
  type AvatarStatusPosition,
} from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Slider } from "@/components/ui/slider"
import { chartPalette } from "@/lib/chart-palette"

import { DOCS_AVATAR_PEOPLE } from "@/lib/docs-paintings"

const PEOPLE = DOCS_AVATAR_PEOPLE

const TOPMOST_OPTIONS = [
  { value: "right", label: "right" },
  { value: "left", label: "left" },
] as const

const MAX_OPTIONS = [
  { value: "3", label: "max 3" },
  { value: "4", label: "max 4" },
  { value: "5", label: "max 5" },
  { value: "all", label: "All" },
] as const

const HOVER_OPTIONS = [
  { value: "none", label: "none" },
  { value: "lift", label: "lift" },
  { value: "expand", label: "expand" },
] as const

const DEFAULT_SIZE = 44

function round(value: number) {
  return Math.round(value * 10) / 10
}

export function AvatarPlaygroundDemo() {
  const [sizePx, setSizePx] = React.useState(DEFAULT_SIZE)
  const [overlap, setOverlap] = React.useState<number | null>(null)
  const [gap, setGap] = React.useState<number | null>(null)
  const [nudge, setNudge] = React.useState<number | null>(null)
  const [topmost, setTopmost] = React.useState<AvatarStackTopmost>("right")
  const [hover, setHover] = React.useState<AvatarStackHover>("lift")
  const [max, setMax] = React.useState<"3" | "4" | "5" | "all">("4")

  const derivedOverlap = round(sizePx * 0.3)
  const derivedGap = round(sizePx / 16)
  const effectiveOverlap = overlap ?? derivedOverlap
  const effectiveGap = gap ?? derivedGap
  const derivedNudge = round((effectiveOverlap + effectiveGap) * 0.3)
  const effectiveNudge = nudge ?? derivedNudge
  const maxCount = max === "all" ? undefined : Number(max)

  const customized =
    sizePx !== DEFAULT_SIZE ||
    overlap !== null ||
    gap !== null ||
    nudge !== null

  const style = {
    "--avatar-size": `${sizePx}px`,
    ...(overlap !== null && { "--avatar-overlap": `${overlap}px` }),
    ...(gap !== null && { "--avatar-gap": `${gap}px` }),
    ...(nudge !== null && { "--avatar-nudge": `${nudge}px` }),
  } as React.CSSProperties

  const vars = [
    `"--avatar-size": "${sizePx}px"`,
    overlap !== null && `"--avatar-overlap": "${overlap}px"`,
    gap !== null && `"--avatar-gap": "${gap}px"`,
    nudge !== null && `"--avatar-nudge": "${nudge}px"`,
  ].filter(Boolean)

  const code = `<AvatarStack
  topmost="${topmost}"${maxCount !== undefined ? `\n  max={${maxCount}}` : ""}
  hover="${hover}"
  style={{ ${vars.join(", ")} }}
>
  {people.map((p) => (
    <Avatar key={p.name} name={p.name} src={p.src} />
  ))}
</AvatarStack>`

  return (
    <PlaygroundFigure code={code}>
      <div className="flex min-h-48 flex-col items-center justify-center gap-5 px-6 py-10">
        <AvatarStack
          hover={hover}
          label="Project contributors"
          max={maxCount}
          style={style}
          topmost={topmost}
        >
          {PEOPLE.map((person) => (
            <Avatar key={person.name} name={person.name} src={person.src} />
          ))}
        </AvatarStack>
        <AvatarStack
          hover={hover}
          label="Initials contributors"
          max={maxCount}
          style={style}
          topmost={topmost}
        >
          {PEOPLE.map((person) => (
            <Avatar key={person.name} name={person.name} />
          ))}
        </AvatarStack>
      </div>
      <div className="grid gap-3 border-t border-border p-3 sm:grid-cols-2">
        <Slider
          formatValue={(v) => `${v}px`}
          label="--avatar-size"
          max={64}
          min={20}
          onChange={(v) => setSizePx(v as number)}
          step={1}
          value={sizePx}
        />
        <Slider
          formatValue={(v) => `${v}px`}
          label="--avatar-overlap"
          max={Math.round(sizePx * 0.6)}
          min={0}
          onChange={(v) => setOverlap(v as number)}
          step={0.5}
          value={effectiveOverlap}
        />
        <Slider
          formatValue={(v) => `${v}px`}
          label="--avatar-gap"
          max={12}
          min={0}
          onChange={(v) => setGap(v as number)}
          step={0.5}
          value={effectiveGap}
        />
        <Slider
          formatValue={(v) => `${v}px`}
          label="--avatar-nudge"
          max={20}
          min={0}
          onChange={(v) => setNudge(v as number)}
          step={0.5}
          value={effectiveNudge}
        />
      </div>
      <PlaygroundRow label="topmost">
        <PlaygroundOptions
          label="Topmost avatar"
          onValueChange={setTopmost}
          options={TOPMOST_OPTIONS}
          value={topmost}
        />
      </PlaygroundRow>
      <PlaygroundRow label="max">
        <PlaygroundOptions
          label="Overflow limit"
          onValueChange={setMax}
          options={MAX_OPTIONS}
          value={max}
        />
      </PlaygroundRow>
      <PlaygroundRow label="hover">
        <PlaygroundOptions
          label="Hover effect"
          onValueChange={setHover}
          options={HOVER_OPTIONS}
          value={hover}
        />
        <Button
          disabled={!customized}
          onClick={() => {
            setSizePx(DEFAULT_SIZE)
            setOverlap(null)
            setGap(null)
            setNudge(null)
          }}
          size="sm"
          variant="ghost"
        >
          Reset
        </Button>
      </PlaygroundRow>
    </PlaygroundFigure>
  )
}

const SIZE_PRESETS: readonly { preset: AvatarSize; px: number }[] = [
  { preset: "xs", px: 24 },
  { preset: "sm", px: 28 },
  { preset: "md", px: 32 },
  { preset: "lg", px: 40 },
  { preset: "xl", px: 48 },
]

const LETTER_SCALE = [
  { size: "20px", label: "20px" },
  { size: "24px", label: "24px" },
  { size: "28px", label: "28px" },
  { size: "32px", label: "32px" },
  { size: "40px", label: "40px" },
  { size: "48px", label: "48px" },
] as const

export function AvatarSizesDemo() {
  return (
    <PlaygroundFigure
      code={`<Avatar size="lg" name="Ginevra de' Benci" src="/paintings/avatars/ginevra-de-benci.webp" />

{/* Or size a whole subtree: every avatar inside inherits it. */}
<div className="[--avatar-size:56px]">
  <Avatar name="Raphael Sanzio" status="online" />
</div>`}
    >
      <PlaygroundStage className="flex-col gap-8">
        <div className="flex flex-wrap items-end justify-center gap-6">
          {SIZE_PRESETS.map(({ preset, px }) => (
            <div className="flex flex-col items-center gap-2" key={preset}>
              <div className="flex items-center gap-2">
                <Avatar name={PEOPLE[0].name} size={preset} src={PEOPLE[0].src} />
                <Avatar name={PEOPLE[0].name} size={preset} />
              </div>
              <span className="font-mono text-xs text-muted-foreground">
                {preset} · {px}px
              </span>
            </div>
          ))}
          <div className="flex flex-col items-center gap-2">
            <div className="flex items-center gap-2 [--avatar-size:56px]">
              <Avatar name={PEOPLE[1].name} src={PEOPLE[1].src} status="online" />
              <Avatar name={PEOPLE[1].name} status="away" />
            </div>
            <span className="font-mono text-xs text-muted-foreground">
              inherited 56px
            </span>
          </div>
        </div>
        <div className="flex flex-wrap items-end justify-center gap-4">
          {LETTER_SCALE.map(({ size, label }) => (
            <div className="flex flex-col items-center gap-2" key={size}>
              <div style={{ "--avatar-size": size } as React.CSSProperties}>
                <Avatar color="terracotta" name="Leonardo da Vinci" />
              </div>
              <span className="font-mono text-xs text-muted-foreground">
                {label}
              </span>
            </div>
          ))}
        </div>
      </PlaygroundStage>
    </PlaygroundFigure>
  )
}

export function AvatarFallbacksDemo() {
  return (
    <PlaygroundFigure
      code={`<Avatar name="Ginevra de' Benci" src="/paintings/avatars/ginevra-de-benci.webp" />
<Avatar name="Broken Image" src="/missing.webp" />   {/* falls back to initials */}
<Avatar fallback="LD" aria-label="Leonardo da Vinci" />

<Avatar>
  <AvatarImage alt="Hermann von Wedigh" src="/paintings/avatars/hermann-von-wedigh.webp" />
  <AvatarFallback>HW</AvatarFallback>
</Avatar>`}
    >
      <PlaygroundStage className="flex-col gap-6 [--avatar-size:40px]">
        <div className="flex flex-wrap items-center justify-center gap-3">
          <Avatar name={PEOPLE[0].name} src={PEOPLE[0].src} />
          <Avatar name="Broken Image" src="/this-avatar-does-not-exist.webp" />
          <Avatar aria-label="Leonardo da Vinci" fallback="LD" />
          <Avatar>
            <AvatarImage alt={PEOPLE[2].name} src={PEOPLE[2].src} />
            <AvatarFallback>HW</AvatarFallback>
          </Avatar>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-3">
          {chartPalette.map((color) => (
            <Avatar color={color} key={color} name={color} />
          ))}
          {PEOPLE.slice(0, 6).map((person) => (
            <Avatar key={person.name} name={person.name} />
          ))}
        </div>
      </PlaygroundStage>
    </PlaygroundFigure>
  )
}

const STATUS_POSITIONS: readonly AvatarStatusPosition[] = [
  "top-left",
  "top-right",
  "bottom-left",
  "bottom-right",
]

export function AvatarShapeStatusDemo() {
  return (
    <PlaygroundFigure
      code={`<Avatar name="Ginevra de' Benci" src="/paintings/avatars/ginevra-de-benci.webp" status="online" />
<Avatar name="Raphael Sanzio" src="/paintings/avatars/raphael.webp" shape="square" status="away" />
<Avatar name="Hermann von Wedigh" shape="square" status="busy" />
<Avatar name="Sofonisba Anguissola" status="offline" />

<Avatar name="Ginevra de' Benci" src="/paintings/avatars/ginevra-de-benci.webp" status="online" statusPosition="top-left" />
<Avatar name="Ginevra de' Benci" src="/paintings/avatars/ginevra-de-benci.webp" status="online" statusPosition="top-right" />
<Avatar name="Ginevra de' Benci" src="/paintings/avatars/ginevra-de-benci.webp" status="online" statusPosition="bottom-left" />
<Avatar name="Ginevra de' Benci" src="/paintings/avatars/ginevra-de-benci.webp" status="online" statusPosition="bottom-right" />

<Avatar name="Ginevra de' Benci" src="/paintings/avatars/ginevra-de-benci.webp" status="online" statusShape="circle" />
<Avatar name="Raphael Sanzio" src="/paintings/avatars/raphael.webp" shape="square" status="away" statusShape="square" />
<Avatar name="Hermann von Wedigh" status="busy" statusColor="plum" statusShape="square" />
<Avatar name="Sofonisba Anguissola" src="/paintings/avatars/sofonisba-anguissola.webp" status="online" statusColor="var(--foreground)" />`}
    >
      <PlaygroundStage className="flex-col gap-8 [--avatar-size:40px]">
        <div className="flex flex-wrap items-center justify-center gap-3">
          <Avatar
            name={PEOPLE[0].name}
            shape="circle"
            src={PEOPLE[0].src}
            status="online"
          />
          <Avatar
            name={PEOPLE[1].name}
            shape="square"
            src={PEOPLE[1].src}
            status="away"
          />
          <Avatar name="Hermann von Wedigh" shape="square" status="busy" />
          <Avatar name="Sofonisba Anguissola" status="offline" />
        </div>
        <div className="flex flex-col items-center gap-3">
          <span className="font-mono text-xs text-muted-foreground">
            statusPosition
          </span>
          <div className="flex flex-wrap items-end justify-center gap-4">
            {STATUS_POSITIONS.map((position) => (
              <div className="flex flex-col items-center gap-2" key={position}>
                <Avatar
                  name={PEOPLE[0].name}
                  src={PEOPLE[0].src}
                  status="online"
                  statusPosition={position}
                />
                <span className="font-mono text-xs text-muted-foreground">
                  {position}
                </span>
              </div>
            ))}
          </div>
        </div>
        <div className="flex flex-col items-center gap-3">
          <span className="font-mono text-xs text-muted-foreground">
            statusShape · statusColor
          </span>
          <div className="flex flex-wrap items-end justify-center gap-4">
            <div className="flex flex-col items-center gap-2">
              <Avatar
                name={PEOPLE[0].name}
                src={PEOPLE[0].src}
                status="online"
                statusShape="circle"
              />
              <span className="font-mono text-xs text-muted-foreground">
                circle
              </span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <Avatar
                name={PEOPLE[1].name}
                shape="square"
                src={PEOPLE[1].src}
                status="away"
                statusShape="square"
              />
              <span className="font-mono text-xs text-muted-foreground">
                square
              </span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <Avatar
                name="Hermann von Wedigh"
                status="busy"
                statusColor="plum"
                statusShape="square"
              />
              <span className="font-mono text-xs text-muted-foreground">
                plum
              </span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <Avatar
                name={PEOPLE[3].name}
                src={PEOPLE[3].src}
                status="online"
                statusColor="var(--foreground)"
              />
              <span className="font-mono text-xs text-muted-foreground">
                custom
              </span>
            </div>
          </div>
        </div>
      </PlaygroundStage>
    </PlaygroundFigure>
  )
}

export function AvatarTopmostDemo() {
  return (
    <PlaygroundFigure
      code={`<AvatarStack max={4} size="lg" topmost="right">…</AvatarStack>
<AvatarStack max={4} size="lg" topmost="left">…</AvatarStack>`}
    >
      <div className="grid sm:grid-cols-2">
        {(["right", "left"] as const).map((side) => (
          <div className="flex flex-col gap-4 px-6 py-8" key={side}>
            <span className="w-fit font-mono text-xs text-muted-foreground">
              topmost=&quot;{side}&quot;
            </span>
            <AvatarStack label={`${side} topmost team`} max={4} size="lg" topmost={side}>
              {PEOPLE.map((person) => (
                <Avatar key={person.name} name={person.name} src={person.src} />
              ))}
            </AvatarStack>
            <AvatarStack label={`${side} topmost initials`} max={4} size="lg" topmost={side}>
              {PEOPLE.map((person) => (
                <Avatar key={person.name} name={person.name} />
              ))}
            </AvatarStack>
          </div>
        ))}
      </div>
    </PlaygroundFigure>
  )
}
