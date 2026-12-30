"use client"

import * as React from "react"
import { useRouter } from "next/navigation"

import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"

/** The page a plain click would open in this tab, if it is another page here. */
function leavingTo(event: MouseEvent) {
  if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
  const link = event.target instanceof Element ? event.target.closest("a") : null
  if (!link?.href || link.hasAttribute("download")) return
  if (link.target && link.target !== "_self") return
  const url = new URL(link.href)
  const here = window.location
  // The browser asks about other sites itself, through beforeunload.
  if (url.origin !== here.origin) return
  if (url.pathname === here.pathname && url.search === here.search) return
  return url.pathname + url.search + url.hash
}

/**
 * Asks before a link, a reload, or a closed tab drops unsaved changes. Next.js
 * has no way to hold the browser's Back button, so Back leaves without asking.
 */
export function LeaveWarning({ when, changedIn }: { when: boolean; changedIn: string[] }) {
  const router = useRouter()
  const [to, setTo] = React.useState<string | null>(null)

  React.useEffect(() => {
    if (!when) return
    const unload = (event: BeforeUnloadEvent) => event.preventDefault()
    const click = (event: MouseEvent) => {
      const next = leavingTo(event)
      if (!next) return
      event.preventDefault()
      event.stopPropagation()
      setTo(next)
    }
    window.addEventListener("beforeunload", unload)
    // On window, so it runs before the click reaches a Next.js Link.
    window.addEventListener("click", click, true)
    return () => {
      window.removeEventListener("beforeunload", unload)
      window.removeEventListener("click", click, true)
    }
  }, [when])

  return (
    <Dialog
      onOpenChange={(open) => {
        if (!open) setTo(null)
      }}
      open={to != null}
    >
      <DialogContent showCloseButton={false}>
        <DialogHeader>
          <DialogTitle>Leave without saving?</DialogTitle>
          <DialogDescription>
            Your changes in {changedIn.join(", ")} will be lost.
          </DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <Button
            onClick={() => {
              if (to) router.push(to)
              setTo(null)
            }}
            variant="destructive"
          >
            Leave without saving
          </Button>
          <Button onClick={() => setTo(null)}>Keep editing</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
