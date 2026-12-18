// @mercury 0.3.0
"use client"

import * as React from "react"
import { Menu as MenuPrimitive } from "@base-ui/react/menu"
import { CheckIcon, ChevronRightIcon } from "@heroicons/react/16/solid"

import { cn } from "@/lib/utils"
import { useElevatedLevel } from "@/lib/elevated"
import {
  OVERLAY_CORNERS,
  cornersCssRadius,
  useCornerRef,
} from "@/lib/smooth-corners"
import {
  SURFACE_OFFSET,
  SURFACE_SHADOW_LEVEL,
  surfaceClasses,
} from "@/lib/surface-classes"
import { SurfaceProvider } from "@/lib/surface-context"
import { emitSound, type SoundCue } from "@/lib/theme"

/** How long the picked row blinks (off, then on again) before the menu closes. */
const BLINK_MS = 200

type MenuPick = {
  blink: boolean
  close: () => void
  markPicked: () => void
}

const MenuPickContext = React.createContext<MenuPick | null>(null)

/**
 * Flashes the picked row's highlight off and back on in hard steps, like a
 * Mac menu. Resolves when the blink is over. Reduced motion skips it.
 */
async function blinkElement(element: HTMLElement) {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return

  const computed = getComputedStyle(element).backgroundColor
  const on =
    computed === "rgba(0, 0, 0, 0)" || computed === "transparent"
      ? "var(--hover)"
      : computed
  const step = "steps(1, end)"

  const animation = element.animate(
    [
      { backgroundColor: on, offset: 0, easing: step },
      { backgroundColor: "transparent", offset: 1 / 3, easing: step },
      { backgroundColor: on, offset: 2 / 3 },
      { backgroundColor: on, offset: 1 },
    ],
    { duration: BLINK_MS }
  )
  await animation.finished.catch(() => {})
}

/**
 * Wraps an item's click so the pick blinks before the menu closes and the
 * action runs. Items that stay open (checkbox, radio), menus with
 * `blink={false}`, and items rendered outside a `Menu` pass straight through
 * to Base UI.
 */
function useBlinkPick<E extends HTMLElement>({
  closeOnClick,
  onClick,
  cue = "select",
}: {
  closeOnClick: boolean
  onClick?: React.MouseEventHandler<E>
  cue?: SoundCue
}) {
  const pick = React.useContext(MenuPickContext)
  const picked = React.useRef(false)
  const blinks = Boolean(pick?.blink) && closeOnClick

  const handleClick = React.useCallback(
    async (event: React.MouseEvent<E>) => {
      if (!pick || !blinks) {
        emitSound(cue, { emphasis: "subtle" })
        if (closeOnClick) pick?.markPicked()
        onClick?.(event)
        return
      }
      if (picked.current) return
      picked.current = true
      emitSound(cue, { emphasis: "subtle" })
      pick.markPicked()
      await blinkElement(event.currentTarget)
      pick.close()
      onClick?.(event)
      picked.current = false
    },
    [blinks, closeOnClick, cue, onClick, pick]
  )

  return { closeOnClick: blinks ? false : closeOnClick, onClick: handleClick }
}

function Menu<Payload>({
  blink = true,
  actionsRef,
  onOpenChange,
  ...props
}: MenuPrimitive.Root.Props<Payload> & {
  /** Blink the picked item before the menu closes. Set false to close at once. */
  blink?: boolean
}) {
  const ownActionsRef = React.useRef<MenuPrimitive.Root.Actions | null>(null)
  const resolvedActionsRef = actionsRef ?? ownActionsRef
  const pickedCloseRef = React.useRef(false)
  const close = React.useCallback(
    () => resolvedActionsRef.current?.close(),
    [resolvedActionsRef]
  )
  const markPicked = React.useCallback(() => {
    pickedCloseRef.current = true
  }, [])
  const pick = React.useMemo(
    () => ({ blink, close, markPicked }),
    [blink, close, markPicked]
  )

  return (
    <MenuPickContext.Provider value={pick}>
      <MenuPrimitive.Root
        actionsRef={resolvedActionsRef}
        onOpenChange={(open, details) => {
          if (open) {
            pickedCloseRef.current = false
            emitSound("open", { emphasis: "subtle" })
          } else if (pickedCloseRef.current) {
            pickedCloseRef.current = false
          } else {
            emitSound("close", { emphasis: "subtle" })
          }
          onOpenChange?.(open, details)
        }}
        {...props}
      />
    </MenuPickContext.Provider>
  )
}

const menuMotionClassName =
  "relative isolate z-50 w-fit origin-(--transform-origin) duration-100 data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95"

const menuSlideClassName =
  "data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2"

