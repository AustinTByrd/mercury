"use client"

import * as React from "react"
import type { CSSProperties } from "react"
import { MagnifyingGlassIcon } from "@heroicons/react/16/solid"
import { useTheme } from "@/lib/theme-mode"

import { DocsTable } from "@/components/site/docs-article"
import { useKitSettings } from "@/components/site/kit-settings-provider"
import {
  PlaygroundFigure,
  PlaygroundOptions,
  PlaygroundRow,
  PlaygroundStage,
} from "@/components/site/playground"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Input } from "@/components/ui/input"
import { Slider } from "@/components/ui/slider"
import { Switch } from "@/components/ui/switch"
import { Tabs, TabsItem } from "@/components/ui/tabs"
import { breakpoints } from "@/lib/breakpoints"
import {
  concentricRadius,
  concentricStyle,
  RADIUS_TOKENS,
  useConcentricMinRadius,
  type RadiusToken,
} from "@/lib/concentric-radius"
import { Elevated } from "@/lib/elevated"
import { SurfaceProvider } from "@/lib/surface-context"
import { dropCapClass, typeRamp, type TypeStep } from "@/lib/typography"
import { cn } from "@/lib/utils"

function PreviewWell({
  children,
  className,
}: {
  children: React.ReactNode
  className?: string
}) {
  return (
    <div
      className={cn(
        "overflow-hidden rounded-2xl bg-background text-foreground shadow-surface-3",
        className
      )}
    >
      {children}
    </div>
  )
}

const BACKGROUNDS = [
  { label: "bg-background", className: "bg-background" },
  { label: "bg-card", className: "bg-card" },
  { label: "bg-popover", className: "bg-popover" },
  { label: "bg-secondary", className: "bg-secondary" },
  { label: "bg-muted", className: "bg-muted" },
  { label: "bg-accent", className: "bg-accent" },
  { label: "bg-primary", className: "bg-primary" },
  { label: "bg-destructive", className: "bg-destructive" },
  { label: "bg-success", className: "bg-success" },
  { label: "bg-info", className: "bg-info" },
  { label: "bg-surface-1", className: "bg-surface-1" },
  { label: "bg-surface-3", className: "bg-surface-3" },
  { label: "bg-surface-5", className: "bg-surface-5" },
] as const

const FOREGROUNDS = [
  {
    label: "text-foreground",
    className: "text-foreground",
    sample: "Important copy",
  },
  {
    label: "text-muted-foreground",
    className: "text-muted-foreground",
    sample: "Supporting text",
  },
  {
    label: "text-primary",
    className: "text-primary",
    sample: "Ink emphasis",
  },
  {
    label: "text-destructive",
    className: "text-destructive",
    sample: "Error and danger",
  },
] as const

const BOUNDARIES = [
  {
    label: "--primary",
    className: "bg-primary shadow-surface-2",
  },
  {
    label: "--ring",
    className: "bg-surface-3 ring-3 ring-ring",
  },
  {
    label: "--border",
    className: "border border-border bg-surface-3",
  },
  {
    label: "--input",
    className: "border border-input bg-surface-3",
  },
] as const

export function FoundationsBackgrounds() {
  return (
    <PreviewWell className="p-6">
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
        {BACKGROUNDS.map((token) => (
          <div className="flex min-w-0 flex-col gap-2" key={token.label}>
            <div
              className={cn(
                "h-12 rounded-xl shadow-surface-2",
                token.className
              )}
            />
            <span className="truncate font-mono text-xs text-muted-foreground">
              {token.label}
            </span>
          </div>
        ))}
      </div>
    </PreviewWell>
  )
}

export function FoundationsForegrounds() {
  return (
    <PreviewWell className="flex flex-col gap-3 p-6">
      {FOREGROUNDS.map((token) => (
        <div className="flex items-baseline gap-3" key={token.label}>
          <span className={cn("text-sm font-medium", token.className)}>
            Aa · {token.sample}
          </span>
          <span className="font-mono text-xs text-muted-foreground">
            {token.label}
          </span>
        </div>
      ))}
    </PreviewWell>
  )
}

export function FoundationsAccentBoundaries() {
  return (
    <PreviewWell className="p-6">
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {BOUNDARIES.map((token) => (
          <div className="flex min-w-0 flex-col gap-2" key={token.label}>
            <div className={cn("h-12 rounded-xl", token.className)} />
            <span className="truncate font-mono text-xs text-muted-foreground">
              {token.label}
            </span>
          </div>
        ))}
      </div>
    </PreviewWell>
  )
}

const PALETTE_SWATCH_SPECIMENS = [
  {
    id: "light" as const,
    name: "Light",
    selector: ":root",
    summary: "15.0:1 AAA ink · 6.2:1 AA muted · 5.4:1 AA danger",
    canvas: "#f5f2eb",
    card: "#fdfcf8",
    muted: "#ece8df",
    border: "#ddd7cb",
    input: "#cfc8ba",
    ink: "#1f1d1a",
    mutedInk: "#5f5950",
    primary: "#2b2622",
    primaryFg: "#fbf9f4",
    destructive: "#b43427",
    swatches: [
      { label: "bg", hex: "#f5f2eb" },
      { label: "s-2", hex: "#faf8f3" },
      { label: "card", hex: "#fdfcf8" },
      { label: "muted", hex: "#ece8df" },
      { label: "border", hex: "#ddd7cb" },
      { label: "input", hex: "#cfc8ba" },
      { label: "fg", hex: "#1f1d1a" },
      { label: "muted-fg", hex: "#5f5950" },
      { label: "primary", hex: "#2b2622" },
      { label: "danger", hex: "#b43427" },
    ],
  },
  {
    id: "dark" as const,
    name: "Dark",
    selector: ".dark",
    summary: "15.6:1 AAA ink · 5.8:1 AA muted · warm charcoal",
    canvas: "#1c1918",
    card: "#2c2926",
    muted: "#332f2c",
    border: "#302c29",
    input: "#3b3633",
    ink: "#fef1df",
    mutedInk: "#9a928a",
    primary: "#fef1df",
    primaryFg: "#73574a",
    destructive: "#f06e5c",
    swatches: [
      { label: "bg", hex: "#1c1918" },
      { label: "s-2", hex: "#24211f" },
      { label: "card", hex: "#2c2926" },
      { label: "muted", hex: "#332f2c" },
      { label: "border", hex: "#302c29" },
      { label: "input", hex: "#3b3633" },
      { label: "fg", hex: "#fef1df" },
      { label: "muted-fg", hex: "#9a928a" },
      { label: "primary", hex: "#fef1df" },
      { label: "danger", hex: "#f06e5c" },
    ],
  },
] as const

