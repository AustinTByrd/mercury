"use client"

import * as React from "react"

const CHANGED = "inbox.open"

function subscribe(onChange: () => void) {
  const events = ["hashchange", "popstate", CHANGED]
  events.forEach((name) => window.addEventListener(name, onChange))
  return () => events.forEach((name) => window.removeEventListener(name, onChange))
}

const read = () => decodeURIComponent(window.location.hash.slice(1)) || null

function go(method: "pushState" | "replaceState", id: string | null) {
  const { pathname, search } = window.location
  window.history[method](null, "", id ? `#${encodeURIComponent(id)}` : pathname + search)
  window.dispatchEvent(new Event(CHANGED))
}

/**
 * The open conversation lives in the URL. Opening the first one adds a step to
 * the history and moving between them does not, so Back is always the list.
 */
export function useOpen() {
  const id = React.useSyncExternalStore(subscribe, read, () => null)
  const pushed = React.useRef(false)

  const open = React.useCallback((next: string) => {
    if (read()) return go("replaceState", next)
    pushed.current = true
    go("pushState", next)
  }, [])

  const close = React.useCallback(() => {
    if (!read()) return
    if (pushed.current) window.history.back()
    else go("replaceState", null)
    pushed.current = false
  }, [])

  return { id, open, close }
}
