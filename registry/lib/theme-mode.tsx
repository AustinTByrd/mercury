// @mercury 0.3.0
"use client"

import * as React from "react"

export type ThemeMode = "light" | "dark" | "system"
export type ResolvedTheme = "light" | "dark"

const MEDIA = "(prefers-color-scheme: dark)"
const COLOR_SCHEMES: ResolvedTheme[] = ["light", "dark"]

type ThemeContextValue = {
  theme: ThemeMode
  setTheme: (theme: ThemeMode) => void
  forcedTheme?: ResolvedTheme
  resolvedTheme?: ResolvedTheme
  themes: ThemeMode[]
  systemTheme?: ResolvedTheme
}

const ThemeContext = React.createContext<ThemeContextValue | null>(null)

type ThemeStore = {
  theme: ThemeMode
  listeners: Set<() => void>
}

/** One store per storageKey so Activity-hidden trees cannot keep a stale theme. */
const stores = new Map<string, ThemeStore>()

function readStoredTheme(storageKey: string, fallback: ThemeMode): ThemeMode {
  if (typeof window === "undefined") return fallback
  try {
    const stored = localStorage.getItem(storageKey)
    if (stored === "light" || stored === "dark" || stored === "system") {
      return stored
    }
  } catch {
    // ignore
  }
  return fallback
}

function getStore(storageKey: string, fallback: ThemeMode): ThemeStore {
  let store = stores.get(storageKey)
  if (!store) {
    store = {
      theme: readStoredTheme(storageKey, fallback),
      listeners: new Set(),
    }
    stores.set(storageKey, store)
  }
  return store
}

/** Every provider on the same key hears about it. */
function writeStore(store: ThemeStore, theme: ThemeMode) {
  store.theme = theme
  store.listeners.forEach((listener) => listener())
}

function subscribeStore(store: ThemeStore, onStoreChange: () => void) {
  store.listeners.add(onStoreChange)
  return () => {
    store.listeners.delete(onStoreChange)
  }
}

function getSystemTheme(media?: MediaQueryList | MediaQueryListEvent): ResolvedTheme {
  if (typeof window === "undefined") return "dark"
  const query = media ?? window.matchMedia(MEDIA)
  return ("matches" in query ? query.matches : window.matchMedia(MEDIA).matches)
    ? "dark"
    : "light"
}

function disableTransitions(nonce?: string) {
  const style = document.createElement("style")
  if (nonce) style.setAttribute("nonce", nonce)
  style.appendChild(
    document.createTextNode(
      "*,*::before,*::after{-webkit-transition:none!important;-moz-transition:none!important;-o-transition:none!important;-ms-transition:none!important;transition:none!important}"
    )
  )
  document.head.appendChild(style)
  return () => {
    // Force style recalc before unlocking transitions.
    void window.getComputedStyle(document.body)
    window.setTimeout(() => {
      style.remove()
    }, 1)
  }
}

function applyThemeClass({
  resolved,
  attribute,
  disableTransitionOnChange,
  enableColorScheme,
  defaultTheme,
  nonce,
}: {
  resolved: ResolvedTheme
  attribute: "class" | `data-${string}`
  disableTransitionOnChange: boolean
  enableColorScheme: boolean
  defaultTheme: ThemeMode
  nonce?: string
}) {
  const root = document.documentElement
  const unlock = disableTransitionOnChange ? disableTransitions(nonce) : null

  if (attribute === "class") {
    root.classList.remove("light", "dark")
    root.classList.add(resolved)
  } else {
    root.setAttribute(attribute, resolved)
  }

  if (enableColorScheme) {
    const fallback = COLOR_SCHEMES.includes(defaultTheme as ResolvedTheme)
      ? (defaultTheme as ResolvedTheme)
      : undefined
    root.style.colorScheme = resolved ?? fallback ?? ""
  }

  unlock?.()
}

/**
 * Inline script that paints the stored theme before hydration.
 * Same contract as next-themes: runs once from SSR HTML.
 */
const themeInitScript = (
  attribute: string,
  storageKey: string,
  defaultTheme: string,
  forcedTheme: string | undefined,
  enableSystem: boolean,
  enableColorScheme: boolean
) => {
  const script = `(${String((
    attr: string,
    key: string,
    fallback: string,
    forced: string | undefined,
    system: boolean,
    colorScheme: boolean
  ) => {
    const root = document.documentElement
    const modes = ["light", "dark"]
    const apply = (theme: string) => {
      if (attr === "class") {
        root.classList.remove(...modes)
        root.classList.add(theme)
      } else {
        root.setAttribute(attr, theme)
      }
      if (colorScheme && modes.includes(theme)) {
        root.style.colorScheme = theme
      }
    }
    const systemTheme = () =>
      window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"
    if (forced) {
      apply(forced)
      return
    }
    try {
      const stored = localStorage.getItem(key) || fallback
      apply(system && stored === "system" ? systemTheme() : stored)
    } catch {
      // ignore
    }
  })})(${JSON.stringify(attribute)},${JSON.stringify(storageKey)},${JSON.stringify(defaultTheme)},${JSON.stringify(forcedTheme)},${JSON.stringify(enableSystem)},${JSON.stringify(enableColorScheme)})`
  return script
}

function ThemeScript({
  attribute,
  storageKey,
  defaultTheme,
  forcedTheme,
  enableSystem,
  enableColorScheme,
  nonce,
}: {
  attribute: "class" | `data-${string}`
  storageKey: string
  defaultTheme: ThemeMode
  forcedTheme?: ResolvedTheme
  enableSystem: boolean
  enableColorScheme: boolean
  nonce?: string
}) {
  const html = themeInitScript(
    attribute,
    storageKey,
    defaultTheme,
    forcedTheme,
    enableSystem,
    enableColorScheme
  )

  return (
    <script
      dangerouslySetInnerHTML={{ __html: html }}
      nonce={typeof window === "undefined" ? nonce : ""}
      suppressHydrationWarning
    />
  )
}

