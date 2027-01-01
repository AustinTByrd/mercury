// @mercury 0.3.0
"use client"

import * as React from "react"
import type { Handle, Theme } from "@anaarsonist/ruido"

import {
  MERCURY_SOUND_EVENT,
  type SoundCue,
  type SoundEmphasis,
  type SoundPlayOptions,
} from "@/lib/theme"

export type { SoundCue, SoundEmphasis, SoundPlayOptions }

export const SOUND_THEMES = ["glass", "wood", "synth"] as const
export type SoundTheme = (typeof SOUND_THEMES)[number]

export const SOUND_CUES: readonly SoundCue[] = [
  "tap",
  "type",
  "select",
  "toggle",
  "open",
  "close",
  "success",
  "warning",
  "error",
  "notify",
  "loading",
] as const

export type SoundTrigger =
  | "click"
  | "press"
  | "change"
  | "key"
  | "hover"
  | "focus"

export type SoundParam =
  | SoundCue
  | {
      cue?: SoundCue
      on?: SoundTrigger
      emphasis?: SoundEmphasis
      theme?: SoundTheme | (string & {})
      volume?: number
      pitch?: number
    }

type RuidoModule = typeof import("@anaarsonist/ruido")

let ruidoModule: RuidoModule | null = null
let ruidoPromise: Promise<RuidoModule> | null = null
const loadedThemes = new Map<string, Theme>()

function loadRuido(): Promise<RuidoModule> {
  if (ruidoModule) return Promise.resolve(ruidoModule)
  if (!ruidoPromise) {
    ruidoPromise = import("@anaarsonist/ruido").then((mod) => {
      ruidoModule = mod
      loadedThemes.set("glass", mod.glass)
      return mod
    })
  }
  return ruidoPromise
}

async function resolveTheme(
  mod: RuidoModule,
  name: SoundTheme,
): Promise<Theme> {
  const cached = loadedThemes.get(name)
  if (cached) return cached

  if (name === "wood") {
    const { wood } = await import("@anaarsonist/ruido/themes/wood")
    mod.registerTheme(wood)
    loadedThemes.set("wood", wood)
    return wood
  }
  if (name === "synth") {
    const { synth } = await import("@anaarsonist/ruido/themes/synth")
    mod.registerTheme(synth)
    loadedThemes.set("synth", synth)
    return synth
  }

  loadedThemes.set("glass", mod.glass)
  return mod.glass
}

function clampVolume(value: number) {
  if (!Number.isFinite(value)) return 0.7
  return Math.max(0, Math.min(1, value))
}

function isSoundTheme(value: unknown): value is SoundTheme {
  return value === "glass" || value === "wood" || value === "synth"
}

/**
 * Pure attribute helper matching ruido's `data-ruido*` DOM binding contract.
 * Safe to call synchronously during render without importing `@anaarsonist/ruido`.
 */
export function sound(param?: SoundParam): Record<string, string> {
  if (param === undefined) return { "data-ruido": "" }
  if (typeof param === "string") return { "data-ruido": param }

  const out: Record<string, string> = {
    "data-ruido": param.cue ?? "",
  }
  if (param.on) out["data-ruido-on"] = param.on
  if (param.emphasis) out["data-ruido-emphasis"] = param.emphasis
  if (param.theme) out["data-ruido-theme"] = param.theme
  if (param.volume !== undefined) out["data-ruido-volume"] = String(param.volume)
  if (param.pitch !== undefined) out["data-ruido-pitch"] = String(param.pitch)
  return out
}

type PersistedSoundState = {
  enabled?: boolean
  theme?: SoundTheme
  volume?: number
}

const neverChanges = () => () => {}

function readRaw(storageKey: string | undefined) {
  if (!storageKey) return null
  try {
    return window.localStorage.getItem(storageKey)
  } catch {
    return null
  }
}

