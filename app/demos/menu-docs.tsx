"use client"

import * as React from "react"
import { createPortal } from "react-dom"
import {
  CheckIcon,
  DocumentTextIcon,
  EllipsisHorizontalIcon,
  XMarkIcon,
} from "@heroicons/react/16/solid"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import {
  Menu,
  MenuCheckboxItem,
  MenuContent,
  MenuGroup,
  MenuItem,
  MenuLabel,
  MenuRadioGroup,
  MenuRadioItem,
  MenuSeparator,
  MenuShortcut,
  MenuSub,
  MenuSubContent,
  MenuSubTrigger,
  MenuTrigger,
} from "@/components/ui/menu"
import { DocsExample } from "@/components/site/docs-article"

// x/y are page coordinates (viewport rect + scroll), so the cursor scrolls with the page.
type CursorState = { x: number; y: number; visible: boolean; pressed: boolean }

const HIDDEN_CURSOR: CursorState = { x: 0, y: 0, visible: false, pressed: false }

const wait = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms))

async function until<T>(read: () => T | null | undefined, timeout = 1500) {
  const start = performance.now()
  while (performance.now() - start < timeout) {
    const value = read()
    if (value) return value
    await wait(16)
  }
  return null
}

const subscribeNothing = () => () => {}

function ScriptedCursor({ cursor }: { cursor: CursorState }) {
  const mounted = React.useSyncExternalStore(
    subscribeNothing,
    () => true,
    () => false
  )
  if (!mounted) return null

  return createPortal(
    <svg
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute top-0 left-0 z-[100] size-5 drop-shadow-sm transition-[transform,opacity] duration-[650ms] ease-[cubic-bezier(0.32,0.72,0,1)]",
        cursor.visible ? "opacity-100" : "opacity-0 duration-200"
      )}
      style={{
        transform: `translate(${cursor.x}px, ${cursor.y}px) scale(${cursor.pressed ? 0.85 : 1})`,
        transformOrigin: "top left",
      }}
      viewBox="0 0 20 20"
    >
      <path
        d="M3 2l12 6.2-5.3 1.6L7.4 15z"
        fill="var(--foreground)"
        stroke="var(--background)"
        strokeLinejoin="round"
        strokeWidth="1.4"
      />
    </svg>,
    document.body
  )
}

/**
 * One file row with a "…" menu. A scripted cursor opens it and picks
 * Duplicate, then Rename, by clicking the real items. `blinks` turns the
 * menu's blink on or off.
 */
function FileMenuCard({
  blinks,
  run,
}: {
  blinks: boolean
  run: { id: number; active: boolean }
}) {
  const [open, setOpen] = React.useState(false)
  const [cursor, setCursor] = React.useState(HIDDEN_CURSOR)
  const cardRef = React.useRef<HTMLDivElement>(null)
  const triggerRef = React.useRef<HTMLButtonElement>(null)
  const popupRef = React.useRef<HTMLDivElement>(null)

  React.useEffect(() => {
    if (!run.active) return
    let cancelled = false
    const alive = () => !cancelled

    const moveTo = (element: Element | null, fx = 0.5, fy = 0.5) => {
      if (!element) return
      const rect = element.getBoundingClientRect()
      setCursor((c) => ({
        ...c,
        visible: true,
        x: window.scrollX + rect.left + rect.width * fx,
        y: window.scrollY + rect.top + rect.height * fy,
      }))
    }
    const press = async () => {
      setCursor((c) => ({ ...c, pressed: true }))
      await wait(120)
      setCursor((c) => ({ ...c, pressed: false }))
    }

    ;(async () => {
      setOpen(false)
      const card = cardRef.current?.getBoundingClientRect()
      if (card) {
        setCursor({
          x: window.scrollX + card.left + card.width * 0.3,
          y: window.scrollY + card.top + card.height * 0.8,
          visible: true,
          pressed: false,
        })
      }
      await wait(500)

      for (const name of ["Duplicate", "Rename"]) {
        if (!alive()) return
        moveTo(triggerRef.current, 0.5, 0.6)
        await wait(850)
        if (!alive()) return
        await press()
        setOpen(true)

        const popup = await until(() => popupRef.current)
        await wait(250)
        const item = popup
          ? [...popup.querySelectorAll<HTMLElement>('[role="menuitem"]')].find(
              (el) => el.textContent === name
            )
          : null
        if (!alive() || !item) return
        moveTo(item, 0.35, 0.6)
        await wait(750)
        if (!alive()) return
        item.focus({ preventScroll: true })
        await wait(250)
        await press()
        if (!alive()) return
        item.click()
        await until(() => (popupRef.current ? null : true), 2000)
        await wait(500)
      }

      if (!alive()) return
      moveTo(cardRef.current, 0.3, 0.8)
      await wait(900)
      if (alive()) setCursor((c) => ({ ...c, visible: false }))
    })()

    return () => {
      cancelled = true
      setCursor((c) => ({ ...c, visible: false }))
    }
  }, [run])

  return (
    <div
      ref={cardRef}
      className="relative flex h-64 flex-col items-center rounded-2xl border border-border bg-card px-4 pt-14"
    >
      <div className="flex h-11 w-full max-w-60 items-center gap-2 rounded-xl border border-border bg-surface-3 pr-1.5 pl-3 text-sm shadow-xs">
        <DocumentTextIcon className="size-4 text-muted-foreground" />
        <span className="flex-1">Plan.pdf</span>
        <Menu blink={blinks} modal={false} open={open} onOpenChange={setOpen}>
          <MenuTrigger
            render={
              <Button
                ref={triggerRef}
                aria-label="More actions"
                size="icon-sm"
                variant="ghost"
              />
            }
          >
            <EllipsisHorizontalIcon />
          </MenuTrigger>
          <MenuContent ref={popupRef} align="end" className="w-44">
            <MenuItem>Rename</MenuItem>
            <MenuItem>Duplicate</MenuItem>
            <MenuSeparator />
            <MenuItem variant="destructive">Move to trash</MenuItem>
          </MenuContent>
        </Menu>
      </div>
      <p className="absolute inset-x-0 bottom-3 text-center text-xs text-muted-foreground">
        Watch the cursor
      </p>
      <ScriptedCursor cursor={cursor} />
    </div>
  )
}

