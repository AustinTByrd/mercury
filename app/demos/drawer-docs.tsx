"use client"

import * as React from "react"

import {
  PlaygroundFigure,
  PlaygroundOptions,
  PlaygroundRow,
  PlaygroundStage,
} from "@/components/site/playground"
import { Button } from "@/components/ui/button"
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer"

const DIRECTIONS = [
  { value: "down", label: "Down" },
  { value: "up", label: "Up" },
  { value: "left", label: "Left" },
  { value: "right", label: "Right" },
] as const

const HANDLE_OPTIONS = [
  { value: "yes", label: "Handle" },
  { value: "no", label: "No handle" },
] as const

const MODAL_OPTIONS = [
  { value: "true", label: "Modal" },
  { value: "trap-focus", label: "Trap focus" },
  { value: "false", label: "Non-modal" },
] as const

const SNAP_OPTIONS = [
  { value: "none", label: "No snaps" },
  { value: "steps", label: "Snap points" },
] as const

const DISMISS_OPTIONS = [
  { value: "allow", label: "Outside dismiss" },
  { value: "disable", label: "No outside dismiss" },
] as const

type Direction = (typeof DIRECTIONS)[number]["value"]
type HandleOption = (typeof HANDLE_OPTIONS)[number]["value"]
type ModalOption = (typeof MODAL_OPTIONS)[number]["value"]
type SnapOption = (typeof SNAP_OPTIONS)[number]["value"]
type DismissOption = (typeof DISMISS_OPTIONS)[number]["value"]

const SNAP_POINTS = [0.35, 0.7, 1] as const

const INSPECTOR_ROWS = [
  { label: "Surface", value: "Elevated +4" },
  { label: "Corners", value: "Free edge squircle" },
  { label: "Touch fallback", value: "Centered grip" },
  { label: "Reduced motion", value: "Snap tracking" },
] as const

export function DrawerAnatomyDemo() {
  const [direction, setDirection] = React.useState<Direction>("down")
  const [handle, setHandle] = React.useState<HandleOption>("yes")
  const [modal, setModal] = React.useState<ModalOption>("true")
  const [snaps, setSnaps] = React.useState<SnapOption>("none")
  const [dismiss, setDismiss] = React.useState<DismissOption>("allow")

  const showSwipeHandle = handle === "yes"
  const modalValue = modal === "true" ? true : modal === "false" ? false : "trap-focus"
  const snapPoints = snaps === "steps" ? [...SNAP_POINTS] : undefined
  const disablePointerDismissal = dismiss === "disable"

  const modalProp =
    modal === "true"
      ? ""
      : modal === "false"
        ? "\n  modal={false}"
        : '\n  modal="trap-focus"'
  const handleProp = showSwipeHandle ? "\n  showSwipeHandle" : ""
  const snapsProp =
    snaps === "steps" ? "\n  snapPoints={[0.35, 0.7, 1]}" : ""
  const dismissProp = disablePointerDismissal
    ? "\n  disablePointerDismissal"
    : ""
  const directionProp =
    direction === "down" ? "" : `\n  swipeDirection="${direction}"`

  const code = `<Drawer${directionProp}${handleProp}${modalProp}${snapsProp}${dismissProp}>
  <DrawerTrigger render={<Button />}>Open drawer</DrawerTrigger>
  <DrawerContent>
    <DrawerHeader>
      <DrawerTitle>Filters</DrawerTitle>
      <DrawerDescription>Swipe toward the docked edge to dismiss.</DrawerDescription>
    </DrawerHeader>
    <DrawerFooter>
      <DrawerClose render={<Button variant="outlined" />}>Clear</DrawerClose>
      <DrawerClose render={<Button />}>Apply</DrawerClose>
    </DrawerFooter>
  </DrawerContent>
</Drawer>`

  return (
    <PlaygroundFigure code={code}>
      <PlaygroundStage className="flex-col gap-4 py-12">
        <Drawer
          key={`${direction}-${snaps}-${modal}`}
          swipeDirection={direction}
          showSwipeHandle={showSwipeHandle}
          modal={modalValue}
          snapPoints={snapPoints}
          disablePointerDismissal={disablePointerDismissal}
        >
          <DrawerTrigger render={<Button />}>
            Open {direction} drawer
          </DrawerTrigger>
          <DrawerContent>
            <DrawerHeader>
              <DrawerTitle>Filters</DrawerTitle>
              <DrawerDescription>
                {showSwipeHandle
                  ? "Move along the free edge to track the grip, then swipe to dismiss."
                  : "Swipe the panel toward the docked edge to dismiss."}
              </DrawerDescription>
            </DrawerHeader>

            <div className="flex flex-col gap-2 px-4 py-3">
              {snaps === "steps" ? (
                <div className="flex items-baseline justify-between rounded-lg border border-border bg-muted/40 px-3 py-2.5">
                  <span className="text-xs text-muted-foreground">Snaps</span>
                  <span className="font-mono text-sm font-medium text-foreground tabular-nums">
                    35% · 70% · 100%
                  </span>
                </div>
              ) : null}

              <dl className="divide-y divide-border rounded-lg border border-border">
                {INSPECTOR_ROWS.map((row) => (
                  <div
                    key={row.label}
                    className="flex items-center justify-between px-3 py-2 text-xs"
                  >
                    <dt className="text-muted-foreground">{row.label}</dt>
                    <dd className="font-medium text-foreground">{row.value}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <DrawerFooter>
              <DrawerClose render={<Button variant="outlined" />}>
                Clear
              </DrawerClose>
              <DrawerClose render={<Button />}>Apply</DrawerClose>
            </DrawerFooter>
          </DrawerContent>
        </Drawer>

        <p className="text-xs text-muted-foreground">
          Direction: {direction} · handle {showSwipeHandle ? "on" : "off"} ·
          snaps {snaps === "steps" ? "on" : "off"}
        </p>
      </PlaygroundStage>

      <PlaygroundRow label="Direction">
        <PlaygroundOptions
          label="Swipe direction"
          options={DIRECTIONS}
          value={direction}
          onValueChange={setDirection}
        />
      </PlaygroundRow>

      <PlaygroundRow label="Handle">
        <PlaygroundOptions
          label="Swipe handle"
          options={HANDLE_OPTIONS}
          value={handle}
          onValueChange={setHandle}
        />
      </PlaygroundRow>

      <PlaygroundRow label="Modal">
        <PlaygroundOptions
          label="Modal mode"
          options={MODAL_OPTIONS}
          value={modal}
          onValueChange={setModal}
        />
      </PlaygroundRow>

      <PlaygroundRow label="Snaps">
        <PlaygroundOptions
          label="Snap points"
          options={SNAP_OPTIONS}
          value={snaps}
          onValueChange={setSnaps}
        />
      </PlaygroundRow>

      <PlaygroundRow label="Dismiss">
        <PlaygroundOptions
          label="Outside dismiss"
          options={DISMISS_OPTIONS}
          value={dismiss}
          onValueChange={setDismiss}
        />
      </PlaygroundRow>
    </PlaygroundFigure>
  )
}