function parsePersistedState(raw: string | null): PersistedSoundState | null {
  try {
    if (!raw) return null
    const parsed = JSON.parse(raw) as PersistedSoundState
    if (!parsed || typeof parsed !== "object") return null
    return {
      enabled: typeof parsed.enabled === "boolean" ? parsed.enabled : undefined,
      theme: isSoundTheme(parsed.theme) ? parsed.theme : undefined,
      volume:
        typeof parsed.volume === "number"
          ? clampVolume(parsed.volume)
          : undefined,
    }
  } catch {
    return null
  }
}

export type SoundSettingsContextValue = {
  /** Whether interaction sounds are active (taking reduced-motion suppression into account). */
  active: boolean
  /** User preference / controlled enabled state. */
  enabled: boolean
  setEnabled: (enabled: boolean) => void
  toggle: () => void
  theme: SoundTheme
  setTheme: (theme: SoundTheme) => void
  volume: number
  setVolume: (volume: number) => void
  /** Call inside a user click handler when enabling sound so audio starts without dropping the first cue. */
  unlock: () => void
}

const SoundContext = React.createContext<SoundSettingsContextValue | null>(null)

export type SoundProviderProps = {
  children: React.ReactNode
  /** Consumer default is `false` (off). Opt in explicitly or via user toggle. */
  defaultEnabled?: boolean
  /** Controlled enabled state (overrides internal state and persistence). */
  enabled?: boolean
  onEnabledChange?: (enabled: boolean) => void
  defaultTheme?: SoundTheme
  /** Controlled theme material (`"glass" | "wood" | "synth"`). */
  theme?: SoundTheme
  onThemeChange?: (theme: SoundTheme) => void
  defaultVolume?: number
  /** Controlled master volume (`0–1`). */
  volume?: number
  onVolumeChange?: (volume: number) => void
  /** Optional localStorage key for persisting uncontrolled user sound preferences. */
  storageKey?: string
  /** Mute automatically when `prefers-reduced-motion: reduce` matches. Defaults to `false`. */
  respectReducedMotion?: boolean
}

/**
 * Optional, a la carte Web Audio provider backed by `@anaarsonist/ruido`.
 *
 * Defaults to `defaultEnabled={false}` so consumer apps stay silent until a user
 * opts in. The `@anaarsonist/ruido` engine is dynamically imported only when
 * enabled—apps with sound off download zero bytes of audio synthesis code.
 */
