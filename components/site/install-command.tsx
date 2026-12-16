"use client"

import * as React from "react"
import { CheckIcon, Square2StackIcon } from "@heroicons/react/16/solid"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { cn } from "@/lib/utils"

function InstallCommandRow({
  command,
  className,
}: {
  command: string
  className?: string
}) {
  const [copied, setCopied] = React.useState(false)
  const timerRef = React.useRef<number | null>(null)

  React.useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current)
    }
  }, [])

  async function copy() {
    try {
      await navigator.clipboard.writeText(command)
      setCopied(true)
      if (timerRef.current !== null) window.clearTimeout(timerRef.current)
      timerRef.current = window.setTimeout(() => setCopied(false), 1600)
    } catch {
      // Ignore clipboard failures in restricted contexts.
    }
  }

  return (
    <Input
      aria-label={`Install command: ${command}`}
      className={cn(
        "pr-1 font-mono text-xs md:text-xs has-[input[readonly]]:bg-muted has-[input[readonly]]:hover:bg-[color-mix(in_oklab,var(--foreground)_5%,var(--muted))]",
        className,
      )}
      end={
        <Button
          aria-label={copied ? "Copied" : "Copy install command"}
          className="text-muted-foreground hover:text-foreground"
          onClick={copy}
          size="icon-sm"
          type="button"
          variant="ghost"
        >
          {copied ? <CheckIcon /> : <Square2StackIcon />}
        </Button>
      }
      onClick={(event) => event.currentTarget.select()}
      readOnly
      size="lg"
      value={command}
      variant="filled"
    />
  )
}

export function InstallCommand({
  command,
  className,
}: {
  command: string | string[]
  className?: string
}) {
  const commands = Array.isArray(command) ? command : [command]
  if (commands.length === 0) return null

  return (
    <div className={cn("mt-1 flex flex-col gap-2", className)}>
      {commands.map((item) => (
        <InstallCommandRow command={item} key={item} />
      ))}
    </div>
  )
}
