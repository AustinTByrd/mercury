"use client"

import * as React from "react"

import { Button } from "@/components/ui/button"
import { Spinner } from "@/components/ui/spinner"
import { Textarea } from "@/components/ui/textarea"

export function Reply({
  person,
  value,
  onChange,
  onSend,
}: {
  person: string
  value: string
  onChange: (value: string) => void
  onSend: (text: string) => Promise<void>
}) {
  const [status, setStatus] = React.useState<"idle" | "sending" | "failed">("idle")
  const sending = status === "sending"
  const text = value.trim()

  const submit = async (event: React.FormEvent) => {
    event.preventDefault()
    if (!text || sending) return
    setStatus("sending")
    try {
      await onSend(text)
      setStatus("idle")
    } catch {
      setStatus("failed")
    }
  }

  return (
    <form className="flex shrink-0 flex-col gap-2 border-t border-border p-3" onSubmit={submit}>
      <Textarea
        aria-label={`Reply to ${person}`}
        maxRows={8}
        onChange={(event) => onChange(event.currentTarget.value)}
        placeholder={`Reply to ${person.split(" ")[0]}`}
        readOnly={sending}
        rows={2}
        value={value}
      />
      {/* On the left, clear of toasts in the bottom right corner. */}
      <div className="flex items-center gap-3">
        <Button disabled={!text || sending} type="submit" variant="primary">
          {sending ? <Spinner data-icon="inline-start" /> : null}
          {sending ? "Sending" : "Send reply"}
        </Button>
        <p className="min-w-0 flex-1 text-sm text-destructive" role="alert">
          {status === "failed" ? "Your reply didn't send. Check your connection and try again." : ""}
        </p>
      </div>
    </form>
  )
}
