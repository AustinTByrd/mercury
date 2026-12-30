"use client"

import * as React from "react"

import type { TableColumnVisibility, TableSorting } from "@/components/ui/table"

import type { Owner, Plan, Status } from "./data"

export type Filters = {
  status: Status[]
  plan: Plan[]
  owner: Owner[]
}

/** Everything a view remembers. */
export type ViewState = {
  search: string
  filters: Filters
  sorting: TableSorting
  columns: TableColumnVisibility
}

export type View = {
  id: string
  name: string
  /** Built in, so it cannot be renamed, updated, or deleted. */
  fixed?: boolean
  state: ViewState
}

const NO_FILTERS: Filters = { status: [], plan: [], owner: [] }

const BUILT_IN: View[] = [
  {
    id: "all",
    name: "All customers",
    fixed: true,
    state: {
      search: "",
      filters: NO_FILTERS,
      sorting: [{ id: "name", desc: false }],
      columns: {},
    },
  },
  {
    id: "renewing",
    name: "Renewing next",
    fixed: true,
    state: {
      search: "",
      filters: { ...NO_FILTERS, status: ["active"] },
      sorting: [{ id: "renews", desc: false }],
      columns: {},
    },
  },
  {
    id: "past-due",
    name: "Past due",
    fixed: true,
    state: {
      search: "",
      filters: { ...NO_FILTERS, status: ["past-due"] },
      sorting: [{ id: "revenue", desc: true }],
      columns: {},
    },
  },
]

const STORAGE_KEY = "customers.views"
const CHANGED = "customers.views.changed"

function subscribe(onChange: () => void) {
  window.addEventListener("storage", onChange)
  window.addEventListener(CHANGED, onChange)
  return () => {
    window.removeEventListener("storage", onChange)
    window.removeEventListener(CHANGED, onChange)
  }
}

/** Used when storage is blocked. Views then last until the page closes. */
let fallback = "[]"

function read() {
  try {
    return window.localStorage.getItem(STORAGE_KEY) ?? fallback
  } catch {
    return fallback
  }
}

function write(views: View[]) {
  const raw = JSON.stringify(views)
  try {
    window.localStorage.setItem(STORAGE_KEY, raw)
  } catch {
    fallback = raw
  }
  window.dispatchEvent(new Event(CHANGED))
}

function parse(raw: string): View[] {
  try {
    const value: unknown = JSON.parse(raw)
    return Array.isArray(value) ? (value as View[]) : []
  } catch {
    return []
  }
}

/** The order filters and columns were picked in does not make a view different. */
function signature({ search, filters, sorting, columns }: ViewState) {
  return JSON.stringify([
    search.trim(),
    [...filters.status].sort(),
    [...filters.plan].sort(),
    [...filters.owner].sort(),
    sorting,
    Object.keys(columns).filter((id) => columns[id] === false).sort(),
  ])
}

/**
 * Saved views, kept in this browser. To share them with a team, replace `read`
 * and `write` with calls to your server.
 */
export function useViews() {
  const raw = React.useSyncExternalStore(subscribe, read, () => "[]")
  const saved = React.useMemo(() => parse(raw), [raw])
  const views = React.useMemo(() => [...BUILT_IN, ...saved], [saved])
  const [activeId, setActiveId] = React.useState(BUILT_IN[0].id)
  const [state, setState] = React.useState<ViewState>(BUILT_IN[0].state)
  const active = views.find((view) => view.id === activeId) ?? BUILT_IN[0]

  return {
    views,
    active,
    state,
    changed: signature(state) !== signature(active.state),
    update: (change: Partial<ViewState>) => setState((current) => ({ ...current, ...change })),
    select: (view: View) => {
      setActiveId(view.id)
      setState(view.state)
    },
    reset: () => setState(active.state),
    clearFilters: () =>
      setState((current) => ({ ...current, search: "", filters: NO_FILTERS })),
    /** Writes the current state over the active view. */
    save: () =>
      write(saved.map((view) => (view.id === active.id ? { ...view, state } : view))),
    saveAs: (name: string) => {
      const view: View = { id: crypto.randomUUID(), name, state }
      write([...saved, view])
      setActiveId(view.id)
    },
    rename: (id: string, name: string) =>
      write(saved.map((view) => (view.id === id ? { ...view, name } : view))),
    remove: (id: string) => {
      write(saved.filter((view) => view.id !== id))
      if (id === activeId) {
        setActiveId(BUILT_IN[0].id)
        setState(BUILT_IN[0].state)
      }
    },
  }
}

export type Views = ReturnType<typeof useViews>
