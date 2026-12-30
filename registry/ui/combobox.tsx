// @mercury 0.3.0
"use client"

import * as React from "react"
import { Combobox as ComboboxPrimitive } from "@base-ui/react/combobox"
import { cn } from "@/lib/utils"
import { useElevatedLevel } from "@/lib/elevated"
import {
  OVERLAY_CORNERS,
  cornersCssRadius,
  useCornerRef,
} from "@/lib/smooth-corners"
import { SURFACE_OFFSET, SURFACE_SHADOW_LEVEL, surfaceClasses } from "@/lib/surface-classes"
import { SurfaceProvider } from "@/lib/surface-context"
import { emitSound } from "@/lib/theme"
import { CheckIcon, ChevronDownIcon } from "@heroicons/react/16/solid"

function Combobox<Value, Multiple extends boolean | undefined = false>({
  onOpenChange,
  onValueChange,
  ...props
}: ComboboxPrimitive.Root.Props<Value, Multiple>) {
  const pickedRef = React.useRef(false)

  return (
    <ComboboxPrimitive.Root
      onOpenChange={(open, details) => {
        if (open) {
          pickedRef.current = false
          emitSound("open", { emphasis: "subtle" })
        } else if (pickedRef.current) {
          pickedRef.current = false
        } else {
          emitSound("close", { emphasis: "subtle" })
        }
        onOpenChange?.(open, details)
      }}
      onValueChange={(value, details) => {
        pickedRef.current = true
        emitSound("select", { emphasis: "subtle" })
        onValueChange?.(value, details)
      }}
      {...props}
    />
  )
}

function ComboboxValue({
  className,
  ...props
}: ComboboxPrimitive.Value.Props & { className?: string }) {
  return (
    <span className={cn("contents", className)}>
      <ComboboxPrimitive.Value {...props} />
    </span>
  )
}

function ComboboxInputGroup({
  className,
  ref: forwardedRef,
  ...props
}: ComboboxPrimitive.InputGroup.Props) {
  return (
    <ComboboxPrimitive.InputGroup
      ref={forwardedRef}
      data-slot="combobox-input-group"
      className={cn(
        "flex w-full min-w-0 items-center gap-1 rounded-sm border border-input bg-transparent text-sm transition-colors outline-none focus-within:border-foreground/40 in-data-[focus-style=ring]:focus-within:border-ring in-data-[focus-style=ring]:focus-within:ring-3 in-data-[focus-style=ring]:focus-within:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 data-disabled:cursor-not-allowed data-disabled:opacity-50 dark:bg-input/30 dark:focus-within:bg-input/50 dark:aria-invalid:border-destructive/50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        className,
      )}
      {...props}
    />
  )
}

function ComboboxInput({
  className,
  ref: forwardedRef,
  ...props
}: ComboboxPrimitive.Input.Props) {
  return (
    <ComboboxPrimitive.Input
      ref={forwardedRef}
      data-slot="combobox-input"
      className={cn(
        "min-w-0 flex-1 bg-transparent py-2 pl-2.5 text-sm outline-none placeholder:text-muted-foreground disabled:cursor-not-allowed disabled:opacity-50",
        className,
      )}
      {...props}
    />
  )
}

function ComboboxTrigger({
  className,
  children,
  ref: forwardedRef,
  ...props
}: ComboboxPrimitive.Trigger.Props) {
  return (
    <ComboboxPrimitive.Trigger
      ref={forwardedRef}
      data-slot="combobox-trigger"
      data-sound="off"
      className={cn(
        "inline-flex size-8 shrink-0 cursor-default items-center justify-center rounded-xs text-muted-foreground outline-none select-none hover:text-foreground focus-visible:text-foreground focus-visible:bg-hover in-data-[focus-style=ring]:focus-visible:bg-transparent in-data-[focus-style=ring]:focus-visible:ring-2 in-data-[focus-style=ring]:focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50",
        className,
      )}
      {...props}
    >
      {children ?? <ChevronDownIcon className="size-4" />}
    </ComboboxPrimitive.Trigger>
  )
}

