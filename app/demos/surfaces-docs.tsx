"use client"

import * as React from "react"
import {
  ArrowDownIcon,
  CheckIcon,
  ChevronDownIcon,
  XMarkIcon,
} from "@heroicons/react/16/solid"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Menu,
  MenuRadioGroup,
  MenuRadioItem,
} from "@/components/ui/menu"
import {
  concentricRadius,
  concentricStyle,
  useConcentricMinRadius,
} from "@/lib/concentric-radius"
import { Elevated } from "@/lib/elevated"
import { OVERLAY_CORNERS } from "@/lib/smooth-corners"
import {
  SURFACE_BG,
  SURFACE_OFFSET,
  SURFACE_SHADOW_LEVEL,
  surfaceClasses,
} from "@/lib/surface-classes"
import { SurfaceProvider } from "@/lib/surface-context"
import { cn } from "@/lib/utils"

/** Side inset matches `px-5` / `pb-5` (20px). */
const LEVEL_INSET_PX = 20
const LEVEL_OUTER_RADIUS_PX = 32

const DARK_HEX = [
  "#1C1918",
  "#24211F",
  "#2C2926",
  "#33302D",
  "#3A3734",
  "#413E3B",
  "#484542",
  "#4F4C49",
] as const

const LIGHT_HEX = [
  "#F5F2EB",
  "#FAF8F3",
  "#FDFCF8",
  "#FFFFFF",
  "#FFFFFF",
  "#FFFFFF",
  "#FFFFFF",
  "#FFFFFF",
] as const

const ROLES = [
  {
    value: "owner",
    label: "Workspace owner",
    description: "Can change workspace settings and invite new members",
  },
  {
    value: "member",
    label: "Member",
    description: "Can't change workspace settings or invite new members",
  },
  {
    value: "restricted",
    label: "Restricted member",
    description: "Can only see and edit content they created",
  },
] as const

const MENU_ITEMS = ["Favorites", "Recents", "Private"] as const

function PreviewWell({
  children,
  className,
  theme,
}: {
  children: React.ReactNode
  className?: string
  theme?: "light" | "dark"
}) {
  return (
    <div
      className={
        theme === "dark" ? "dark" : theme === "light" ? "light" : undefined
      }
    >
      <div className="overflow-hidden rounded-2xl bg-surface-1 text-foreground shadow-surface-3">
        <div className={cn("relative", className)}>{children}</div>
      </div>
    </div>
  )
}

function RoleMenu({
  value,
  onChange,
  className,
}: {
  value: string
  onChange: (value: string) => void
  className?: string
}) {
  return (
    <div className={cn("flex flex-col p-1", className)} role="menu">
      {ROLES.map((role) => {
        const selected = role.value === value
        return (
          <button
            aria-checked={selected}
            className={cn(
              "flex flex-col items-start rounded-md px-2 py-1.5 text-left",
              selected ? "bg-foreground/10" : "hover:bg-hover"
            )}
            key={role.value}
            onClick={() => onChange(role.value)}
            role="menuitemradio"
            type="button"
          >
            <span className="flex w-full items-center justify-between gap-2 text-sm">
              {role.label}
              {selected ? <CheckIcon className="size-3.5" /> : null}
            </span>
            <span className="text-xs text-muted-foreground">
              {role.description}
            </span>
          </button>
        )
      })}
    </div>
  )
}

export function SurfacesTokensDemo() {
  return (
    <div className="flex flex-col gap-3">
      <PreviewWell className="flex flex-col gap-4 p-6" theme="dark">
        <p className="text-xs font-medium text-muted-foreground">Dark</p>
        <div className="flex flex-wrap gap-3">
          {DARK_HEX.map((hex, index) => {
            const level = index + 1
            return (
              <div className="flex flex-col items-center gap-2" key={`dark-${level}`}>
                <div
                  className={cn("size-14 rounded-xl", surfaceClasses(level))}
                  title={hex}
                />
                <span className="text-xs text-muted-foreground">{level}</span>
              </div>
            )
          })}
        </div>
      </PreviewWell>
      <PreviewWell className="flex flex-col gap-4 p-6" theme="light">
        <p className="text-xs font-medium text-muted-foreground">Light</p>
        <div className="flex flex-wrap gap-3">
          {LIGHT_HEX.map((hex, index) => {
            const level = index + 1
            return (
              <div className="flex flex-col items-center gap-2" key={`light-${level}`}>
                <div
                  className={cn("size-14 rounded-xl", surfaceClasses(level))}
                  title={hex}
                />
                <span className="text-xs text-muted-foreground">{level}</span>
              </div>
            )
          })}
        </div>
      </PreviewWell>
    </div>
  )
}