const PAPER_TOKEN_TABLE: readonly {
  token: string
  lightHex: string
  lightChip?: string
  darkHex: string
  darkChip?: string
  note: string
}[] = [
  {
    token: "--background / --surface-1 / --sidebar",
    lightHex: "#f5f2eb",
    darkHex: "#1c1918",
    note: "Warm unbleached archival paper canvas",
  },
  {
    token: "--surface-2",
    lightHex: "#faf8f3",
    darkHex: "#24211f",
    note: "Soft lifted paper (inputs resting on page)",
  },
  {
    token: "--card / --popover / --surface-3",
    lightHex: "#fdfcf8",
    darkHex: "#2c2926",
    note: "Warm ivory sheet; light surface-4..8 lift to #ffffff",
  },
  {
    token: "--foreground (+ card/popover/secondary/accent/sidebar)",
    lightHex: "#1f1d1a",
    darkHex: "#fef1df",
    note: "15.0:1 AAA on bg · 16.4:1 AAA on card · 8.2:1 AAA at /80",
  },
  {
    token: "--muted-foreground",
    lightHex: "#5f5950",
    darkHex: "#9a928a",
    note: "6.2:1 AA on bg · 6.8:1 AA on card · 5.5:1 AA on muted",
  },
  {
    token: "--secondary / --accent / --sidebar-accent",
    lightHex: "#eae5dc",
    darkHex: "#fef1df1a",
    darkChip: "#332f2c",
    note: "Warm stone wash for pills, and active rows",
  },
  {
    token: "--muted",
    lightHex: "#ece8df",
    darkHex: "#fef1df15",
    darkChip: "#332f2c",
    note: "Filled inputs and selected rows. Sits 20% closer to the background than --secondary / --accent / --sidebar-accent",
  },
  {
    token: "--border / --sidebar-border",
    lightHex: "#ddd7cb",
    darkHex: "#ffffff14",
    darkChip: "#302c29",
    note: "Warm hairline divider across paper and ivory cards",
  },
  {
    token: "--input",
    lightHex: "#cfc8ba",
    darkHex: "#ffffff1f",
    darkChip: "#3b3633",
    note: "Crisper warm stone border for form controls",
  },
  {
    token: "--primary / --ring / --sidebar-primary",
    lightHex: "#2b2622",
    darkHex: "#fef1df",
    note: "13.4:1 AAA on bg · 15.0:1 AAA switch track with white thumb",
  },
  {
    token: "--primary-foreground / --sidebar-primary-foreground",
    lightHex: "#fbf9f4",
    darkHex: "#73574a",
    note: "14.2:1 AAA on primary",
  },
  {
    token: "--button-primary / --button-primary-foreground",
    lightHex: "#221f1c / #fbf9f4",
    lightChip: "#221f1c",
    darkHex: "#f4e2c8 / #3b2a21",
    darkChip: "#f4e2c8",
    note: "15.6:1 AAA tactile sumi primary button",
  },
  {
    token: "--sidebar-ring",
    lightHex: "#5f5950",
    darkHex: "#9a928a",
    note: "6.2:1 AA sidebar focus ring",
  },
  {
    token: "--destructive",
    lightHex: "#b43427",
    darkHex: "oklch(0.704 0.191 22.216)",
    darkChip: "#f06e5c",
    note: "5.4:1 AA on bg · 5.9:1 AA on card · 5.1:1 AA on /10 tint",
  },
  {
    token: "--success",
    lightHex: "#2f6b3a",
    darkHex: "#7fc08a",
    note: "Status green for alerts and confirmations. Pair with /10 wash and /30 border",
  },
  {
    token: "--info",
    lightHex: "#2f5fb3",
    darkHex: "#8db4f2",
    note: "Status blue for notices and review prompts. Pair with /10 wash and /30 border",
  },
  {
    token: "--shadow-color",
    lightHex: "rgb(31 29 26 / 0.08)",
    lightChip: "#1f1d1a",
    darkHex: "rgba(0, 0, 0, 0.18)",
    darkChip: "#000000",
    note: "Warm sumi-tinted elevation shadows in light mode",
  },
  {
    token: "--hover / --hover-light / --active / --selected",
    lightHex: "8% / 4% / 12% / 16% of fg",
    lightChip: "#1f1d1a",
    darkHex: "8% / 4% / 14% / 22% of fg",
    darkChip: "#fef1df",
    note: "Derived from --foreground and --background",
  },
  {
    token: "--chart-1 … --chart-5",
    lightHex: "#2b2622 #4a6741 #3e568a #8f5a38 #6f685e",
    lightChip: "#4a6741",
    darkHex: "#fef1df #8fa876 #8b8de8 #9a928a #b89a8a",
    darkChip: "#8fa876",
    note: "Mineral pigments, all ≥ 4.9:1 AA on paper and cards",
  },
]

