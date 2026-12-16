// @mercury 0.3.0
"use client"

import * as React from "react"

export type FocusStyle = "match-hover" | "ring"

type FocusContextValue = {
  focusStyle: FocusStyle
  setFocusStyle: (focusStyle: FocusStyle) => void
}

const FocusContext = React.createContext<FocusContextValue | null>(null)

/** Resolve focus style: explicit prop → provider → match-hover. */
export function useFocusStyle(override?: FocusStyle | null): FocusStyle {
  const ctx = React.useContext(FocusContext)
  return override ?? ctx?.focusStyle ?? "match-hover"
}

export function useFocusContext() {
  const ctx = React.useContext(FocusContext)
  if (!ctx) throw new Error("useFocusContext must be used within a FocusProvider")
  return ctx
}

/**
 * Pins keyboard focus treatment for a tree.
 * Sets `data-focus-style` so components can opt into the classic ring via
 * `in-data-[focus-style=ring]:…` utilities. Default is match-hover (wash only).
 */
export function FocusProvider({
  children,
  focusStyle,
  defaultFocusStyle = "match-hover",
}: {
  children: React.ReactNode
  focusStyle?: FocusStyle
  defaultFocusStyle?: FocusStyle
}) {
  const [internal, setInternal] = React.useState<FocusStyle>(defaultFocusStyle)
  const isControlled = focusStyle !== undefined
  const resolved = focusStyle ?? internal

  const setFocusStyle = React.useCallback(
    (next: FocusStyle) => {
      if (isControlled) return
      setInternal(next)
    },
    [isControlled]
  )

  const value = React.useMemo(
    () => ({ focusStyle: resolved, setFocusStyle }),
    [resolved, setFocusStyle]
  )

  return (
    <FocusContext.Provider value={value}>
      <div className="contents" data-focus-style={resolved}>
        {children}
      </div>
    </FocusContext.Provider>
  )
}