const menuSurfaceClassName =
  "relative max-h-(--available-height) w-max overflow-x-hidden overflow-y-auto concentric-p-1 text-foreground"

function MenuPopup({
  className,
  motionClassName,
  minWidthClassName,
  slot,
  ref: forwardedRef,
  children,
  ...props
}: MenuPrimitive.Popup.Props & {
  motionClassName?: string
  minWidthClassName: string
  slot: string
}) {
  const level = useElevatedLevel(SURFACE_OFFSET.menu)
  const ref = useCornerRef(OVERLAY_CORNERS.menu)
  const cssRadius = cornersCssRadius(OVERLAY_CORNERS.menu)

  return (
    <MenuPrimitive.Popup
      ref={forwardedRef}
      data-slot={slot}
      className={cn(menuMotionClassName, motionClassName)}
      {...props}
    >
      <div
        ref={ref}
        data-slot="menu-surface"
        className={cn(
          menuSurfaceClassName,
          minWidthClassName,
          surfaceClasses(level, SURFACE_SHADOW_LEVEL.menu),
          className
        )}
        style={
          {
            "--concentric-radius": cssRadius,
            // Items sit 4px inside the surface; drop the radius floor so they
            // get the true concentric corner (outer - padding) instead of
            // clamping back up to the surface radius.
            "--concentric-min-radius": "0px",
            borderRadius: cssRadius,
          } as React.CSSProperties
        }
      >
        <SurfaceProvider value={level}>{children}</SurfaceProvider>
      </div>
    </MenuPrimitive.Popup>
  )
}

function MenuTrigger({ className, ...props }: MenuPrimitive.Trigger.Props) {
  return (
    <MenuPrimitive.Trigger
      data-slot="menu-trigger"
      data-sound="off"
      className={cn(className)}
      {...props}
    />
  )
}

function MenuContent({
  className,
  side = "bottom",
  sideOffset = 4,
  align = "start",
  alignOffset = 0,
  ref: forwardedRef,
  children,
  ...props
}: MenuPrimitive.Popup.Props &
  Pick<
    MenuPrimitive.Positioner.Props,
    "align" | "alignOffset" | "side" | "sideOffset"
  >) {
  return (
    <MenuPrimitive.Portal>
      <MenuPrimitive.Positioner
        align={align}
        alignOffset={alignOffset}
        className="isolate z-50"
        side={side}
        sideOffset={sideOffset}
      >
        <MenuPopup
          ref={forwardedRef}
          className={className}
          minWidthClassName="min-w-40"
          motionClassName={menuSlideClassName}
          slot="menu-content"
          {...props}
        >
          {children}
        </MenuPopup>
      </MenuPrimitive.Positioner>
    </MenuPrimitive.Portal>
  )
}

function MenuGroup({ className, ...props }: MenuPrimitive.Group.Props) {
  return (
    <MenuPrimitive.Group
      data-slot="menu-group"
      className={cn(className)}
      {...props}
    />
  )
}

function MenuLabel({ className, ...props }: MenuPrimitive.GroupLabel.Props) {
  return (
    <MenuPrimitive.GroupLabel
      data-slot="menu-label"
      className={cn("px-1.5 py-1 text-xs text-muted-foreground", className)}
      {...props}
    />
  )
}

function MenuItem({
  className,
  inset,
  variant = "default",
  closeOnClick = true,
  onClick,
  ...props
}: MenuPrimitive.Item.Props & {
  inset?: boolean
  variant?: "default" | "destructive"
}) {
  const pick = useBlinkPick<HTMLDivElement>({ closeOnClick, onClick })

  return (
    <MenuPrimitive.Item
      data-slot="menu-item"
      data-inset={inset ? "" : undefined}
      data-variant={variant}
      className={cn(
        "relative flex cursor-default items-center gap-1.5 rounded-concentric px-1.5 py-1 text-sm outline-hidden select-none focus:bg-hover data-disabled:pointer-events-none data-disabled:opacity-50 data-highlighted:bg-hover data-[variant=destructive]:text-destructive data-[variant=destructive]:focus:bg-destructive/10 data-inset:pl-7 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        className
      )}
      {...props}
      closeOnClick={pick.closeOnClick}
      onClick={pick.onClick}
    />
  )
}