function SwatchDot({ color }: { color: string }) {
  return (
    <span
      aria-hidden="true"
      className="inline-block size-3 shrink-0 rounded-full border border-foreground/20"
      style={{ backgroundColor: color }}
    />
  )
}

export function FoundationsPaperSwatches() {
  return (
    <PreviewWell className="p-5">
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {PALETTE_SWATCH_SPECIMENS.map((spec) => (
          <div
            className="flex min-w-0 flex-col gap-3 rounded-xl border border-border bg-surface-3 p-4"
            key={spec.id}
          >
            <div className="flex items-baseline justify-between gap-2">
              <span className="text-sm font-medium text-foreground">
                {spec.name}
              </span>
              <code className="font-mono text-xs text-muted-foreground">
                {spec.selector}
              </code>
            </div>

            <div
              className="flex flex-col gap-2.5 rounded-lg border p-3.5"
              style={{
                backgroundColor: spec.canvas,
                borderColor: spec.border,
                color: spec.ink,
              }}
            >
              <div
                className="flex flex-col gap-2 rounded-md border p-3"
                style={{
                  backgroundColor: spec.card,
                  borderColor: spec.border,
                }}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-display text-base leading-tight">
                    Paper and ink
                  </span>
                  <span
                    className="rounded-full px-2 py-0.5 text-[11px] font-medium"
                    style={{
                      backgroundColor: spec.primary,
                      color: spec.primaryFg,
                    }}
                  >
                    Primary
                  </span>
                </div>
                <p className="text-xs leading-relaxed" style={{ color: spec.mutedInk }}>
                  Quiet surfaces let headings, controls, and hairlines stay calm
                  across long reading sessions.
                </p>
                <div className="flex items-center gap-2 pt-0.5">
                  <span
                    className="rounded-xs px-2 py-0.5 text-[11px] font-medium"
                    style={{
                      backgroundColor: spec.muted,
                      color: spec.ink,
                    }}
                  >
                    Muted fill
                  </span>
                  <span
                    className="rounded-xs border px-2 py-0.5 text-[11px]"
                    style={{
                      borderColor: spec.input,
                      color: spec.mutedInk,
                    }}
                  >
                    Input edge
                  </span>
                  <span
                    className="ml-auto text-[11px] font-medium"
                    style={{ color: spec.destructive }}
                  >
                    Error
                  </span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-5 gap-1.5">
              {spec.swatches.map((swatch) => (
                <div className="flex min-w-0 flex-col gap-1" key={swatch.label}>
                  <div
                    className="h-6 rounded-xs border border-foreground/15"
                    style={{ backgroundColor: swatch.hex }}
                    title={`${swatch.label}: ${swatch.hex}`}
                  />
                  <span className="truncate font-mono text-[10px] text-muted-foreground">
                    {swatch.label}
                  </span>
                </div>
              ))}
            </div>

            <p className="font-mono text-xs text-muted-foreground">
              {spec.summary}
            </p>
          </div>
        ))}
      </div>
    </PreviewWell>
  )
}

export function FoundationsPaperPreview() {
  const { update } = useKitSettings()
  const { resolvedTheme } = useTheme()
  const [mounted, setMounted] = React.useState(false)
  const [tab, setTab] = React.useState(0)
  const [notify, setNotify] = React.useState(true)
  const [drafts, setDrafts] = React.useState(true)
  const [query, setQuery] = React.useState("")

  React.useEffect(() => {
    setMounted(true)
  }, [])

  const activeMode = mounted && resolvedTheme === "dark" ? "dark" : "light"

  return (
    <PlaygroundFigure>
      <PlaygroundStage className="p-0">
        <div className="w-full bg-background p-6 text-foreground transition-colors duration-(--duration-fast) ease-(--ease-standard)">
          <SurfaceProvider value={1}>
            <div className="flex flex-col gap-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-medium text-muted-foreground">
                  {activeMode === "dark"
                    ? "Dark mode (.dark — warm charcoal & cream)"
                    : "Light mode (:root — warm paper & sumi ink)"}
                </span>
                <div className="flex items-center gap-1.5">
                  <Badge>Neutral</Badge>
                  <Badge color="sage">AAA ink</Badge>
                </div>
              </div>

              <Elevated className="flex flex-col gap-5 p-5" offset={2} shadowLevel={2}>
                <div className="flex flex-wrap items-start justify-between gap-3 border-b border-border pb-4">
                  <div className="flex flex-col gap-1">
                    <h4 className="font-display text-xl text-foreground">
                      Release notes
                    </h4>
                    <p className="text-sm text-muted-foreground">
                      Warm archival paper surfaces with sumi charcoal ink and
                      AA-verified muted text in light mode.
                    </p>
                  </div>
                  <Tabs onSelect={setTab} selectedIndex={tab} size="sm">
                    <TabsItem index={0} label="Overview" />
                    <TabsItem index={1} label="Tokens" />
                    <TabsItem index={2} label="Checks" />
                  </Tabs>
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <Input
                    aria-label="Filter tokens"
                    onChange={(event) => setQuery(event.currentTarget.value)}
                    placeholder="Filter tokens..."
                    start={<MagnifyingGlassIcon />}
                    type="search"
                    value={query}
                  />
                  <Input
                    aria-label="Default surface token"
                    defaultValue="--background: #f5f2eb"
                    readOnly
                    variant="filled"
                  />
                </div>

                <div className="flex flex-col gap-1 rounded-lg bg-muted/60 px-3 py-1.5">
                  <Switch
                    checked={notify}
                    label="Email me when a release ships"
                    onToggle={() => setNotify((value) => !value)}
                  />
                  <label className="flex cursor-pointer items-center gap-2.5 px-1 py-1.5 text-sm text-foreground select-none">
                    <Checkbox
                      checked={drafts}
                      onCheckedChange={setDrafts}
                    />
                    <span>Include draft notes</span>
                  </label>
                </div>

                <div className="flex flex-wrap items-center gap-2 pt-1">
                  <Button variant="primary">Publish release</Button>
                  <Button variant="default">Save draft</Button>
                  <Button variant="outlined">Compare</Button>
                  <Button variant="ghost">Reset</Button>
                  <Button variant="destructive">Discard</Button>
                </div>
              </Elevated>
            </div>
          </SurfaceProvider>
        </div>
      </PlaygroundStage>

      <PlaygroundRow label="Theme">
        <PlaygroundOptions
          label="Preview theme mode"
          onValueChange={(next) => update("theme", next)}
          options={[
            { value: "light", label: "Light" },
            { value: "dark", label: "Dark" },
          ]}
          value={activeMode}
        />
      </PlaygroundRow>
    </PlaygroundFigure>
  )
}

