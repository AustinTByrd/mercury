"use client"

import * as React from "react"
import {
  BellIcon,
  CheckCircleIcon,
  ExclamationCircleIcon,
  ExclamationTriangleIcon,
  PlayIcon,
  SpeakerWaveIcon,
  SpeakerXMarkIcon,
} from "@heroicons/react/16/solid"

import { PlaygroundFigure, PlaygroundStage } from "@/components/site/playground"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Slider } from "@/components/ui/slider"
import { Switch } from "@/components/ui/switch"
import { Tabs, TabsItem } from "@/components/ui/tabs"
import { Toaster, ToastProvider, toast } from "@/components/ui/toast"
import {
  SOUND_THEMES,
  sound,
  useHold,
  useSound,
  useSoundSettings,
  type SoundCue,
  type SoundEmphasis,
} from "@/lib/sound"

const AUDITION_CODE = `import { SoundProvider, sound, useHold, useSound, useSoundSettings } from "@/lib/sound"

function Toolbar() {
  const { enabled, toggle } = useSoundSettings()
  const done = useSound("success", { emphasis: "strong" })
  const busy = useHold("loading")

  return (
    <>
      <button onClick={toggle}>{enabled ? "Mute" : "Enable sound"}</button>
      <button {...sound("tap")} onClick={() => done()}>Publish</button>
      <button onPointerDown={() => busy.start()} onPointerUp={busy.release}>
        Hold loading
      </button>
    </>
  )
}`

const COMPONENTS_CODE = `import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog"
import { Switch } from "@/components/ui/switch"
import { Tabs, TabsItem } from "@/components/ui/tabs"
import { toast } from "@/components/ui/toast"

// Components emit semantic cues automatically once SoundProvider is enabled.
// When @mercury/sound is not installed or off, they stay zero-cost and silent.
<Button variant="primary">Publish</Button>
<Button sound={false} variant="ghost">Silent button</Button>
<Switch checked={checked} label="Notifications" onToggle={() => setChecked(!checked)} />`

const AUDITION_CUES: {
  cue: Exclude<SoundCue, "type" | "loading">
  job: string
}[] = [
  { cue: "tap", job: "Buttons and links" },
  { cue: "toggle", job: "Switches and checkboxes" },
  { cue: "select", job: "Tabs, radios, menus, lists" },
  { cue: "open", job: "Dialogs, drawers, sheets" },
  { cue: "close", job: "Dismissing overlays" },
  { cue: "success", job: "Confirmed completion" },
  { cue: "warning", job: "Done, needs a look" },
  { cue: "error", job: "Failure or refusal" },
  { cue: "notify", job: "Something arrived" },
]

const EMPHASES: readonly SoundEmphasis[] = ["subtle", "normal", "strong"]

function CueButton({
  cue,
  job,
  disabled,
}: {
  cue: Exclude<SoundCue, "type" | "loading">
  job: string
  disabled: boolean
}) {
  const play = useSound(cue)

  return (
    <button
      className="group flex flex-col items-start gap-0.5 rounded-md border border-border bg-surface-2 px-3 py-2 text-left transition-colors hover:bg-hover focus-visible:bg-hover focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50"
      disabled={disabled}
      onClick={() => play()}
      type="button"
    >
      <span className="flex w-full items-center justify-between gap-2 text-sm font-medium text-foreground">
        <code className="font-mono text-xs">{cue}</code>
        <PlayIcon className="size-3 text-muted-foreground transition-colors group-hover:text-foreground" />
      </span>
      <span className="text-xs text-muted-foreground">{job}</span>
    </button>
  )
}

function EmphasisRow({
  cue,
  disabled,
}: {
  cue: "tap" | "success"
  disabled: boolean
}) {
  const play = useSound(cue)

  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="w-16 font-mono text-xs text-muted-foreground">
        {cue}
      </span>
      {EMPHASES.map((emphasis) => (
        <Button
          disabled={disabled}
          key={emphasis}
          onClick={() => play({ emphasis })}
          size="sm"
          sound={false}
          variant="outlined"
        >
          {emphasis}
        </Button>
      ))}
    </div>
  )
}

