// @mercury 0.3.0
"use client"

import * as React from "react"
import { Input as InputPrimitive } from "@base-ui/react/input"
import { cva, type VariantProps } from "class-variance-authority"
import { XMarkIcon } from "@heroicons/react/16/solid"
import { Button } from "@/components/ui/button"
import { Spinner } from "@/components/ui/spinner"
import { useElevatedLevel } from "@/lib/elevated"
import { SURFACE_BG } from "@/lib/surface-classes"
import { focusRingData } from "@/lib/theme"
import { cn } from "@/lib/utils"

/** One step above the substrate, so the field reads as a well on any surface. */
const INPUT_LIFT = 1

/**
 * Filled fields borrow the default surface on focus, and preview it at 20% on
 * hover via a ::before wash. Literal classes so Tailwind emits every level
 * (template strings would not).
 */
const INPUT_FOCUS_SURFACE_BG: Record<number, string> = {
  1: "has-[input:focus]:bg-surface-1 has-[input:focus]:hover:bg-surface-1",
  2: "has-[input:focus]:bg-surface-2 has-[input:focus]:hover:bg-surface-2",
  3: "has-[input:focus]:bg-surface-3 has-[input:focus]:hover:bg-surface-3",
  4: "has-[input:focus]:bg-surface-4 has-[input:focus]:hover:bg-surface-4",
  5: "has-[input:focus]:bg-surface-5 has-[input:focus]:hover:bg-surface-5",
  6: "has-[input:focus]:bg-surface-6 has-[input:focus]:hover:bg-surface-6",
  7: "has-[input:focus]:bg-surface-7 has-[input:focus]:hover:bg-surface-7",
  8: "has-[input:focus]:bg-surface-8 has-[input:focus]:hover:bg-surface-8",
}

const INPUT_HOVER_SURFACE_OVERLAY: Record<number, string> = {
  1: "before:bg-surface-1",
  2: "before:bg-surface-2",
  3: "before:bg-surface-3",
  4: "before:bg-surface-4",
  5: "before:bg-surface-5",
  6: "before:bg-surface-6",
  7: "before:bg-surface-7",
  8: "before:bg-surface-8",
}

/**
 * Text inputs match :focus-visible on pointer focus (browser heuristic).
 * Track the last input modality so the ring can stay keyboard-only.
 */
type FocusModality = "keyboard" | "pointer"

let focusModality: FocusModality = "pointer"
let focusModalityBound = false

function ensureFocusModalityListeners() {
  if (focusModalityBound || typeof window === "undefined") return
  focusModalityBound = true
  window.addEventListener(
    "keydown",
    (event) => {
      if (event.metaKey || event.altKey || event.ctrlKey) return
      focusModality = "keyboard"
    },
    true
  )
  window.addEventListener(
    "pointerdown",
    () => {
      focusModality = "pointer"
    },
    true
  )
}

/** Optical inset so a label lines up with the rounded field, not the bounding box. */
const INPUT_LABEL_INSET = {
  sm: "[--input-label-inset:calc(var(--radius-xs)/3)]",
  default: "[--input-label-inset:calc(var(--radius-sm)/3)]",
  lg: "[--input-label-inset:calc(var(--radius-sm)/3)]",
} as const