export function FoundationsPaperTokens() {
  return (
    <DocsTable
      headers={["Token", "Light", "Dark", "Contrast & role"]}
      rows={PAPER_TOKEN_TABLE.map((row) => [
        <code className="font-mono text-xs text-foreground" key="token">
          {row.token}
        </code>,
        <span
          className="inline-flex items-center gap-1.5 font-mono text-xs text-foreground"
          key="light"
        >
          <SwatchDot color={row.lightChip ?? row.lightHex} />
          <span>{row.lightHex}</span>
        </span>,
        <span
          className="inline-flex items-center gap-1.5 font-mono text-xs"
          key="dark"
        >
          <SwatchDot color={row.darkChip ?? row.darkHex} />
          <span>{row.darkHex}</span>
        </span>,
        <span className="text-xs text-muted-foreground" key="note">
          {row.note}
        </span>,
      ])}
    />
  )
}

const RADIUS_STEPS = [
  { label: "xs", className: "rounded-xs", size: "8px" },
  { label: "sm", className: "rounded-sm", size: "10px" },
  { label: "md", className: "rounded-md", size: "12px" },
  { label: "lg", className: "rounded-lg", size: "14px" },
  { label: "xl", className: "rounded-xl", size: "16px" },
  { label: "2xl", className: "rounded-2xl", size: "20px" },
] as const

function remPx(rem: string) {
  return Math.round(parseFloat(rem) * 16)
}

export function FoundationsTypeRamp() {
  return (
    <PreviewWell className="flex flex-col gap-4 p-6">
      {(Object.entries(typeRamp) as [TypeStep, (typeof typeRamp)[TypeStep]][]).map(
        ([name, step]) => (
          <div
            className="grid grid-cols-[4rem_1fr] items-baseline gap-x-4 gap-y-0.5 sm:grid-cols-[4rem_1fr_auto]"
            key={name}
          >
            <span className="font-mono text-xs text-muted-foreground">{name}</span>
            <p
              className={cn(
                "min-w-0 truncate",
                step.display ? "font-display" : "font-normal",
                step.className
              )}
            >
              The quick brown fox
            </p>
            <span className="col-start-2 text-sm text-muted-foreground">
              {step.role}
            </span>
            <span className="hidden font-mono text-xs text-muted-foreground tabular-nums sm:col-start-3 sm:row-span-2 sm:row-start-1 sm:block sm:self-center">
              {remPx(step.size)} / {remPx(step.lineHeight)}
            </span>
          </div>
        )
      )}
    </PreviewWell>
  )
}

export function FoundationsProse() {
  return (
    <PreviewWell className="p-6">
      <div className="prose">
        <h2>A section title</h2>
        <p>
          Body copy sits on the base step, inside a 65 character measure.
          Titles use Geist Serif.
        </p>
        <p>
          A second paragraph follows, with a <a href="#prose">link</a> and{" "}
          <strong>medium emphasis</strong>.
        </p>
        <ul>
          <li>Lists use the same measure.</li>
          <li>Items stay one idea each.</li>
        </ul>
      </div>
    </PreviewWell>
  )
}

export function FoundationsDropCap() {
  const [lines, setLines] = React.useState(2)
  const code =
    lines === 2
      ? `<p className="drop-cap">Once the page settles…</p>`
      : lines === 3 || lines === 4
        ? `<p className="drop-cap-${lines}">Once the page settles…</p>`
        : `<p className="drop-cap" style={{ "--drop-cap-lines": ${lines} } as React.CSSProperties}>
  Once the page settles…
</p>`

  return (
    <PlaygroundFigure code={code}>
      <PlaygroundStage className="items-stretch justify-start">
        <div
          className={cn("prose w-full", dropCapClass())}
          style={{ "--drop-cap-lines": lines } as CSSProperties}
        >
          <p>
            Once the page settles, the opening letter sinks in Geist Serif so
            the paragraph reads like a chapter start. Drag the slider below to
            change how many body lines tall the cap is — default is two, and
            you can take it as high as five. The measure stays on the prose
            step, so the sunk letter keeps its proportions against the text
            beside it while the rest of the copy wraps underneath. Later lines
            keep flowing at the base size with no extra emphasis, which is how
            a long opening stays readable when the cap is tall. Use this when a
            section needs a clear beginning without turning the whole block
            into a display title.
          </p>
        </div>
      </PlaygroundStage>
      <PlaygroundRow>
        <Slider
          className="w-full min-w-0"
          label="2"
          max={5}
          min={2}
          size="default"
          step={1}
          value={lines}
          onChange={(value) => {
            if (typeof value === "number") setLines(value)
          }}
        />
      </PlaygroundRow>
    </PlaygroundFigure>
  )
}