export function useTheme() {
  const context = React.useContext(ThemeContext)
  if (!context) {
    return {
      theme: undefined as ThemeMode | undefined,
      setTheme: (() => {}) as (theme: ThemeMode) => void,
      forcedTheme: undefined as ResolvedTheme | undefined,
      resolvedTheme: undefined as ResolvedTheme | undefined,
      themes: ["light", "dark"] as ThemeMode[],
      systemTheme: undefined as ResolvedTheme | undefined,
    }
  }
  return context
}

export function ThemeProvider({
  children,
  attribute = "class",
  defaultTheme = "system",
  enableSystem = true,
  enableColorScheme = true,
  disableTransitionOnChange = false,
  forcedTheme,
  storageKey = "theme",
  nonce,
}: {
  children: React.ReactNode
  attribute?: "class" | `data-${string}`
  defaultTheme?: ThemeMode
  enableSystem?: boolean
  enableColorScheme?: boolean
  disableTransitionOnChange?: boolean
  forcedTheme?: ResolvedTheme
  storageKey?: string
  nonce?: string
}) {
  // Nested providers pass through — one writer for the document.
  const parent = React.useContext(ThemeContext)
  if (parent) return <>{children}</>

  return (
    <ThemeProviderInner
      attribute={attribute}
      defaultTheme={defaultTheme}
      disableTransitionOnChange={disableTransitionOnChange}
      enableColorScheme={enableColorScheme}
      enableSystem={enableSystem}
      forcedTheme={forcedTheme}
      nonce={nonce}
      storageKey={storageKey}
    >
      {children}
    </ThemeProviderInner>
  )
}

function ThemeProviderInner({
  children,
  attribute,
  defaultTheme,
  enableSystem,
  enableColorScheme,
  disableTransitionOnChange,
  forcedTheme,
  storageKey,
  nonce,
}: {
  children: React.ReactNode
  attribute: "class" | `data-${string}`
  defaultTheme: ThemeMode
  enableSystem: boolean
  enableColorScheme: boolean
  disableTransitionOnChange: boolean
  forcedTheme?: ResolvedTheme
  storageKey: string
  nonce?: string
}) {
  const store = React.useMemo(
    () => getStore(storageKey, defaultTheme),
    [storageKey, defaultTheme]
  )

  const theme = React.useSyncExternalStore(
    (onStoreChange) => {
      const unsubscribe = subscribeStore(store, onStoreChange)
      const onStorage = (event: StorageEvent) => {
        if (event.key !== storageKey) return
        const next =
          event.newValue === "light" ||
          event.newValue === "dark" ||
          event.newValue === "system"
            ? event.newValue
            : defaultTheme
        writeStore(store, next)
      }
      window.addEventListener("storage", onStorage)
      return () => {
        unsubscribe()
        window.removeEventListener("storage", onStorage)
      }
    },
    () => store.theme,
    () => defaultTheme
  )

  const systemTheme = React.useSyncExternalStore(
    (onStoreChange) => {
      const media = window.matchMedia(MEDIA)
      // Legacy listeners: iOS Safari support.
      media.addListener(onStoreChange)
      return () => media.removeListener(onStoreChange)
    },
    () => getSystemTheme(),
    () => "dark" as ResolvedTheme
  )

  const setTheme = React.useCallback(
    (next: ThemeMode) => {
      try {
        localStorage.setItem(storageKey, next)
      } catch {
        // ignore
      }
      writeStore(store, next)
    },
    [store, storageKey]
  )

  const resolvedTheme =
    forcedTheme ??
    (theme === "system" && enableSystem
      ? systemTheme
      : theme === "system"
        ? "light"
        : theme)

  React.useEffect(() => {
    if (typeof document === "undefined") return
    // During hydration, useSyncExternalStore can commit the server snapshot
    // before syncing the client store. Compute the live resolved theme here so
    // hydration never flashes dark over ThemeScript's class.
    const liveTheme = store.theme
    const liveResolved: ResolvedTheme =
      forcedTheme ??
      (liveTheme === "system" && enableSystem
        ? getSystemTheme()
        : liveTheme === "system"
          ? "light"
          : liveTheme)
    applyThemeClass({
      resolved: liveResolved,
      attribute,
      disableTransitionOnChange,
      enableColorScheme,
      defaultTheme,
      nonce,
    })
  }, [
    attribute,
    defaultTheme,
    disableTransitionOnChange,
    enableColorScheme,
    enableSystem,
    forcedTheme,
    nonce,
    resolvedTheme,
    store,
  ])

  const value = React.useMemo<ThemeContextValue>(
    () => ({
      theme,
      setTheme,
      forcedTheme,
      resolvedTheme,
      themes: enableSystem
        ? ["light", "dark", "system"]
        : ["light", "dark"],
      systemTheme: enableSystem ? systemTheme : undefined,
    }),
    [enableSystem, forcedTheme, resolvedTheme, setTheme, systemTheme, theme]
  )

  return (
    <ThemeContext.Provider value={value}>
      <ThemeScript
        attribute={attribute}
        defaultTheme={defaultTheme}
        enableColorScheme={enableColorScheme}
        enableSystem={enableSystem}
        forcedTheme={forcedTheme}
        nonce={nonce}
        storageKey={storageKey}
      />
      {children}
    </ThemeContext.Provider>
  )
}
