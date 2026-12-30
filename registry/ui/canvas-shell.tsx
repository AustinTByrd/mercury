// @mercury 0.3.0
"use client"

import * as React from "react"
import {
  ArrowsPointingInIcon,
  ArrowsPointingOutIcon,
  MinusIcon,
  PlusIcon,
} from "@heroicons/react/16/solid"

import { Button } from "@/components/ui/button"
import { CANVAS_ZOOM_STEP, useCanvas, useCanvasValue } from "@/components/ui/canvas"
import { Tabs, TabsItem } from "@/components/ui/tabs"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"
import { useElevatedLevel } from "@/lib/elevated"
import { SURFACE_OFFSET, SURFACE_SHADOW_LEVEL, surfaceClasses } from "@/lib/surface-classes"
import { SurfaceProvider } from "@/lib/surface-context"
import { cn } from "@/lib/utils"

const PaneOpenContext = React.createContext(false)

/**
 * A full screen canvas with controls floating in its corners and room for a
 * Pane on the right. What is under the top edge fades out behind the controls.
 */
function CanvasShell({
  paneOpen = false,
  className,
  children,
  ...props
}: React.ComponentProps<"main"> & {
  /** Hides the controls on the right, which an open Pane covers. */
  paneOpen?: boolean
}) {
  return (
    <PaneOpenContext value={paneOpen}>
      <main
        className={cn("relative isolate h-dvh overflow-clip bg-background", className)}
        data-slot="canvas-shell"
        {...props}
      >
        {children}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 z-10 h-24 bg-linear-to-b from-background to-transparent"
        />
      </main>
    </PaneOpenContext>
  )
}

const CORNER = {
  "top-left": "top-[calc(1rem+env(safe-area-inset-top,0px))] left-4 lg:top-7 lg:left-7",
  "top-right": "top-[calc(1rem+env(safe-area-inset-top,0px))] right-4 lg:top-7 lg:right-7",
  "bottom-left": "bottom-[calc(1rem+env(safe-area-inset-bottom,0px))] left-4 lg:bottom-7 lg:left-7",
  "bottom-right":
    "right-4 bottom-[calc(1rem+env(safe-area-inset-bottom,0px))] lg:right-7 lg:bottom-7",
}

/**
 * Holds controls in one corner. Put it inside `Canvas` when they read or move
 * the view, and beside it when they belong to every view.
 */
function CanvasCorner({
  at,
  className,
  ...props
}: React.ComponentProps<"div"> & { at: keyof typeof CORNER }) {
  const covered = React.useContext(PaneOpenContext) && at.endsWith("right")
  return (
    <div
      className={cn(
        "absolute z-20 flex max-w-[calc(100%-2rem)] cursor-default items-center gap-2 transition-opacity duration-(--duration-fast) ease-(--ease-standard) lg:gap-2.5 md:inert:opacity-0",
        CORNER[at],
        className
      )}
      data-slot="canvas-corner"
      inert={covered}
      // Pressing a control never drags the canvas under it.
      onPointerDown={(event) => event.stopPropagation()}
      {...props}
    />
  )
}

/** 48px tall, or 44px on small screens. */
const CONTROL = "h-11 shrink-0 rounded-full border-0 lg:h-12"

function useControlSurface() {
  const level = useElevatedLevel(SURFACE_OFFSET.menu)
  return { level, surface: surfaceClasses(level, SURFACE_SHADOW_LEVEL.menu) }
}

/** One floating pill around several controls. */
function CanvasBar({ className, ...props }: React.ComponentProps<"div">) {
  const { level, surface } = useControlSurface()
  return (
    <SurfaceProvider value={level}>
      <div
        className={cn(CONTROL, surface, "flex items-center p-1 lg:p-1.5", className)}
        data-slot="canvas-bar"
        role="group"
        {...props}
      />
    </SurfaceProvider>
  )
}

/** A floating button. Also works as the trigger of a Menu, Popover, or Dialog. */
function CanvasButton({
  icon,
  label,
  showLabel = "always",
  end,
  display = false,
  className,
  ...props
}: Omit<React.ComponentProps<typeof Button>, "children" | "size" | "variant" | "pill"> & {
  icon?: React.ReactNode
  label: string
  /** `wide` shows only the icon on small screens. `never` moves the label to a tooltip. */
  showLabel?: "always" | "wide" | "never"
  /** After the label, such as a chevron or a shortcut. Hidden along with it. */
  end?: React.ReactNode
  /** Sets the label in the display face, for the name of the app or place. */
  display?: boolean
}) {
  const { surface } = useControlSurface()
  const button = (
    <Button
      aria-label={showLabel === "never" ? label : undefined}
      className={cn(
        CONTROL,
        surface,
        showLabel === "always" && "px-4 lg:px-5",
        showLabel === "wide" && "px-3.5 lg:px-4",
        showLabel === "never" && "w-11 px-0 lg:w-12",
        className
      )}
      variant="ghost"
      {...props}
    >
      {icon}
      {showLabel === "never" ? null : (
        <span
          className={cn(
            "flex items-center gap-2",
            showLabel === "wide" && "max-lg:sr-only",
            icon != null && "lg:pl-0.5"
          )}
        >
          {display ? <span className="font-display text-xl font-normal">{label}</span> : label}
          {end}
        </span>
      )}
    </Button>
  )
  if (showLabel !== "never") return button
  return (
    <Tooltip>
      <TooltipTrigger render={button} />
      <TooltipContent>{label}</TooltipContent>
    </Tooltip>
  )
}