/** Studio Display default UI resolution — windows scale against this canvas. */
const DISPLAY_CSS_WIDTH = 2560

/**
 * Screen overlay inset for `public/docs/studio-display.png` (1024×787).
 * Wallpaper is baked into the asset; this only positions menu/windows/dock.
 */
const SCREEN_INSET = {
  left: "2.246%",
  top: "2.922%",
  right: "2.246%",
  bottom: "27.192%",
} as const

type BreakpointName = keyof typeof breakpoints

const BREAKPOINT_STEPS = Object.entries(breakpoints) as [
  BreakpointName,
  (typeof breakpoints)[BreakpointName],
][]

const DOCK_ICONS = [
  { from: "#64d2ff", to: "#0a84ff" },
  { from: "#5e5ce6", to: "#bf5af2" },
  { from: "#30d158", to: "#248a3d" },
  { from: "#ffd60a", to: "#ff9f0a" },
  { from: "#ff6482", to: "#ff375f" },
  { from: "#ac8e68", to: "#8e8e93" },
] as const

function MacTrafficLights() {
  return (
    <div className="flex items-center gap-[3px]">
      <span className="size-[5px] rounded-full bg-[#ff5f57] shadow-[inset_0_0_0_0.5px_rgb(0_0_0/22%)]" />
      <span className="size-[5px] rounded-full bg-[#febc2e] shadow-[inset_0_0_0_0.5px_rgb(0_0_0/22%)]" />
      <span className="size-[5px] rounded-full bg-[#28c840] shadow-[inset_0_0_0_0.5px_rgb(0_0_0/22%)]" />
    </div>
  )
}

type WindowOffset = { x: number; y: number }

const INITIAL_WINDOW_OFFSETS = Object.fromEntries(
  BREAKPOINT_STEPS.map(([name]) => [name, { x: 0, y: 0 }])
) as Record<BreakpointName, WindowOffset>