function Verdict({ good, children }: { good: boolean; children: string }) {
  return (
    <div className="flex items-center justify-center gap-3">
      <span
        className={cn(
          "flex size-6 items-center justify-center rounded-full text-background ring-4",
          good ? "bg-chart-2 ring-chart-2/20" : "bg-destructive ring-destructive/20"
        )}
      >
        {good ? <CheckIcon className="size-3.5" /> : <XMarkIcon className="size-3.5" />}
      </span>
      <span className="text-xs text-muted-foreground">{children}</span>
    </div>
  )
}

export function MenuBlinkDemo() {
  const [run, setRun] = React.useState({ id: 0, active: false })
  const rootRef = React.useRef<HTMLDivElement>(null)

  const play = () => setRun((r) => ({ id: r.id + 1, active: true }))
  const stop = () => setRun((r) => ({ id: r.id + 1, active: false }))

  // Start once when the demo scrolls into view, unless motion is reduced.
  React.useEffect(() => {
    const root = rootRef.current
    if (!root || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        observer.disconnect()
        play()
      },
      { threshold: 0.6 }
    )
    observer.observe(root)
    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={rootRef}
      className="flex flex-col gap-4"
      onPointerDownCapture={stop}
    >
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div className="flex flex-col gap-4">
          <FileMenuCard blinks={false} run={run} />
          <Verdict good={false}>Closes the moment you pick</Verdict>
        </div>
        <div className="flex flex-col gap-4">
          <FileMenuCard blinks run={run} />
          <Verdict good>Blinks the pick, then closes</Verdict>
        </div>
      </div>
      <p className="text-center text-xs text-muted-foreground">
        The cursor picks Duplicate, then Rename. Try it with your own mouse.
        Don&apos;t want the blink? Set{" "}
        <code className="font-mono">{"blink={false}"}</code> on{" "}
        <code className="font-mono">Menu</code>.
      </p>
      <div className="flex justify-center">
        <Button size="sm" variant="outlined" onClick={play}>
          Play again
        </Button>
      </div>
    </div>
  )
}

export function MenuDemo() {
  const [bookmarks, setBookmarks] = React.useState(true)
  const [urls, setUrls] = React.useState(false)
  const [person, setPerson] = React.useState("pedro")

  return (
    <DocsExample>
      <Menu>
        <MenuTrigger
          render={<Button variant="outlined">Open menu</Button>}
        />
        <MenuContent className="w-56" align="start">
          <MenuGroup>
            <MenuLabel>My Account</MenuLabel>
            <MenuItem>
              Profile
              <MenuShortcut>⇧⌘P</MenuShortcut>
            </MenuItem>
            <MenuItem>
              Billing
              <MenuShortcut>⌘B</MenuShortcut>
            </MenuItem>
            <MenuItem>
              Settings
              <MenuShortcut>⌘S</MenuShortcut>
            </MenuItem>
          </MenuGroup>
          <MenuSeparator />
          <MenuGroup>
            <MenuLabel>Appearance</MenuLabel>
            <MenuCheckboxItem
              checked={bookmarks}
              onCheckedChange={setBookmarks}
            >
              Show Bookmarks
            </MenuCheckboxItem>
            <MenuCheckboxItem checked={urls} onCheckedChange={setUrls}>
              Show Full URLs
            </MenuCheckboxItem>
          </MenuGroup>
          <MenuSeparator />
          <MenuRadioGroup value={person} onValueChange={setPerson}>
            <MenuLabel>People</MenuLabel>
            <MenuRadioItem value="pedro">Pedro Duarte</MenuRadioItem>
            <MenuRadioItem value="colm">Colm Tuite</MenuRadioItem>
          </MenuRadioGroup>
          <MenuSeparator />
          <MenuSub>
            <MenuSubTrigger>Invite users</MenuSubTrigger>
            <MenuSubContent>
              <MenuItem>Email</MenuItem>
              <MenuItem>Message</MenuItem>
              <MenuSeparator />
              <MenuItem>More…</MenuItem>
            </MenuSubContent>
          </MenuSub>
          <MenuSeparator />
          <MenuItem variant="destructive">Log out</MenuItem>
        </MenuContent>
      </Menu>
    </DocsExample>
  )
}
