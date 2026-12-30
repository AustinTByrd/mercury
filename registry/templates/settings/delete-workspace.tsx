"use client"

import * as React from "react"

import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Spinner } from "@/components/ui/spinner"

export function DeleteWorkspace({
  name,
  onDelete,
}: {
  name: string
  onDelete: () => Promise<void>
}) {
  const [open, setOpen] = React.useState(false)
  const [typed, setTyped] = React.useState("")
  const [status, setStatus] = React.useState<"idle" | "deleting" | "failed">("idle")
  const deleting = status === "deleting"
  const matches = typed.trim() === name

  const changeOpen = (next: boolean) => {
    // The delete is already on its way, so closing would hide how it ended.
    if (deleting) return
    setOpen(next)
    if (next) {
      setTyped("")
      setStatus("idle")
    }
  }

  const submit = async (event: React.FormEvent) => {
    event.preventDefault()
    // The dialog sits inside the settings form in React, so this would save too.
    event.stopPropagation()
    if (!matches || deleting) return
    setStatus("deleting")
    try {
      await onDelete()
    } catch {
      setStatus("failed")
    }
  }

  return (
    <Dialog onOpenChange={changeOpen} open={open}>
      <DialogTrigger
        render={
          <Button className="self-start" variant="destructive">
            Delete workspace
          </Button>
        }
      />
      <DialogContent showCloseButton={false}>
        <form className="flex flex-col gap-4" onSubmit={submit}>
          <DialogHeader>
            <DialogTitle>Delete {name}?</DialogTitle>
            <DialogDescription>
              Everyone loses access right away. You can restore it for 30 days. After that, its
              customers, files, and history are gone.
            </DialogDescription>
          </DialogHeader>
          <Input
            autoCapitalize="none"
            autoComplete="off"
            autoFocus
            label={`Type ${name} to confirm`}
            onChange={(event) => setTyped(event.currentTarget.value)}
            readOnly={deleting}
            spellCheck={false}
            value={typed}
          />
          {status === "failed" ? (
            <p className="text-sm text-destructive" role="alert">
              {name} wasn&apos;t deleted. Check your connection and try again.
            </p>
          ) : null}
          <DialogFooter>
            <Button disabled={deleting} onClick={() => changeOpen(false)} variant="ghost">
              Cancel
            </Button>
            <Button disabled={!matches || deleting} type="submit" variant="destructive">
              {deleting ? <Spinner data-icon="inline-start" /> : null}
              {deleting ? "Deleting" : "Delete workspace"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