export function FoundationsBreakpoints() {
  const [active, setActive] = React.useState<BreakpointName | null>(null)
  const [offsets, setOffsets] = React.useState(INITIAL_WINDOW_OFFSETS)
  const [stack, setStack] = React.useState<BreakpointName[]>(() =>
    [...BREAKPOINT_STEPS].reverse().map(([name]) => name)
  )
  const desktopRef = React.useRef<HTMLDivElement>(null)
  const dragRef = React.useRef<{
    name: BreakpointName
    pointerId: number
    startX: number
    startY: number
    originX: number
    originY: number
  } | null>(null)
  const [dragging, setDragging] = React.useState<BreakpointName | null>(null)
  const windows = [...BREAKPOINT_STEPS].reverse()

  const bringToFront = React.useCallback((name: BreakpointName) => {
    setStack((prev) => [...prev.filter((item) => item !== name), name])
  }, [])

  const onTitlePointerDown = (
    event: React.PointerEvent<HTMLDivElement>,
    name: BreakpointName
  ) => {
    if (event.button !== 0) return
    event.preventDefault()
    event.currentTarget.setPointerCapture(event.pointerId)
    const offset = offsets[name]
    dragRef.current = {
      name,
      pointerId: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      originX: offset.x,
      originY: offset.y,
    }
    setDragging(name)
    setActive(name)
    bringToFront(name)
  }

  const onTitlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current
    if (!drag || drag.pointerId !== event.pointerId) return
    const desktop = desktopRef.current
    if (!desktop) return

    const nextX = drag.originX + (event.clientX - drag.startX)
    const nextY = drag.originY + (event.clientY - drag.startY)
    const bounds = desktop.getBoundingClientRect()
    // Keep the title bar reachable inside the desktop (below menu, above dock).
    const maxX = bounds.width * 0.42
    const maxY = bounds.height * 0.28
    setOffsets((prev) => ({
      ...prev,
      [drag.name]: {
        x: Math.min(maxX, Math.max(-maxX, nextX)),
        y: Math.min(maxY, Math.max(-maxY, nextY)),
      },
    }))
  }

  const endDrag = (event: React.PointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current
    if (!drag || drag.pointerId !== event.pointerId) return
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId)
    }
    dragRef.current = null
    setDragging(null)
  }

  return (
    <PlaygroundFigure>
      <div className="flex flex-col gap-6 p-4 sm:p-8">
        <div className="relative w-full">
          {/* eslint-disable-next-line @next/next/no-img-element -- local docs asset */}
          <img
            alt="Apple Studio Display"
            className="relative z-0 w-full select-none"
            draggable={false}
            src="/docs/studio-display.png?v=3"
          />

          <div
            aria-hidden="true"
            className="absolute z-10 overflow-hidden"
            ref={desktopRef}
            style={SCREEN_INSET}
          >
            {/* Menu bar */}
            <div className="absolute inset-x-0 top-0 z-30 flex h-[5.2%] items-center justify-between bg-[rgb(255_255_255/55%)] px-[1.5%] text-[rgb(0_0_0/85%)] shadow-[inset_0_-0.5px_0_rgb(0_0_0/14%)] backdrop-blur-[8px]">
              <div className="flex items-center gap-[0.6em] font-['SF_Pro_Text',ui-sans-serif,system-ui,sans-serif] text-[7px] font-medium leading-none tracking-[-0.01em]">
                <span className="text-[8.5px] leading-none"></span>
                <span className="font-semibold">Finder</span>
                <span>File</span>
                <span>Edit</span>
                <span>View</span>
                <span>Go</span>
              </div>
              <div className="flex items-center gap-[0.55em] font-['SF_Pro_Text',ui-sans-serif,system-ui,sans-serif] text-[7px] font-medium leading-none tabular-nums">
                <span>Mon 3:41</span>
              </div>
            </div>

            {/* Windows */}
            {windows.map(([name, step]) => {
              const widthPct = (step.px / DISPLAY_CSS_WIDTH) * 100
              const isActive = active === name
              const dimmed = active !== null && !isActive
              const offset = offsets[name]
              const zIndex = stack.indexOf(name) + 1
              return (
                <div
                  className={cn(
                    "absolute top-[51%] left-1/2 flex flex-col overflow-hidden rounded-[7px] bg-[#ffffff] transition-[opacity,box-shadow] duration-(--duration-standard) ease-(--ease-enter)",
                    isActive
                      ? "shadow-[0_22px_48px_rgb(0_0_0/48%),0_0_0_0.5px_rgb(0_0_0/30%)]"
                      : "shadow-[0_12px_32px_rgb(0_0_0/36%),0_0_0_0.5px_rgb(0_0_0/22%)]",
                    dimmed && "opacity-40",
                    dragging === name && "transition-none"
                  )}
                  key={name}
                  onMouseEnter={() => {
                    if (!dragging) setActive(name)
                  }}
                  onMouseLeave={() => {
                    if (!dragging) setActive(null)
                  }}
                  style={{
                    width: `${widthPct}%`,
                    aspectRatio: "4 / 3",
                    zIndex,
                    transform: `translate(calc(-50% + ${offset.x}px), calc(-50% + ${offset.y}px))`,
                  }}
                >
                  <div
                    className="relative flex h-[15px] shrink-0 cursor-default items-center bg-linear-to-b from-[#f6f6f6] to-[#ececec] px-[7px] shadow-[inset_0_1px_0_rgb(255_255_255/80%),inset_0_-0.5px_0_rgb(0_0_0/10%)]"
                    onPointerCancel={endDrag}
                    onPointerDown={(event) => onTitlePointerDown(event, name)}
                    onPointerMove={onTitlePointerMove}
                    onPointerUp={endDrag}
                  >
                    <MacTrafficLights />
                    <span className="pointer-events-none absolute inset-x-0 text-center font-['SF_Pro_Text',ui-sans-serif,system-ui,sans-serif] text-[7px] font-medium tracking-[-0.01em] text-[rgb(0_0_0/52%)]">
                      {name}
                    </span>
                  </div>
                  <div className="min-h-0 flex-1 bg-[#fafafa]" />
                </div>
              )
            })}

            {/* Dock */}
            <div className="absolute bottom-[1.8%] left-1/2 z-30 flex h-[8%] -translate-x-1/2 items-end gap-[4px] rounded-[12px] bg-[rgb(255_255_255/22%)] px-[6px] py-[4px] shadow-[inset_0_0_0_0.5px_rgb(255_255_255/55%),0_10px_24px_rgb(0_0_0/30%)] backdrop-blur-[10px]">
              {DOCK_ICONS.map((icon) => (
                <span
                  className="aspect-square h-full rounded-[22%] shadow-[inset_0_0.5px_0_rgb(255_255_255/65%),0_1px_2px_rgb(0_0_0/28%)]"
                  key={icon.from}
                  style={{
                    backgroundImage: `linear-gradient(180deg, ${icon.from}, ${icon.to})`,
                  }}
                />
              ))}
            </div>
          </div>
        </div>

        <p className="text-center text-xs text-muted-foreground">
          Window widths on a Studio Display at 2560×1440
        </p>

        <ul className="flex flex-col gap-3">
          {BREAKPOINT_STEPS.map(([name, step]) => {
            const isActive = active === name
            return (
              <li key={name}>
                <button
                  className={cn(
                    "grid w-full grid-cols-[2.5rem_1fr] items-center gap-x-3 gap-y-1 rounded-sm text-left transition-colors duration-(--duration-standard) ease-(--ease-enter)",
                    isActive ? "text-foreground" : "text-muted-foreground hover:text-foreground"
                  )}
                  onBlur={() => setActive(null)}
                  onFocus={() => setActive(name)}
                  onMouseEnter={() => setActive(name)}
                  onMouseLeave={() => setActive(null)}
                  type="button"
                >
                  <span className="font-mono text-xs">{name}</span>
                  <span
                    className={cn(
                      "h-1.5 overflow-hidden rounded-full bg-foreground/10 transition-opacity duration-(--duration-standard)",
                      active !== null && !isActive && "opacity-40"
                    )}
                  >
                    <span
                      className={cn(
                        "block h-1.5 rounded-full transition-[width,background-color] duration-(--duration-standard)",
                        isActive ? "bg-foreground/55" : "bg-foreground/30"
                      )}
                      style={{
                        width: `${(step.px / DISPLAY_CSS_WIDTH) * 100}%`,
                      }}
                    />
                  </span>
                  <span className="col-start-2 text-sm">
                    {step.rem} · {step.px}px. {step.role}
                  </span>
                </button>
              </li>
            )
          })}
        </ul>
      </div>
    </PlaygroundFigure>
  )
}

export function FoundationsSpacing({
  steps,
}: {
  steps: readonly number[]
}) {
  return (
    <PreviewWell className="flex flex-wrap items-end gap-4 p-6">
      {steps.map((px) => (
        <div className="flex flex-col items-center gap-2" key={px}>
          <div
            className="bg-foreground/20"
            style={{ width: px, height: px }}
          />
          <span className="font-mono text-xs text-muted-foreground">{px}</span>
        </div>
      ))}
    </PreviewWell>
  )
}

