// @mercury 0.3.0
"use client"

import * as React from "react"
import { ChevronDownIcon } from "@heroicons/react/16/solid"

import { Input } from "@/components/ui/input"
import {
  Menu,
  MenuContent,
  MenuRadioGroup,
  MenuRadioItem,
  MenuTrigger,
} from "@/components/ui/menu"
import { useTableRow } from "@/components/ui/table"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"
import { cn } from "@/lib/utils"

/** Text at rest sits exactly where the input draws it, so editing does not shift it. */
const restClassName =
  "-mx-2 flex h-7 min-w-0 items-center gap-1 rounded-xs border border-transparent px-2 text-left text-sm outline-none hover:bg-hover focus-visible:bg-hover in-data-[focus-style=ring]:focus-visible:ring-2 in-data-[focus-style=ring]:focus-visible:ring-ring/50"

/**
 * A value that turns into an input when picked. Enter or leaving saves,
 * Escape puts the old value back.
 */
function EditableText({
  value,
  onSave,
  label,
  type = "text",
  align = "start",
  children,
  className,
}: {
  value: string | number
  /** Return a message to refuse the value and keep the input open. */
  onSave: (next: string) => string | void
  /** What the value is, such as "Seats for Northwind". */
  label: string
  type?: "text" | "number" | "email"
  align?: "start" | "end"
  /** The value as it reads at rest, such as a formatted amount. */
  children?: React.ReactNode
  className?: string
}) {
  const { tabIndex } = useTableRow()
  const [editing, setEditing] = React.useState(false)
  const [draft, setDraft] = React.useState("")
  const [error, setError] = React.useState<string | null>(null)
  const buttonRef = React.useRef<HTMLButtonElement>(null)
  const inputRef = React.useRef<HTMLInputElement>(null)
  const returnFocus = React.useRef(false)
  const errorId = React.useId()

  React.useLayoutEffect(() => {
    if (editing) {
      inputRef.current?.focus()
      inputRef.current?.select()
    } else if (returnFocus.current) {
      returnFocus.current = false
      buttonRef.current?.focus()
    }
  }, [editing])

  const close = () => {
    setError(null)
    setEditing(false)
  }

  const save = () => {
    const next = draft.trim()
    if (next === String(value)) {
      close()
      return true
    }
    const message = onSave(next)
    if (message) {
      setError(message)
      return false
    }
    close()
    return true
  }

  if (!editing) {
    return (
      <button
        aria-label={`${label}: ${value}. Edit`}
        className={cn(
          restClassName,
          "w-[calc(100%+1rem)] cursor-text",
          align === "end" && "justify-end text-right tabular-nums",
          className
        )}
        data-slot="editable-text"
        onClick={() => {
          setDraft(String(value))
          setEditing(true)
        }}
        ref={buttonRef}
        tabIndex={tabIndex}
        type="button"
      >
        <span className="truncate">{children ?? value}</span>
      </button>
    )
  }

  return (
    <Tooltip open={error != null}>
      <TooltipTrigger
        render={<div className="-mx-2 w-[calc(100%+1rem)] min-w-0" data-slot="editable-text" />}
      >
        <Input
          aria-describedby={error ? errorId : undefined}
          aria-label={label}
          className={cn("md:text-sm", align === "end" && "[&_input]:text-right")}
          inputMode={type === "number" ? "decimal" : undefined}
          invalid={error != null}
          onBlur={() => {
            // Leaving with a refused value puts the old one back.
            if (!save()) close()
          }}
          onChange={(event) => {
            setDraft(event.currentTarget.value)
            setError(null)
          }}
          onKeyDown={(event) => {
            if (event.key === "Enter") {
              event.preventDefault()
              returnFocus.current = true
              if (!save()) returnFocus.current = false
            } else if (event.key === "Escape") {
              // Escape also closes panes and sheets. Here it only ends the edit.
              event.preventDefault()
              event.stopPropagation()
              returnFocus.current = true
              close()
            }
          }}
          ref={inputRef}
          size="sm"
          type={type === "number" ? "text" : type}
          value={draft}
        />
        <span className="sr-only" id={errorId} role="alert">
          {error}
        </span>
      </TooltipTrigger>
      <TooltipContent side="bottom">{error}</TooltipContent>
    </Tooltip>
  )
}

type EditableOption<Value extends string> = {
  value: Value
  label: string
  /** How the option looks, when it is more than its label. */
  content?: React.ReactNode
}

/** A value picked from a short list, in place. */
function EditableSelect<Value extends string>({
  value,
  options,
  onSave,
  label,
  className,
}: {
  value: Value
  options: readonly EditableOption<Value>[]
  onSave: (next: Value) => void
  /** What the value is, such as "Owner of Northwind". */
  label: string
  className?: string
}) {
  const { tabIndex } = useTableRow()
  const current = options.find((option) => option.value === value)

  return (
    <Menu>
      <MenuTrigger
        aria-label={`${label}: ${current?.label ?? value}. Change`}
        className={cn(
          restClassName,
          "group/editable w-fit max-w-[calc(100%+1rem)] cursor-pointer aria-expanded:bg-hover",
          className
        )}
        data-slot="editable-select"
        tabIndex={tabIndex}
      >
        <span className="min-w-0 truncate">{current?.content ?? current?.label ?? value}</span>
        <ChevronDownIcon
          aria-hidden="true"
          className="size-3.5 shrink-0 text-muted-foreground opacity-0 group-hover/editable:opacity-100 group-focus-visible/editable:opacity-100 group-aria-expanded/editable:opacity-100"
        />
      </MenuTrigger>
      <MenuContent alignOffset={-4}>
        <MenuRadioGroup
          onValueChange={(next: Value) => {
            if (next !== value) onSave(next)
          }}
          value={value}
        >
          {options.map((option) => (
            <MenuRadioItem closeOnClick key={option.value} value={option.value}>
              {option.content ?? option.label}
            </MenuRadioItem>
          ))}
        </MenuRadioGroup>
      </MenuContent>
    </Menu>
  )
}

export { EditableSelect, EditableText, type EditableOption }