function DemoMenu() {
  const [selected, setSelected] = React.useState<(typeof MENU_ITEMS)[number]>(
    "Favorites"
  )

  return (
    // Inline surface mirrors MenuPopup so the ladder demo stays visible
    // without portaling three always-open menus into the document body.
    <Menu modal={false}>
      <Elevated
        className="relative w-full min-w-0 overflow-x-hidden overflow-y-auto concentric-p-1 text-foreground"
        corners={OVERLAY_CORNERS.menu}
        offset={SURFACE_OFFSET.menu}
        shadowLevel={SURFACE_SHADOW_LEVEL.menu}
        style={
          {
            // Match MenuPopup: items sit inside padding, so concentric
            // corners must be allowed below the surface radius floor.
            "--concentric-min-radius": "0px",
          } as React.CSSProperties
        }
      >
        <MenuRadioGroup
          onValueChange={(value) =>
            setSelected(value as (typeof MENU_ITEMS)[number])
          }
          value={selected}
        >
          {MENU_ITEMS.map((item) => (
            <MenuRadioItem
              // Static demo: highlight on CSS hover since the popup
              // highlight machine isn't mounted.
              className="hover:bg-hover"
              closeOnClick={false}
              key={item}
              value={item}
            >
              {item}
            </MenuRadioItem>
          ))}
        </MenuRadioGroup>
      </Elevated>
    </Menu>
  )
}

function SubstratePalette({
  bgLevel,
  menuLevel,
}: {
  bgLevel: number
  menuLevel: number
}) {
  return (
    <div className="flex w-full flex-col gap-1">
      <div
        aria-hidden="true"
        className="grid h-7 grid-cols-8 items-end"
      >
        {Array.from({ length: 8 }, (_, index) => {
          const level = index + 1
          const label =
            level === bgLevel ? "BG" : level === menuLevel ? "Menu" : null

          return (
            <div
              className="flex flex-col items-center justify-end gap-0.5"
              key={`marker-${level}`}
            >
              {label ? (
                <>
                  <span className="text-[10px] leading-none text-muted-foreground">
                    {label}
                  </span>
                  <ArrowDownIcon className="size-2.5 text-muted-foreground" />
                </>
              ) : null}
            </div>
          )
        })}
      </div>
      <div
        aria-label={`Background surface ${bgLevel}, menu surface ${menuLevel}`}
        className="flex overflow-hidden rounded-md"
        role="img"
      >
        {Array.from({ length: 8 }, (_, index) => {
          const level = index + 1
          return (
            <div
              className={cn("h-3.5 flex-1", surfaceClasses(level))}
              key={level}
              title={`surface-${level}`}
            />
          )
        })}
      </div>
    </div>
  )
}

function SubstrateColumn({
  title,
  substrate,
}: {
  title: string
  substrate: number
}) {
  const menuLevel = Math.min(substrate + SURFACE_OFFSET.menu, 8)

  return (
    <div className="flex min-w-40 flex-1 flex-col gap-3">
      <p className="text-xs font-medium">{title}</p>
      <SurfaceProvider value={substrate}>
        <div
          className={cn(
            "flex min-h-44 items-start justify-center rounded-xl p-4",
            SURFACE_BG[substrate]
          )}
        >
          <DemoMenu />
        </div>
      </SurfaceProvider>
      <SubstratePalette bgLevel={substrate} menuLevel={menuLevel} />
    </div>
  )
}

export function SurfacesSubstrateDemo() {
  return (
    <PreviewWell className="p-6" theme="dark">
      <div className="flex flex-col gap-3 sm:flex-row">
        <SubstrateColumn substrate={1} title="On the page" />
        <SubstrateColumn substrate={3} title="Inside a popover" />
        <SubstrateColumn substrate={5} title="Inside a dialog" />
      </div>
    </PreviewWell>
  )
}