export function FoundationsRadius() {
  return (
    <PreviewWell className="flex flex-wrap items-end gap-4 p-6">
      {RADIUS_STEPS.map((step) => (
        <div className="flex flex-col items-center gap-2" key={step.label}>
          <div
            className={cn(
              "size-14 bg-secondary shadow-surface-2",
              step.className
            )}
          />
          <span className="font-mono text-xs text-muted-foreground">
            {step.label} · {step.size}
          </span>
        </div>
      ))}
    </PreviewWell>
  )
}

const CONCENTRIC_CONTEXTS = [
  { value: "card", label: "Card" },
  { value: "input", label: "Input" },
  { value: "media", label: "Media" },
  { value: "popover", label: "Popover" },
] as const

type ConcentricContext = (typeof CONCENTRIC_CONTEXTS)[number]["value"]

// The --radius-* ladder in app/globals.css as offsets from --radius. Token
// px move with the kit's Radius setting, so these are not fixed values.
const RADIUS_OFFSETS: Record<RadiusToken, number> = {
  xs: -6,
  sm: -4,
  md: -2,
  lg: 0,
  xl: 2,
  "2xl": 6,
  "3xl": 10,
}

const CONCENTRIC_TOKEN_PRESETS: readonly RadiusToken[] = [
  "lg",
  "xl",
  "2xl",
  "3xl",
]

function radiusUtilityFor(px: number, floor: number): string {
  const token = (Object.keys(RADIUS_OFFSETS) as RadiusToken[]).find(
    (t) => floor + RADIUS_OFFSETS[t] === px
  )
  return token
    ? RADIUS_TOKENS[token].className
    : `concentric-radius-[${px}px]`
}

function paddingUtilityFor(px: number): string {
  if (px % 2 === 0) return `concentric-p-${px / 4}`
  return `concentric-p-[${px}px]`
}