function ComboboxIcon({
  className,
  ...props
}: ComboboxPrimitive.Icon.Props) {
  return (
    <ComboboxPrimitive.Icon
      data-slot="combobox-icon"
      className={cn("text-muted-foreground", className)}
      render={<ChevronDownIcon className="pointer-events-none size-4" />}
      {...props}
    />
  )
}

function ComboboxContent({
  className,
  children,
  side = "bottom",
  sideOffset = 4,
  align = "center",
  alignOffset = 0,
  style,
  ref: forwardedRef,
  ...props
}: ComboboxPrimitive.Popup.Props &
  Pick<
    ComboboxPrimitive.Positioner.Props,
    "align" | "alignOffset" | "side" | "sideOffset"
  >) {
  const level = useElevatedLevel(SURFACE_OFFSET.menu)
  const ref = useCornerRef(OVERLAY_CORNERS.menu, forwardedRef)
  const cssRadius = cornersCssRadius(OVERLAY_CORNERS.menu)

  return (
    <ComboboxPrimitive.Portal>
      <ComboboxPrimitive.Positioner
        side={side}
        sideOffset={sideOffset}
        align={align}
        alignOffset={alignOffset}
        className="isolate z-50"
      >
        <ComboboxPrimitive.Popup
          ref={ref}
          data-slot="combobox-content"
          className={cn(
            "relative isolate z-50 max-h-(--available-height) w-(--anchor-width) min-w-36 origin-(--transform-origin) overflow-x-hidden overflow-y-auto concentric-inset-1 p-1 text-foreground duration-100 data-[side=bottom]:slide-in-from-top-2 data-[side=inline-end]:slide-in-from-left-2 data-[side=inline-start]:slide-in-from-right-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95",
            surfaceClasses(level, SURFACE_SHADOW_LEVEL.menu),
            className,
          )}
          {...props}
          style={(state) => ({
            ...({ "--concentric-radius": cssRadius } as React.CSSProperties),
            borderRadius: cssRadius,
            ...(typeof style === "function" ? style(state) : style),
          })}
        >
          <SurfaceProvider value={level}>{children}</SurfaceProvider>
        </ComboboxPrimitive.Popup>
      </ComboboxPrimitive.Positioner>
    </ComboboxPrimitive.Portal>
  )
}

function ComboboxList({
  className,
  ...props
}: ComboboxPrimitive.List.Props) {
  return (
    <ComboboxPrimitive.List
      data-slot="combobox-list"
      className={cn("scroll-my-1", className)}
      {...props}
    />
  )
}

function ComboboxItem({
  className,
  children,
  ref: forwardedRef,
  ...props
}: ComboboxPrimitive.Item.Props) {
  return (
    <ComboboxPrimitive.Item
      ref={forwardedRef}
      data-slot="combobox-item"
      className={cn(
        "relative flex w-full cursor-default items-center gap-1.5 rounded-concentric py-1 pr-8 pl-1.5 text-sm outline-hidden select-none data-highlighted:bg-accent data-highlighted:text-accent-foreground data-disabled:pointer-events-none data-disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        className,
      )}
      {...props}
    >
      <span className="flex flex-1 shrink-0 gap-2 whitespace-nowrap">{children}</span>
      <ComboboxPrimitive.ItemIndicator
        render={
          <span className="pointer-events-none absolute right-2 flex size-4 items-center justify-center" />
        }
      >
        <CheckIcon className="pointer-events-none" />
      </ComboboxPrimitive.ItemIndicator>
    </ComboboxPrimitive.Item>
  )
}

function ComboboxEmpty({
  className,
  ...props
}: ComboboxPrimitive.Empty.Props) {
  return (
    <ComboboxPrimitive.Empty
      data-slot="combobox-empty"
      className={cn("concentric-p-1 py-3 text-center text-sm text-muted-foreground empty:p-0", className)}
      {...props}
    />
  )
}

export {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxIcon,
  ComboboxInput,
  ComboboxInputGroup,
  ComboboxItem,
  ComboboxList,
  ComboboxTrigger,
  ComboboxValue,
}