export function SoundAuditionDemo() {
  const { enabled, setEnabled, theme, setTheme, volume, setVolume } =
    useSoundSettings()
  const holdLoading = useHold("loading")
  const [holding, setHolding] = React.useState(false)
  const themeIndex = Math.max(0, SOUND_THEMES.indexOf(theme))

  const stopHold = React.useCallback(() => {
    setHolding(false)
    holdLoading.release()
  }, [holdLoading])

  return (
    <PlaygroundFigure code={AUDITION_CODE}>
      <PlaygroundStage className="block p-5 sm:p-6">
        <div className="flex flex-col gap-6">
          <div className="flex flex-col gap-4 rounded-lg border border-border bg-surface-1 p-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                {enabled ? (
                  <SpeakerWaveIcon className="size-4 text-foreground" />
                ) : (
                  <SpeakerXMarkIcon className="size-4 text-muted-foreground" />
                )}
                <Switch
                  checked={enabled}
                  className="py-0"
                  label={enabled ? "Sound on (synced with Customize)" : "Sound off"}
                  onToggle={() => setEnabled(!enabled)}
                />
              </div>

              <Tabs
                onSelect={(index) => {
                  const next = SOUND_THEMES[index]
                  if (!next) return
                  if (!enabled) setEnabled(true)
                  setTheme(next)
                }}
                selectedIndex={themeIndex}
                size="sm"
              >
                {SOUND_THEMES.map((item, index) => (
                  <TabsItem
                    index={index}
                    key={item}
                    label={item.charAt(0).toUpperCase() + item.slice(1)}
                  />
                ))}
              </Tabs>
            </div>

            <Slider
              disabled={!enabled}
              formatValue={(v) => `${v}%`}
              label="Volume"
              max={100}
              min={0}
              onChange={(next) => {
                if (typeof next === "number") setVolume(next / 100)
              }}
              step={5}
              value={Math.round(volume * 100)}
              variant="scrubber"
            />
          </div>

          {!enabled ? (
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-md border border-border/80 bg-muted/40 px-3.5 py-2.5 text-sm text-muted-foreground">
              <span>
                Sound is muted. Enable it here or in Customize to audition cues.
              </span>
              <Button
                onClick={() => setEnabled(true)}
                size="sm"
                variant="default"
              >
                Enable sound
              </Button>
            </div>
          ) : null}

          <div className="flex flex-col gap-2">
            <p className="text-xs font-medium text-muted-foreground">
              Semantic cues
            </p>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
              {AUDITION_CUES.map(({ cue, job }) => (
                <CueButton cue={cue} disabled={!enabled} job={job} key={cue} />
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="flex flex-col gap-2">
              <p className="text-xs font-medium text-muted-foreground">
                Sustained cue (hold to play)
              </p>
              <Button
                className="justify-between"
                disabled={!enabled}
                onBlur={stopHold}
                onKeyDown={(event) => {
                  if (
                    (event.key === " " || event.key === "Enter") &&
                    !event.repeat
                  ) {
                    setHolding(true)
                    holdLoading.start()
                  }
                }}
                onKeyUp={stopHold}
                onPointerCancel={stopHold}
                onPointerDown={() => {
                  setHolding(true)
                  holdLoading.start()
                }}
                onPointerLeave={holding ? stopHold : undefined}
                onPointerUp={stopHold}
                sound={false}
                variant="default"
              >
                <span className="font-mono text-xs">loading</span>
                <span className="text-xs text-muted-foreground">
                  {holding ? "Holding..." : "Press & hold"}
                </span>
              </Button>
            </div>

            <div className="flex flex-col gap-2">
              <p className="text-xs font-medium text-muted-foreground">
                Opt-in typing vs. default silent field
              </p>
              <div className="grid grid-cols-2 gap-2">
                <Input
                  aria-label="Opt-in typing sound input"
                  placeholder="Opt-in (type)"
                  {...sound({ cue: "type", emphasis: "subtle" })}
                />
                <Input
                  aria-label="Default silent input"
                  placeholder="Default (silent)"
                />
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <p className="text-xs font-medium text-muted-foreground">
              Emphasis rearranges layers instead of just turning up volume
            </p>
            <div className="flex flex-col gap-2">
              <EmphasisRow cue="tap" disabled={!enabled} />
              <EmphasisRow cue="success" disabled={!enabled} />
            </div>
          </div>
        </div>
      </PlaygroundStage>
    </PlaygroundFigure>
  )
}

export function SoundComponentsDemo() {
  const [alertsOn, setAlertsOn] = React.useState(true)
  const [tab, setTab] = React.useState(0)

  return (
    <ToastProvider>
      <PlaygroundFigure code={COMPONENTS_CODE}>
        <PlaygroundStage className="block p-5 sm:p-6">
          <div className="flex flex-col gap-5">
            <div className="flex flex-wrap items-center gap-2.5">
              <Button variant="primary">Primary tap</Button>
              <Button variant="outlined">Subtle tap</Button>
              <Button sound={false} variant="ghost">
                Silent button
              </Button>
              <Dialog>
                <DialogTrigger render={<Button variant="default" />}>
                  Open dialog
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>One cue per lifecycle</DialogTitle>
                    <DialogDescription>
                      Opening plays <code>open</code> once (trigger{" "}
                      <code>tap</code> is suppressed). Pressing Escape, clicking
                      the backdrop, or clicking Close plays <code>close</code>.
                    </DialogDescription>
                  </DialogHeader>
                  <DialogFooter showCloseButton />
                </DialogContent>
              </Dialog>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-border/60 pt-4">
              <Switch
                checked={alertsOn}
                label="Release chimes (click or drag)"
                onToggle={() => setAlertsOn((prev) => !prev)}
              />

              <Tabs onSelect={setTab} selectedIndex={tab} size="sm">
                <TabsItem index={0} label="Overview" />
                <TabsItem index={1} label="Activity" />
                <TabsItem index={2} label="Settings" />
              </Tabs>
            </div>

            <div className="flex flex-wrap items-center gap-2 border-t border-border/60 pt-4">
              <Button
                onClick={() => toast.success("Changes published")}
                size="sm"
                sound={false}
                variant="outlined"
              >
                <CheckCircleIcon data-icon="inline-start" />
                Success toast
              </Button>
              <Button
                onClick={() =>
                  toast.warning("Draft saved with 1 warning")
                }
                size="sm"
                sound={false}
                variant="outlined"
              >
                <ExclamationTriangleIcon data-icon="inline-start" />
                Warning toast
              </Button>
              <Button
                onClick={() => toast.error("Could not deploy build")}
                size="sm"
                sound={false}
                variant="outlined"
              >
                <ExclamationCircleIcon data-icon="inline-start" />
                Error toast
              </Button>
              <Button
                onClick={() => toast("New comment from Ada")}
                size="sm"
                sound={false}
                variant="outlined"
              >
                <BellIcon data-icon="inline-start" />
                Notify toast
              </Button>
            </div>
          </div>
        </PlaygroundStage>
      </PlaygroundFigure>
      <Toaster position="bottom-right" />
    </ToastProvider>
  )
}