export function SurfacesElevatedDemo() {
  return (
    <PreviewWell className="p-6">
      <SurfaceProvider value={1}>
        <div className="flex flex-col gap-3">
          <p className="text-xs text-muted-foreground">Page</p>
          <Elevated className="px-5 pb-5 pt-8" offset={1}>
            <p className="mb-3 text-xs text-muted-foreground">Card</p>
            <Elevated className="px-5 pb-5 pt-8" offset={2} shadowLevel={3}>
              <p className="mb-3 text-xs text-muted-foreground">Popover</p>
              <Elevated className="px-5 pb-5 pt-8" offset={2} shadowLevel={3}>
                <p className="text-xs text-muted-foreground">Menu</p>
              </Elevated>
            </Elevated>
          </Elevated>
        </div>
      </SurfaceProvider>
    </PreviewWell>
  )
}

function LevelRangeSlider({
  min,
  max,
  onChange,
}: {
  min: number
  max: number
  onChange: (min: number, max: number) => void
}) {
  const trackRef = React.useRef<HTMLDivElement>(null)
  const dragging = React.useRef<"min" | "max" | null>(null)

  const levelFromClientX = React.useCallback((clientX: number) => {
    const track = trackRef.current
    if (!track) return 1
    const rect = track.getBoundingClientRect()
    const t = Math.min(1, Math.max(0, (clientX - rect.left) / rect.width))
    return Math.round(t * 7) + 1
  }, [])

  const move = React.useCallback(
    (clientX: number) => {
      const next = levelFromClientX(clientX)
      const thumb = dragging.current
      if (thumb === "min") onChange(Math.min(next, max), max)
      if (thumb === "max") onChange(min, Math.max(next, min))
    },
    [levelFromClientX, max, min, onChange]
  )

  React.useEffect(() => {
    const onPointerMove = (event: PointerEvent) => {
      if (!dragging.current) return
      move(event.clientX)
    }
    const onPointerUp = () => {
      dragging.current = null
    }
    window.addEventListener("pointermove", onPointerMove)
    window.addEventListener("pointerup", onPointerUp)
    return () => {
      window.removeEventListener("pointermove", onPointerMove)
      window.removeEventListener("pointerup", onPointerUp)
    }
  }, [move])

  const minPct = ((min - 1) / 7) * 100
  const maxPct = ((max - 1) / 7) * 100

  return (
    <div className="flex w-full max-w-sm flex-col gap-3">
      <div className="flex items-center justify-between text-xs text-muted-foreground">
        <span>
          {min} — {max}
        </span>
      </div>
      <div className="px-1.5">
        <div
          className="relative h-6 cursor-pointer"
          onPointerDown={(event) => {
            const next = levelFromClientX(event.clientX)
            const distMin = Math.abs(next - min)
            const distMax = Math.abs(next - max)
            dragging.current = distMin <= distMax ? "min" : "max"
            move(event.clientX)
          }}
          ref={trackRef}
        >
          <div className="absolute inset-x-0 top-1/2 h-1 -translate-y-1/2 rounded-full bg-foreground/15" />
          <div
            className="absolute top-1/2 h-1 -translate-y-1/2 rounded-full bg-foreground/40"
            style={{ left: `${minPct}%`, width: `${maxPct - minPct}%` }}
          />
          {Array.from({ length: 8 }, (_, index) => (
            <span
              className="absolute top-1/2 size-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-foreground/30"
              key={index}
              style={{ left: `${(index / 7) * 100}%` }}
            />
          ))}
          <button
            aria-label="Minimum surface"
            aria-orientation="horizontal"
            aria-valuemax={max}
            aria-valuemin={1}
            aria-valuenow={min}
            className="absolute top-1/2 size-4 -translate-x-1/2 -translate-y-1/2 rounded-full bg-foreground shadow-sm"
            onKeyDown={(event) => {
              if (event.key === "ArrowRight" || event.key === "ArrowUp") {
                event.preventDefault()
                onChange(Math.min(max, min + 1), max)
              } else if (event.key === "ArrowLeft" || event.key === "ArrowDown") {
                event.preventDefault()
                onChange(Math.max(1, min - 1), max)
              } else if (event.key === "Home") {
                event.preventDefault()
                onChange(1, max)
              } else if (event.key === "End") {
                event.preventDefault()
                onChange(max, max)
              }
            }}
            onPointerDown={(event) => {
              event.stopPropagation()
              dragging.current = "min"
            }}
            role="slider"
            style={{ left: `${minPct}%` }}
            type="button"
          />
          <button
            aria-label="Maximum surface"
            aria-orientation="horizontal"
            aria-valuemax={8}
            aria-valuemin={min}
            aria-valuenow={max}
            className="absolute top-1/2 size-4 -translate-x-1/2 -translate-y-1/2 rounded-full bg-foreground shadow-sm"
            onKeyDown={(event) => {
              if (event.key === "ArrowRight" || event.key === "ArrowUp") {
                event.preventDefault()
                onChange(min, Math.min(8, max + 1))
              } else if (event.key === "ArrowLeft" || event.key === "ArrowDown") {
                event.preventDefault()
                onChange(min, Math.max(min, max - 1))
              } else if (event.key === "Home") {
                event.preventDefault()
                onChange(min, min)
              } else if (event.key === "End") {
                event.preventDefault()
                onChange(min, 8)
              }
            }}
            onPointerDown={(event) => {
              event.stopPropagation()
              dragging.current = "max"
            }}
            role="slider"
            style={{ left: `${maxPct}%` }}
            type="button"
          />
        </div>
      </div>
    </div>
  )
}

