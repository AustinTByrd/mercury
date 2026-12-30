"use client"

import * as React from "react"

export const VIEWS = [
  { value: "board", label: "Board" },
  { value: "gallery", label: "Gallery" },
  { value: "story", label: "Story" },
] as const

export type View = (typeof VIEWS)[number]["value"]

const CHANGED = "workspace.location"

function subscribe(onChange: () => void) {
  const events = ["hashchange", "popstate", CHANGED]
  events.forEach((name) => window.addEventListener(name, onChange))
  return () => events.forEach((name) => window.removeEventListener(name, onChange))
}

const read = () => decodeURIComponent(window.location.hash.slice(1))

function parse(hash: string): { view: View; workId: string | null } {
  const [first, workId] = hash.split("/")
  const view = VIEWS.find((option) => option.value === first)?.value ?? "board"
  return { view, workId: workId || null }
}

function go(method: "pushState" | "replaceState", view: View, workId?: string, state?: object) {
  window.history[method](state ?? null, "", `#${view}${workId ? `/${workId}` : ""}`)
  window.dispatchEvent(new Event(CHANGED))
}

/** Marks a step in the history that Back should undo when the pane closes. */
const OPENED = { workspacePane: true }

/**
 * The view and the open painting live in the URL, such as `#board/madame-x`, so
 * both can be linked to. Back closes the pane, then returns to the last view.
 */
export function useLocation() {
  const { view, workId } = parse(React.useSyncExternalStore(subscribe, read, () => ""))

  const actions = React.useMemo(
    () => ({
      setView: (next: View) => {
        if (next !== parse(read()).view) go("pushState", next)
      },
      open: (id: string, next?: View) => {
        const now = parse(read())
        const target = next ?? now.view
        if (target === now.view && now.workId) go("replaceState", target, id, window.history.state)
        else go("pushState", target, id, target === now.view ? OPENED : undefined)
      },
      close: () => {
        const now = parse(read())
        if (!now.workId) return
        if (window.history.state?.workspacePane) window.history.back()
        else go("replaceState", now.view)
      },
    }),
    []
  )

  return { view, workId, ...actions }
}