/**
 * Moves between views in the same place. Give each view `role="tabpanel"` and
 * the id `{idPrefix}-panel-{index}`.
 */
function CanvasSwitcher<Value extends string>({
  label,
  views,
  value,
  onValueChange,
  idPrefix,
}: {
  label: string
  views: readonly { value: Value; label: string }[]
  value: Value
  onValueChange: (value: Value) => void
  idPrefix?: string
}) {
  return (
    <CanvasBar className="min-w-0 shrink" role="presentation">
      <Tabs
        aria-label={label}
        className="**:data-[slot=tabs-indicator]:bg-hover **:data-[slot=tabs-indicator]:shadow-none"
        idPrefix={idPrefix}
        onSelect={(index) => onValueChange(views[index].value)}
        selectedIndex={views.findIndex((view) => view.value === value)}
        size="lg"
      >
        {views.map((view, index) => (
          <TabsItem index={index} key={view.value} label={view.label} />
        ))}
      </Tabs>
    </CanvasBar>
  )
}

function ZoomButton({
  label,
  ...props
}: React.ComponentProps<typeof Button> & { label: string }) {
  return (
    <Tooltip>
      <TooltipTrigger
        render={
          <Button
            aria-label={label}
            focusableWhenDisabled
            pill
            size="icon-lg"
            variant="ghost"
            {...props}
          />
        }
      />
      <TooltipContent>{label}</TooltipContent>
    </Tooltip>
  )
}

/** Its own component, so the Button does not animate every new number. */
function ZoomPercent() {
  return <>{useCanvasValue((state) => Math.round(state.zoom * 100))}%</>
}

/** Zoom out, the current zoom, and zoom in. Press the number to go back to 100%. */
function CanvasZoom(props: React.ComponentProps<"div">) {
  const canvas = useCanvas()
  const percent = useCanvasValue((state) => Math.round(state.zoom * 100))
  const zoom = (factor: number) => canvas.zoomBy(factor, undefined, { smooth: true })

  return (
    <CanvasBar aria-label="Zoom" data-slot="canvas-zoom" {...props}>
      <ZoomButton
        disabled={percent <= Math.round(canvas.minZoom * 100)}
        label="Zoom out"
        onClick={() => zoom(1 / CANVAS_ZOOM_STEP)}
      >
        <MinusIcon />
      </ZoomButton>
      <Button
        aria-label={`${percent}%, reset zoom`}
        className="w-13 px-0 tabular-nums"
        onClick={() => zoom(1 / canvas.getState().zoom)}
        pill
        size="lg"
        variant="ghost"
      >
        <ZoomPercent />
      </Button>
      <ZoomButton
        disabled={percent >= Math.round(canvas.maxZoom * 100)}
        label="Zoom in"
        onClick={() => zoom(CANVAS_ZOOM_STEP)}
      >
        <PlusIcon />
      </ZoomButton>
    </CanvasBar>
  )
}

function subscribeFullscreen(onChange: () => void) {
  document.addEventListener("fullscreenchange", onChange)
  return () => document.removeEventListener("fullscreenchange", onChange)
}

const readFullscreen = () => {
  if (!document.fullscreenEnabled) return "unavailable"
  return document.fullscreenElement ? "on" : "off"
}

/** Fills the screen with the page. Not shown where the browser can't, such as on iPhone. */
function CanvasFullscreen() {
  const state = React.useSyncExternalStore(
    subscribeFullscreen,
    readFullscreen,
    () => "unavailable"
  )
  if (state === "unavailable") return null
  const on = state === "on"
  return (
    <CanvasButton
      icon={on ? <ArrowsPointingInIcon /> : <ArrowsPointingOutIcon />}
      label={on ? "Exit full screen" : "Full screen"}
      // The whole page, because menus and dialogs open outside the shell.
      onClick={() =>
        (on ? document.exitFullscreen() : document.documentElement.requestFullscreen()).catch(
          () => {}
        )
      }
      showLabel="never"
    />
  )
}

export {
  CanvasBar,
  CanvasButton,
  CanvasCorner,
  CanvasFullscreen,
  CanvasShell,
  CanvasSwitcher,
  CanvasZoom,
}