function NestedSurfaceLevels({
  levels,
  floor,
  radius,
}: {
  levels: number[]
  floor: number
  radius: number
}) {
  if (levels.length === 0) return null

  const [level, ...rest] = levels
  const childRadius = concentricRadius(radius, LEVEL_INSET_PX, 0, floor)

  return (
    <div
      className={cn("relative w-full px-5 pb-5 pt-8", surfaceClasses(level))}
      style={{
        borderRadius: radius,
        ...concentricStyle({
          radius,
          padding: LEVEL_INSET_PX,
          applyRadius: false,
        }),
      }}
    >
      <p className="absolute inset-x-0 top-0 flex h-8 items-center justify-center text-xs text-muted-foreground">
        surface-{level}
      </p>
      <NestedSurfaceLevels
        floor={floor}
        levels={rest}
        radius={childRadius}
      />
    </div>
  )
}

export function SurfacesLevelsDemo() {
  const [min, setMin] = React.useState(1)
  const [max, setMax] = React.useState(4)
  const floor = useConcentricMinRadius()
  const levels = Array.from({ length: max - min + 1 }, (_, index) => min + index)
  const outerRadius = Math.max(LEVEL_OUTER_RADIUS_PX, floor)

  return (
    <PreviewWell className="flex flex-col items-center gap-8 p-8">
      <div className="w-full">
        <NestedSurfaceLevels floor={floor} levels={levels} radius={outerRadius} />
      </div>
      <LevelRangeSlider
        max={max}
        min={min}
        onChange={(nextMin, nextMax) => {
          setMin(nextMin)
          setMax(nextMax)
        }}
      />
    </PreviewWell>
  )
}

export function SurfacesInviteDemo() {
  return (
    <PreviewWell className="flex min-h-[32rem] items-center justify-center p-8">
      <SurfaceProvider value={1}>
        <Elevated className="w-[min(100%,20rem)] rounded-xl p-4" offset={4} shadowLevel={5}>
          <InviteDialogContents />
        </Elevated>
      </SurfaceProvider>
    </PreviewWell>
  )
}

function InviteDialogContents() {
  const [role, setRole] = React.useState("member")
  const current = ROLES.find((item) => item.value === role) ?? ROLES[1]

  return (
    <>
      <div className="mb-4 flex items-start justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <span className="flex size-8 items-center justify-center rounded-full bg-foreground/10 text-xs font-medium">
            M
          </span>
          <p className="text-sm font-medium">Invite to your workspace</p>
        </div>
        <span className="text-muted-foreground">
          <XMarkIcon className="size-4" />
        </span>
      </div>
      <div className="flex flex-col gap-3">
        <label className="flex flex-col gap-1.5 text-sm">
          Email
          <Input placeholder="email@gmail.com, email2@gmail.com..." readOnly />
        </label>
        <div className="flex flex-col gap-1.5">
          <p className="text-sm">Select role</p>
          <button
            className="flex h-8 w-full items-center justify-between rounded-lg border border-input px-2.5 text-sm"
            type="button"
          >
            {current.label}
            <ChevronDownIcon className="size-4 text-muted-foreground" />
          </button>
          <Elevated className="rounded-lg" offset={2} shadowLevel={3}>
            <RoleMenu onChange={setRole} value={role} />
          </Elevated>
        </div>
        <div className="flex justify-end gap-2 pt-1">
          <Button size="sm" variant="ghost">
            Cancel
          </Button>
          <Button disabled size="sm">
            Send invites
          </Button>
        </div>
      </div>
    </>
  )
}