export function SoundProvider({
  children,
  defaultEnabled = false,
  enabled: controlledEnabled,
  onEnabledChange,
  defaultTheme = "glass",
  theme: controlledTheme,
  onThemeChange,
  defaultVolume = 0.7,
  volume: controlledVolume,
  onVolumeChange,
  storageKey,
  respectReducedMotion = false,
}: SoundProviderProps) {
  const [uncontrolledEnabled, setUncontrolledEnabled] =
    React.useState(defaultEnabled)
  const [uncontrolledTheme, setUncontrolledTheme] =
    React.useState<SoundTheme>(defaultTheme)
  const [uncontrolledVolume, setUncontrolledVolume] = React.useState(() =>
    clampVolume(defaultVolume),
  )
  const hydrated = React.useSyncExternalStore(
    neverChanges,
    () => true,
    () => false,
  )
  const saved = React.useSyncExternalStore(
    neverChanges,
    () => readRaw(storageKey),
    () => null,
  )
  const [restored, setRestored] = React.useState<string | null>(null)
  const [reducedMotion, setReducedMotion] = React.useState(false)

  const enabled = controlledEnabled ?? uncontrolledEnabled
  const theme = controlledTheme ?? uncontrolledTheme
  const volume =
    controlledVolume !== undefined
      ? clampVolume(controlledVolume)
      : uncontrolledVolume

  // Track prefers-reduced-motion when requested.
  React.useEffect(() => {
    if (!respectReducedMotion) return
    const media = window.matchMedia("(prefers-reduced-motion: reduce)")
    const update = () => setReducedMotion(media.matches)
    update()
    media.addEventListener("change", update)
    return () => media.removeEventListener("change", update)
  }, [respectReducedMotion])

  // Restore saved preferences. Controlled values win over these.
  if (restored !== saved) {
    setRestored(saved)
    const persisted = parsePersistedState(saved)
    if (persisted?.enabled !== undefined) setUncontrolledEnabled(persisted.enabled)
    if (persisted?.theme !== undefined) setUncontrolledTheme(persisted.theme)
    if (persisted?.volume !== undefined) setUncontrolledVolume(persisted.volume)
  }

  // Persist uncontrolled preferences.
  React.useEffect(() => {
    if (!storageKey || !hydrated) return
    try {
      window.localStorage.setItem(
        storageKey,
        JSON.stringify({ enabled, theme, volume }),
      )
    } catch {
      // Ignore storage quota or private browsing errors.
    }
  }, [storageKey, hydrated, enabled, theme, volume])

  const active = enabled && !(respectReducedMotion && reducedMotion)

  const unlock = React.useCallback(() => {
    if (ruidoModule) {
      ruidoModule.unlock()
      return
    }
    void loadRuido().then((mod) => mod.unlock())
  }, [])

  const setEnabled = React.useCallback(
    (next: boolean) => {
      if (next) unlock()
      if (controlledEnabled === undefined) setUncontrolledEnabled(next)
      onEnabledChange?.(next)
    },
    [controlledEnabled, onEnabledChange, unlock],
  )

  const toggle = React.useCallback(() => {
    setEnabled(!enabled)
  }, [enabled, setEnabled])

  const setTheme = React.useCallback(
    (next: SoundTheme) => {
      if (controlledTheme === undefined) setUncontrolledTheme(next)
      onThemeChange?.(next)
    },
    [controlledTheme, onThemeChange],
  )

  const setVolume = React.useCallback(
    (next: number) => {
      const clamped = clampVolume(next)
      if (controlledVolume === undefined) setUncontrolledVolume(clamped)
      onVolumeChange?.(clamped)
    },
    [controlledVolume, onVolumeChange],
  )

  // Dynamically load and bind ruido only while active.
  React.useEffect(() => {
    if (!active) {
      delete document.documentElement.dataset.mercurySound
      if (ruidoModule) {
        ruidoModule.setEnabled(false)
        ruidoModule.stopAll()
      }
      return
    }

    let cancelled = false
    let unbind: (() => void) | null = null
    let removeEventListener: (() => void) | null = null

    document.documentElement.dataset.mercurySound = "on"

    void loadRuido().then(async (mod) => {
      if (cancelled) return
      const resolvedTheme = await resolveTheme(mod, theme)
      if (cancelled) return

      mod.setTheme(resolvedTheme)
      mod.setVolume(volume)
      mod.setEnabled(true)
      unbind = mod.bind()

      const onMercurySound = (event: Event) => {
        const custom = event as CustomEvent<{
          cue: SoundCue
          options?: SoundPlayOptions
        }>
        if (!custom.detail?.cue) return
        const requestedTheme = custom.detail.options?.theme
        if (isSoundTheme(requestedTheme) && !loadedThemes.has(requestedTheme)) {
          void resolveTheme(mod, requestedTheme).then((resolved) => {
            mod.play(custom.detail.cue, {
              ...custom.detail.options,
              theme: resolved,
            })
          })
          return
        }
        mod.play(custom.detail.cue, custom.detail.options)
      }

      document.addEventListener(MERCURY_SOUND_EVENT, onMercurySound)
      removeEventListener = () =>
        document.removeEventListener(MERCURY_SOUND_EVENT, onMercurySound)
    })

    return () => {
      cancelled = true
      delete document.documentElement.dataset.mercurySound
      unbind?.()
      removeEventListener?.()
      if (ruidoModule) {
        ruidoModule.setEnabled(false)
        ruidoModule.stopAll()
      }
    }
    // Theme and volume updates are synced separately below to avoid rebinding DOM listeners.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active])

  // Sync theme changes while active without tearing down bindings.
  React.useEffect(() => {
    if (!active) return
    let cancelled = false
    void loadRuido().then(async (mod) => {
      const resolved = await resolveTheme(mod, theme)
      if (!cancelled) mod.setTheme(resolved)
    })
    return () => {
      cancelled = true
    }
  }, [active, theme])

  // Sync volume changes while active without tearing down bindings.
  React.useEffect(() => {
    if (!active) return
    if (ruidoModule) {
      ruidoModule.setVolume(volume)
      return
    }
    let cancelled = false
    void loadRuido().then((mod) => {
      if (!cancelled) mod.setVolume(volume)
    })
    return () => {
      cancelled = true
    }
  }, [active, volume])

  const value = React.useMemo<SoundSettingsContextValue>(
    () => ({
      active,
      enabled,
      setEnabled,
      toggle,
      theme,
      setTheme,
      volume,
      setVolume,
      unlock,
    }),
    [active, enabled, setEnabled, toggle, theme, setTheme, volume, setVolume, unlock],
  )

  return <SoundContext.Provider value={value}>{children}</SoundContext.Provider>
}

const FALLBACK_SETTINGS: SoundSettingsContextValue = {
  active: false,
  enabled: false,
  setEnabled: () => {},
  toggle: () => {},
  theme: "glass",
  setTheme: () => {},
  volume: 0.7,
  setVolume: () => {},
  unlock: () => {},
}

/** Read and update sound settings. Returns a safe no-op state outside `<SoundProvider>`. */
export function useSoundSettings(): SoundSettingsContextValue {
  return React.useContext(SoundContext) ?? FALLBACK_SETTINGS
}

/**
 * Returns a stable callback that plays an imperative cue (such as `"success"`,
 * `"warning"`, `"error"`, or `"notify"`). Silently no-ops when sound is off.
 */
export function useSound(cue: SoundCue, options?: SoundPlayOptions) {
  const { active } = useSoundSettings()
  const latestOptions = React.useRef(options)
  const activeRef = React.useRef(active)
  React.useLayoutEffect(() => {
    latestOptions.current = options
    activeRef.current = active
  })

  return React.useCallback(
    (overrides?: SoundPlayOptions) => {
      if (!activeRef.current) return
      const merged = { ...latestOptions.current, ...overrides }
      const run = (mod: RuidoModule) => {
        if (!activeRef.current) return
        const requestedTheme = merged.theme
        if (isSoundTheme(requestedTheme) && !loadedThemes.has(requestedTheme)) {
          void resolveTheme(mod, requestedTheme).then((resolved) => {
            if (!activeRef.current) return
            mod.play(cue, { ...merged, theme: resolved })
          })
          return
        }
        mod.play(cue, merged)
      }
      if (ruidoModule) {
        run(ruidoModule)
        return
      }
      void loadRuido().then(run)
    },
    [cue],
  )
}

/**
 * Sustained cue hook (such as `"loading"`). Call `start()` to begin holding and
 * `release()` when work finishes; automatically releases on unmount or mute.
 */
export function useHold(cue: SoundCue, options?: SoundPlayOptions) {
  const { active } = useSoundSettings()
  const latestOptions = React.useRef(options)
  const activeRef = React.useRef(active)
  React.useLayoutEffect(() => {
    latestOptions.current = options
    activeRef.current = active
  })
  const handleRef = React.useRef<Handle | null>(null)
  const tokenRef = React.useRef(0)

  const release = React.useCallback(() => {
    tokenRef.current += 1
    handleRef.current?.release()
    handleRef.current = null
  }, [])

  React.useEffect(() => {
    if (!active) release()
  }, [active, release])

  React.useEffect(() => release, [release])

  const start = React.useCallback(
    (overrides?: SoundPlayOptions) => {
      if (!activeRef.current) return
      release()
      const token = ++tokenRef.current
      const merged = { ...latestOptions.current, ...overrides }

      if (ruidoModule) {
        handleRef.current = ruidoModule.start(cue, merged)
        return
      }

      void loadRuido().then((mod) => {
        if (!activeRef.current || tokenRef.current !== token) return
        handleRef.current = mod.start(cue, merged)
      })
    },
    [cue, release],
  )

  return React.useMemo(() => ({ start, release }), [start, release])
}
