// @mercury 0.3.0
"use client"

import * as React from "react"
import { ArrowUpTrayIcon, DocumentIcon } from "@heroicons/react/16/solid"

import { Button } from "@/components/ui/button"
import { emitSound } from "@/lib/theme"
import { cn } from "@/lib/utils"

type FileUploadProps = Omit<
  React.ComponentProps<"input">,
  "type" | "value" | "onChange"
> & {
  value?: FileList | null
  onValueChange?: (files: FileList | null) => void
  label?: React.ReactNode
  hint?: React.ReactNode
  className?: string
}

function FileUpload({
  id: idProp,
  className,
  label = "Upload a file",
  hint = "Drop a file here, or browse",
  value,
  onValueChange,
  disabled,
  multiple,
  accept,
  ...props
}: FileUploadProps) {
  const generatedId = React.useId()
  const id = idProp ?? generatedId
  const inputRef = React.useRef<HTMLInputElement>(null)
  const [dragging, setDragging] = React.useState(false)
  const [files, setFiles] = React.useState<FileList | null>(value ?? null)
  const current = value === undefined ? files : value

  const assign = (next: FileList | null) => {
    if (next && next.length > 0) emitSound("select", { emphasis: "subtle" })
    if (value === undefined) setFiles(next)
    onValueChange?.(next)
  }

  const names = current
    ? Array.from(current)
        .map((file) => file.name)
        .join(", ")
    : null

  return (
    <div data-slot="file-upload" className={cn("flex flex-col gap-2", className)}>
      <label
        htmlFor={id}
        data-dragging={dragging || undefined}
        data-disabled={disabled || undefined}
        className={cn(
          "flex cursor-pointer flex-col items-center justify-center gap-2 rounded-sm border border-dashed border-input bg-transparent px-4 py-8 text-center transition-colors",
          "hover:bg-hover data-dragging:border-ring data-dragging:bg-hover",
          "data-disabled:pointer-events-none data-disabled:opacity-50",
          "focus-within:border-foreground/20 focus-within:bg-hover in-data-[focus-style=ring]:focus-within:border-ring in-data-[focus-style=ring]:focus-within:bg-transparent in-data-[focus-style=ring]:hover:bg-hover in-data-[focus-style=ring]:focus-within:ring-3 in-data-[focus-style=ring]:focus-within:ring-ring/50"
        )}
        onDragEnter={(event) => {
          event.preventDefault()
          if (!disabled) setDragging(true)
        }}
        onDragOver={(event) => event.preventDefault()}
        onDragLeave={(event) => {
          event.preventDefault()
          setDragging(false)
        }}
        onDrop={(event) => {
          event.preventDefault()
          setDragging(false)
          if (disabled) return
          assign(event.dataTransfer.files.length ? event.dataTransfer.files : null)
        }}
      >
        <ArrowUpTrayIcon className="size-5 text-muted-foreground" />
        <div className="flex flex-col gap-0.5">
          <span className="text-sm font-medium text-foreground">{label}</span>
          <span className="text-xs text-muted-foreground">{hint}</span>
        </div>
        <input
          {...props}
          ref={inputRef}
          id={id}
          type="file"
          accept={accept}
          multiple={multiple}
          disabled={disabled}
          className="sr-only"
          onChange={(event) => assign(event.target.files)}
        />
      </label>
      {names ? (
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <DocumentIcon className="size-4 shrink-0" />
          <span className="min-w-0 truncate">{names}</span>
          <Button
            type="button"
            variant="ghost"
            size="sm"
            className="ml-auto"
            disabled={disabled}
            onClick={() => {
              assign(null)
              if (inputRef.current) inputRef.current.value = ""
            }}
          >
            Clear
          </Button>
        </div>
      ) : null}
    </div>
  )
}

export { FileUpload }