function MenuCheckboxItem({
  className,
  children,
  checked,
  closeOnClick = false,
  onClick,
  ...props
}: MenuPrimitive.CheckboxItem.Props) {
  const pick = useBlinkPick<HTMLDivElement>({
    closeOnClick,
    onClick,
    cue: "toggle",
  })

  return (
    <MenuPrimitive.CheckboxItem
      data-slot="menu-checkbox-item"
      checked={checked}
      className={cn(
        "relative flex cursor-default items-center gap-1.5 rounded-concentric py-1 pr-1.5 pl-7 text-sm outline-hidden select-none focus:bg-hover data-disabled:pointer-events-none data-disabled:opacity-50 data-highlighted:bg-hover [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        className
      )}
      {...props}
      closeOnClick={pick.closeOnClick}
      onClick={pick.onClick}
    >
      <span className="pointer-events-none absolute left-1.5 flex size-4 items-center justify-center">
        <MenuPrimitive.CheckboxItemIndicator>
          <CheckIcon />
        </MenuPrimitive.CheckboxItemIndicator>
      </span>
      {children}
    </MenuPrimitive.CheckboxItem>
  )
}

function MenuRadioGroup({
  className,
  ...props
}: MenuPrimitive.RadioGroup.Props) {
  return (
    <MenuPrimitive.RadioGroup
      data-slot="menu-radio-group"
      className={cn(className)}
      {...props}
    />
  )
}

function MenuRadioItem({
  className,
  children,
  closeOnClick = false,
  onClick,
  ...props
}: MenuPrimitive.RadioItem.Props) {
  const pick = useBlinkPick<HTMLDivElement>({ closeOnClick, onClick })

  return (
    <MenuPrimitive.RadioItem
      data-slot="menu-radio-item"
      className={cn(
        "relative flex cursor-default items-center gap-1.5 rounded-concentric py-1 pr-1.5 pl-7 text-sm outline-hidden select-none focus:bg-hover data-disabled:pointer-events-none data-disabled:opacity-50 data-highlighted:bg-hover [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        className
      )}
      {...props}
      closeOnClick={pick.closeOnClick}
      onClick={pick.onClick}
    >
      <span className="pointer-events-none absolute left-1.5 flex size-4 items-center justify-center">
        <MenuPrimitive.RadioItemIndicator>
          <CheckIcon />
        </MenuPrimitive.RadioItemIndicator>
      </span>
      {children}
    </MenuPrimitive.RadioItem>
  )
}

function MenuSeparator({
  className,
  ...props
}: MenuPrimitive.Separator.Props) {
  return (
    <MenuPrimitive.Separator
      data-slot="menu-separator"
      className={cn("-mx-1 my-1 h-px bg-border", className)}
      {...props}
    />
  )
}

function MenuShortcut({
  className,
  ...props
}: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="menu-shortcut"
      className={cn(
        "ml-auto text-xs tracking-widest text-muted-foreground",
        className
      )}
      {...props}
    />
  )
}

function MenuSub({ ...props }: MenuPrimitive.SubmenuRoot.Props) {
  return <MenuPrimitive.SubmenuRoot data-slot="menu-sub" {...props} />
}

function MenuSubTrigger({
  className,
  inset,
  children,
  ...props
}: MenuPrimitive.SubmenuTrigger.Props & { inset?: boolean }) {
  return (
    <MenuPrimitive.SubmenuTrigger
      data-slot="menu-sub-trigger"
      data-inset={inset ? "" : undefined}
      className={cn(
        "flex cursor-default items-center gap-1.5 rounded-concentric px-1.5 py-1 text-sm outline-hidden select-none focus:bg-hover data-highlighted:bg-hover data-open:bg-hover data-inset:pl-7 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        className
      )}
      {...props}
    >
      {children}
      <ChevronRightIcon className="ml-auto" data-icon="inline-end" />
    </MenuPrimitive.SubmenuTrigger>
  )
}

function MenuSubContent({
  className,
  side = "right",
  sideOffset = 0,
  align = "start",
  alignOffset = -4,
  ref: forwardedRef,
  children,
  ...props
}: MenuPrimitive.Popup.Props &
  Pick<
    MenuPrimitive.Positioner.Props,
    "align" | "alignOffset" | "side" | "sideOffset"
  >) {
  return (
    <MenuPrimitive.Portal>
      <MenuPrimitive.Positioner
        align={align}
        alignOffset={alignOffset}
        className="isolate z-50"
        side={side}
        sideOffset={sideOffset}
      >
        <MenuPopup
          ref={forwardedRef}
          className={className}
          minWidthClassName="min-w-32"
          slot="menu-sub-content"
          {...props}
        >
          {children}
        </MenuPopup>
      </MenuPrimitive.Positioner>
    </MenuPrimitive.Portal>
  )
}

export {
  Menu,
  MenuTrigger,
  MenuContent,
  MenuGroup,
  MenuLabel,
  MenuItem,
  MenuCheckboxItem,
  MenuRadioGroup,
  MenuRadioItem,
  MenuSeparator,
  MenuShortcut,
  MenuSub,
  MenuSubTrigger,
  MenuSubContent,
}
