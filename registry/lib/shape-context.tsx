// @mercury 0.3.0
"use client"

import * as React from "react"

import { concentricRadius } from "@/lib/concentric-radius"

export type ShapeVariant = "sharp" | "rounded" | "pill"

export type ShapeClasses = {
  variant: ShapeVariant
  item: string
  bg: string
  focusRing: string
  mergedBg: string
  container: string
  button: string
  input: string
  bgRadius: number
  containerRadius: number
  mergedRadius: number
}

export const shapeMap: Record<ShapeVariant, ShapeClasses> = {
  pill: {
    variant: "pill",
    item: "rounded-[20px]",
    bg: "rounded-[20px]",
    focusRing: "rounded-[22px]",
    mergedBg: "rounded-2xl",
    container: "rounded-3xl",
    button: "rounded-[20px]",
    input: "rounded-[20px]",
    bgRadius: 20,
    containerRadius: 24,
    mergedRadius: 16,
  },
  rounded: {
    variant: "rounded",
    item: "rounded-lg",
    bg: "rounded-lg",
    focusRing: "rounded-[10px]",
    mergedBg: "rounded-lg",
    container: "rounded-xl",
    button: "rounded-lg",
    input: "rounded-lg",
    bgRadius: 8,
    containerRadius: 12,
    mergedRadius: 8,
  },
  sharp: {
    variant: "sharp",
    item: "rounded-[2px]",
    bg: "rounded-[2px]",
    focusRing: "rounded-[4px]",
    mergedBg: "rounded-[2px]",
    container: "rounded-[2px]",
    button: "rounded-[2px]",
    input: "rounded-[2px]",
    bgRadius: 2,
    containerRadius: 2,
    mergedRadius: 2,
  },
}

type ShapeContextValue = {
  shape: ShapeVariant
  setShape: (shape: ShapeVariant) => void
  classes: ShapeClasses
}

const ShapeContext = React.createContext<ShapeContextValue | null>(null)

export function useShape(): ShapeClasses {
  const ctx = React.useContext(ShapeContext)
  if (!ctx) return shapeMap.rounded
  return ctx.classes
}

export function useShapeContext() {
  const ctx = React.useContext(ShapeContext)
  if (!ctx) throw new Error("useShapeContext must be used within a ShapeProvider")
  return ctx
}

export function ShapeProvider({
  children,
  shape,
  defaultShape = "rounded",
}: {
  children: React.ReactNode
  shape?: ShapeVariant
  defaultShape?: ShapeVariant
}) {
  const [internal, setInternal] = React.useState<ShapeVariant>(defaultShape)
  const isControlled = shape !== undefined
  const resolved = shape ?? internal

  const setShape = React.useCallback(
    (next: ShapeVariant) => {
      if (isControlled) return
      setInternal(next)
    },
    [isControlled]
  )

  const value = React.useMemo(
    () => ({ shape: resolved, setShape, classes: shapeMap[resolved] }),
    [resolved, setShape]
  )

  return (
    <ShapeContext.Provider value={value}>{children}</ShapeContext.Provider>
  )
}

export function nestedRadius(
  outerRadius: number,
  inset: number,
  borderWidth = 0,
  floor?: number
) {
  return concentricRadius(outerRadius, inset, borderWidth, floor)
}