function ConcentricSpecimen({
  mode,
  context,
  outer,
  padding,
  floor,
}: {
  mode: "naive" | "concentric"
  context: ConcentricContext
  outer: number
  padding: number
  floor: number
}) {
  const isConcentric = mode === "concentric"
  const inner = isConcentric
    ? concentricRadius(outer, padding, 0, floor)
    : outer
  const outerStyle: CSSProperties = isConcentric
    ? concentricStyle({ radius: outer, padding, applyPadding: true })
    : ({
        "--demo-naive-radius": `${outer}px`,
        borderRadius: `${outer}px`,
        padding: `${padding}px`,
      } as CSSProperties)
  const innerStyle: CSSProperties | undefined = isConcentric
    ? undefined
    : { borderRadius: `${outer}px` }
  const controlRadiusClass = isConcentric
    ? "rounded-concentric"
    : "rounded-[length:var(--demo-naive-radius)]"

  return (
    <div className="flex min-w-0 flex-col gap-2.5">
      <div className="flex flex-col gap-2">
        <span
          className={cn(
            "text-xs font-medium",
            isConcentric ? "text-foreground" : "text-muted-foreground"
          )}
        >
          {isConcentric ? "Concentric" : "Naive (matching)"}
        </span>
        <span className="font-mono text-xs text-muted-foreground tabular-nums">
          {isConcentric
            ? `min(${outer}, max(${floor}, ${outer} − ${padding})) = ${inner}px`
            : `inner = ${outer}px`}
        </span>
      </div>

      <div
        className="w-full bg-surface-3 shadow-surface-3 transition-[border-radius,padding] duration-(--duration-instant) ease-(--ease-standard)"
        data-concentric-demo={`${mode}-outer`}
        style={outerStyle}
      >
        {context === "card" ? (
          <div
            className={cn(
              "flex min-h-32 flex-col justify-between gap-4 border border-border/70 bg-muted/80 p-4",
              isConcentric && "rounded-concentric"
            )}
            data-concentric-demo={`${mode}-inner`}
            style={innerStyle}
          >
            <div className="flex items-center justify-between gap-2">
              <span className="text-sm font-medium text-foreground">
                Nested panel
              </span>
              <span
                aria-hidden="true"
                className={cn(
                  "size-2 rounded-full",
                  isConcentric ? "bg-primary" : "bg-muted-foreground/40"
                )}
              />
            </div>
            <p className="font-mono text-xs text-muted-foreground tabular-nums">
              {isConcentric
                ? inner === 0
                  ? "Clamped to 0px when padding ≥ outer."
                  : `Even ${padding}px band around every corner.`
                : "Corner gap thins along the 45° diagonal."}
            </p>
          </div>
        ) : context === "input" ? (
          <div className="flex flex-col gap-2">
            <Input
              aria-label={isConcentric ? "Concentric input" : "Naive input"}
              className={controlRadiusClass}
              defaultValue="mercury.dev"
              readOnly
            />
            <div className="flex items-center justify-end gap-2">
              <Button
                className={controlRadiusClass}
                size="sm"
                variant="primary"
              >
                Save
              </Button>
            </div>
          </div>
        ) : context === "media" ? (
          <div className="flex flex-col gap-2.5">
            <div
              className={cn(
                "overflow-hidden border border-border/60 bg-muted",
                isConcentric && "rounded-concentric"
              )}
              data-concentric-demo={`${mode}-inner`}
              style={innerStyle}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                alt="The Harvesters by Pieter Bruegel the Elder"
                className="aspect-[16/10] w-full object-cover"
                decoding="async"
                loading="lazy"
                src="/paintings/the-harvesters-thumb.webp"
              />
            </div>
            <div className="flex items-center justify-between px-1 text-xs text-muted-foreground">
              <span className="font-medium text-foreground">The Harvesters</span>
              <span className="font-mono tabular-nums">{inner}px</span>
            </div>
          </div>
        ) : (
          <div className="flex flex-col gap-0.5">
            <div
              className={cn(
                "flex items-center justify-between bg-hover px-2.5 py-1.5 text-sm font-medium text-foreground",
                isConcentric && "rounded-concentric"
              )}
              data-concentric-demo={`${mode}-inner`}
              style={innerStyle}
            >
              <span>Duplicate</span>
              <span className="font-mono text-xs text-muted-foreground">⌘D</span>
            </div>
            <div
              className={cn(
                "flex items-center justify-between px-2.5 py-1.5 text-sm text-muted-foreground",
                isConcentric && "rounded-concentric"
              )}
              style={innerStyle}
            >
              <span>Move to archive</span>
              <span className="font-mono text-xs">⌘E</span>
            </div>
            <div
              className={cn(
                "flex items-center justify-between px-2.5 py-1.5 text-sm text-destructive",
                isConcentric && "rounded-concentric"
              )}
              style={innerStyle}
            >
              <span>Delete</span>
              <span className="font-mono text-xs">⌫</span>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export function FoundationsConcentricRadius() {
  const [outer, setOuter] = React.useState(22)
  const [padding, setPadding] = React.useState(10)
  const [context, setContext] = React.useState<ConcentricContext>("card")
  const floor = useConcentricMinRadius()

  const radiusClass = radiusUtilityFor(outer, floor)
  const paddingClass = paddingUtilityFor(padding)
  const presets = CONCENTRIC_TOKEN_PRESETS.map((token) => {
    const px = floor + RADIUS_OFFSETS[token]
    return { value: token, px, label: `${token} · ${px}` }
  })
  const matchedPreset = presets.find((p) => p.px === outer)

  const code =
    context === "card"
      ? `<div className="${radiusClass} ${paddingClass} bg-surface-3 shadow-surface-3">
  <div className="rounded-concentric bg-muted p-4">Nested panel</div>
</div>`
      : context === "input"
        ? `<div className="${radiusClass} ${paddingClass} bg-surface-3 shadow-surface-3">
  <Input className="rounded-concentric" placeholder="mercury.dev" />
</div>`
        : context === "media"
          ? `<div className="${radiusClass} ${paddingClass} bg-surface-3 shadow-surface-3">
  <img className="rounded-concentric w-full object-cover" src="/paintings/the-harvesters.webp" alt="The Harvesters by Pieter Bruegel the Elder" />
</div>`
          : `<div className="${radiusClass} ${paddingClass} bg-surface-3 shadow-surface-3">
  <button className="rounded-concentric px-2.5 py-1.5 hover:bg-hover">Duplicate</button>
</div>`

  return (
    <PlaygroundFigure code={code}>
      <PlaygroundStage className="items-stretch justify-start bg-surface-1/60">
        <div className="grid w-full gap-6 sm:grid-cols-2">
          <ConcentricSpecimen
            context={context}
            floor={floor}
            mode="naive"
            outer={outer}
            padding={padding}
          />
          <ConcentricSpecimen
            context={context}
            floor={floor}
            mode="concentric"
            outer={outer}
            padding={padding}
          />
        </div>
      </PlaygroundStage>
      <div className="grid gap-3 border-t border-border p-3 sm:grid-cols-2">
        <Slider
          formatValue={(v) => `${v}px`}
          label="Outer radius"
          max={36}
          min={0}
          onChange={(v) => {
            if (typeof v === "number") setOuter(v)
          }}
          step={1}
          value={outer}
          variant="scrubber"
        />
        <Slider
          formatValue={(v) => `${v}px`}
          label="Padding"
          max={28}
          min={0}
          onChange={(v) => {
            if (typeof v === "number") setPadding(v)
          }}
          step={1}
          value={padding}
          variant="scrubber"
        />
      </div>
      <PlaygroundRow label="Token">
        <div className="flex min-w-0 flex-1 flex-wrap gap-1">
          {presets.map((preset) => {
            const active = matchedPreset?.value === preset.value
            return (
              <button
                aria-pressed={active}
                className={cn(
                  "flex-1 cursor-pointer rounded-sm px-2.5 py-1 font-mono text-xs transition-colors duration-(--duration-instant)",
                  active
                    ? "bg-secondary font-medium text-foreground shadow-surface-1"
                    : "text-muted-foreground hover:bg-hover hover:text-foreground"
                )}
                key={preset.value}
                onClick={() => setOuter(preset.px)}
                type="button"
              >
                {preset.label}
              </button>
            )
          })}
        </div>
      </PlaygroundRow>
      <PlaygroundRow label="Surface">
        <PlaygroundOptions
          label="Surface context"
          onValueChange={setContext}
          options={CONCENTRIC_CONTEXTS}
          value={context}
        />
      </PlaygroundRow>
    </PlaygroundFigure>
  )
}

const FOCUS_CODE = `<MercuryProvider focusStyle="match-hover">
  {/* default: focus looks like hover */}
</MercuryProvider>

<MercuryProvider focusStyle="ring">
  {/* classic keyboard ring */}
</MercuryProvider>`

export function FoundationsFocus() {
  return (
    <PlaygroundFigure code={FOCUS_CODE}>
      <PlaygroundStage>
        <span className="inline-flex h-8 items-center rounded-sm border border-border bg-background px-2.5 text-sm font-medium">
          Rest
        </span>
        <span className="relative isolate inline-flex h-8 items-center rounded-sm border border-transparent bg-background px-2.5 text-sm font-medium before:pointer-events-none before:absolute before:inset-0 before:rounded-[inherit] before:bg-hover before:opacity-100">
          <span className="relative z-[1]">Focus (match hover)</span>
        </span>
        <span className="inline-flex h-8 items-center rounded-sm border border-ring bg-background px-2.5 text-sm font-medium outline-none ring-3 ring-ring/50">
          Focus (ring)
        </span>
      </PlaygroundStage>
    </PlaygroundFigure>
  )
}