const inputVariants = cva(
  "group/input relative flex w-full min-w-0 cursor-text items-center rounded-sm border bg-clip-padding text-base transition-[border-color,box-shadow,background-color,opacity] duration-(--duration-fast) ease-(--ease-standard) has-[input:disabled]:cursor-not-allowed has-[input:disabled]:opacity-50 md:text-sm [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default:
          "border-input hover:border-foreground/20 has-[input:focus]:border-foreground/40 has-[input[readonly]]:bg-muted/50 has-[input[readonly]]:hover:border-input has-[input[aria-invalid=true]]:border-destructive has-[input:disabled]:hover:border-input dark:has-[input[aria-invalid=true]]:border-destructive/50",
        filled:
          "isolate border-transparent bg-muted before:pointer-events-none before:absolute before:inset-0 before:z-0 before:rounded-[inherit] before:opacity-0 before:transition-opacity before:duration-(--duration-fast) before:ease-(--ease-standard) hover:before:opacity-20 has-[input:focus]:border-foreground/40 has-[input:focus]:before:opacity-0 has-[input[readonly]]:border-transparent has-[input[readonly]]:bg-muted/50 has-[input[readonly]]:hover:before:opacity-0 has-[input[readonly]:focus]:border-transparent has-[input[readonly]:focus]:bg-muted/50 has-[input[aria-invalid=true]]:border-destructive/50 has-[input[aria-invalid=true]]:bg-destructive/10 has-[input[aria-invalid=true]:focus]:border-destructive/50 has-[input:disabled]:hover:before:opacity-0 dark:has-[input[aria-invalid=true]]:border-destructive/40 dark:has-[input[aria-invalid=true]]:bg-destructive/15 *:relative *:z-[1]",
      },
      size: {
        sm: "h-7 gap-1.5 rounded-xs px-2 md:text-[0.8rem] [&_svg:not([class*='size-'])]:size-3.5",
        default: "h-8 gap-2 px-2.5",
        lg: "h-9 gap-2 px-3",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

type InputProps = Omit<InputPrimitive.Props, "size" | "className"> &
  VariantProps<typeof inputVariants> & {
    className?: string
    ref?: React.Ref<HTMLInputElement>
    /** Icon or text before the value, such as a search icon or a currency sign. */
    start?: React.ReactNode
    /** Icon, text, or a small button after the value. */
    end?: React.ReactNode
    /** Async work on the value, such as an availability check. Shows a Spinner and sets aria-busy. */
    pending?: boolean
    /** Sets aria-invalid. Form fields pass this from the schema. */
    invalid?: boolean
    /** A clear button once there is a value. On by default for type="search". */
    clearable?: boolean
    /** Visible label above the field, linked to the input. */
    label?: React.ReactNode
    /** Quieter text beside the label, such as "Optional" or "Required". Works without a label too. */
    labelAside?: React.ReactNode
  }

function Input({
  className,
  variant = "default",
  size = "default",
  start,
  end,
  pending = false,
  invalid,
  clearable,
  label,
  labelAside,
  ref,
  "aria-invalid": ariaInvalid,
  "aria-describedby": ariaDescribedBy,
  ...props
}: InputProps) {
  const level = useElevatedLevel(INPUT_LIFT)
  const generatedId = React.useId()
  const inputId = props.id ?? generatedId
  const asideId = labelAside && !label ? `${inputId}-aside` : undefined
  const inputRef = React.useRef<HTMLInputElement | null>(null)
  const controlled = props.value !== undefined
  const [uncontrolledFilled, setUncontrolledFilled] = React.useState(
    () => String(props.defaultValue ?? "").length > 0
  )
  const [focusVisible, setFocusVisible] = React.useState(false)
  const filled = controlled ? String(props.value ?? "").length > 0 : uncontrolledFilled
  const showClear =
    (clearable ?? props.type === "search") && filled && !props.disabled && !props.readOnly

  React.useEffect(() => {
    ensureFocusModalityListeners()
  }, [])

  function clear() {
    const input = inputRef.current
    if (!input) return
    Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value")?.set?.call(input, "")
    input.dispatchEvent(new Event("input", { bubbles: true }))
    input.focus({ focusVisible: false } as FocusOptions & { focusVisible?: boolean })
  }

  const setRef = React.useCallback(
    (node: HTMLInputElement | null) => {
      inputRef.current = node
      if (typeof ref === "function") ref(node)
      else if (ref) ref.current = node
    },
    [ref]
  )

  const field = (
      <div
        className={cn(
          inputVariants({ variant, size }),
          variant === "default" && SURFACE_BG[level],
          variant === "filled" && INPUT_FOCUS_SURFACE_BG[level],
          variant === "filled" && INPUT_HOVER_SURFACE_OVERLAY[level],
          focusRingData,
          "has-[[aria-invalid=true]]:in-data-[focus-style=ring]:data-focus-visible:ring-destructive/20",
          className,
        )}
        data-focus-visible={focusVisible || undefined}
        data-pending={pending || undefined}
        data-size={size}
        data-slot="input"
        data-variant={variant}
        onPointerDown={(event) => {
          const target = event.target as HTMLElement
          if (target === inputRef.current || target.closest("button, a, [role=button]")) return
          event.preventDefault()
          inputRef.current?.focus({
            focusVisible: false,
          } as FocusOptions & { focusVisible?: boolean })
        }}
      >
        {start ? (
          <span className="flex shrink-0 items-center text-muted-foreground" data-slot="input-start">
            {start}
          </span>
        ) : null}
        <InputPrimitive
          aria-busy={pending || undefined}
          aria-describedby={[asideId, ariaDescribedBy].filter(Boolean).join(" ") || undefined}
          aria-invalid={invalid || ariaInvalid || undefined}
          id={inputId}
          className="size-full min-w-0 flex-1 bg-transparent outline-none select-text placeholder:text-muted-foreground disabled:cursor-not-allowed [&::-webkit-search-cancel-button]:appearance-none [&::-webkit-search-decoration]:appearance-none file:inline-flex file:h-6 file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground"
          data-slot="input-control"
          ref={setRef}
          {...props}
          onBlur={(event) => {
            setFocusVisible(false)
            props.onBlur?.(event)
          }}
          onChange={(event) => {
            if (!controlled) setUncontrolledFilled(event.currentTarget.value.length > 0)
            props.onChange?.(event)
          }}
          onFocus={(event) => {
            ensureFocusModalityListeners()
            setFocusVisible(focusModality === "keyboard")
            props.onFocus?.(event)
          }}
        />
        {showClear ? (
          <Button
            aria-label="Clear"
            className="-mr-1 text-muted-foreground hover:text-foreground"
            data-slot="input-clear"
            onClick={clear}
            size="icon-xs"
            variant="ghost"
          >
            <XMarkIcon />
          </Button>
        ) : null}
        {pending ? <Spinner className="text-muted-foreground" data-slot="input-spinner" /> : null}
        {end ? (
          <span className="flex shrink-0 items-center text-muted-foreground" data-slot="input-end">
            {end}
          </span>
        ) : null}
      </div>
  )

  if (!label && !labelAside) return field

  const aside = labelAside ? (
    <span className="text-xs font-normal text-muted-foreground" data-slot="input-label-aside" id={asideId}>
      {labelAside}
    </span>
  ) : null

  return (
    <div
      className={cn("flex w-full flex-col gap-2", INPUT_LABEL_INSET[size ?? "default"])}
      data-disabled={props.disabled || undefined}
      data-slot="input-field"
    >
      <div className="flex items-baseline gap-1.5 ps-(--input-label-inset) text-sm leading-none in-data-disabled:opacity-50">
        {label ? (
          <label
            className="flex items-baseline gap-1.5 font-medium text-foreground select-none"
            data-slot="input-label"
            htmlFor={inputId}
          >
            {label}
            {aside}
          </label>
        ) : (
          aside
        )}
      </div>
      {field}
    </div>
  )
}

export { Input, inputVariants, type InputProps }
