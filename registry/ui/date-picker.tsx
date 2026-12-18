// @mercury 0.3.0
"use client"

import * as React from "react"
import {
  CalendarIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
} from "@heroicons/react/16/solid"

import { Button } from "@/components/ui/button"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import { cn } from "@/lib/utils"

const WEEKDAYS = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"] as const

function startOfDay(date: Date) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate())
}

function isSameDay(a: Date, b: Date) {
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  )
}

function formatDisplay(date: Date) {
  return date.toLocaleDateString(undefined, {
    month: "short",
    day: "numeric",
    year: "numeric",
  })
}

function monthLabel(date: Date) {
  return date.toLocaleDateString(undefined, {
    month: "long",
    year: "numeric",
  })
}

function getMonthCells(view: Date) {
  const first = new Date(view.getFullYear(), view.getMonth(), 1)
  const startOffset = first.getDay()
  const start = new Date(first)
  start.setDate(first.getDate() - startOffset)

  return Array.from({ length: 42 }, (_, index) => {
    const day = new Date(start)
    day.setDate(start.getDate() + index)
    return day
  })
}

type CalendarProps = {
  value?: Date | null
  onValueChange?: (date: Date) => void
  month?: Date
  onMonthChange?: (date: Date) => void
  className?: string
}

function Calendar({
  value = null,
  onValueChange,
  month: monthProp,
  onMonthChange,
  className,
}: CalendarProps) {
  // Defer wall-clock reads — `new Date()` during render blocks Next prerender.
  const [today, setToday] = React.useState<Date | null>(null)
  const [uncontrolledMonth, setUncontrolledMonth] = React.useState<Date | null>(
    () => monthProp ?? value ?? null
  )

  React.useEffect(() => {
    React.startTransition(() => {
      const now = startOfDay(new Date())
      setToday(now)
      setUncontrolledMonth((current) => current ?? now)
    })
  }, [])

  const month = monthProp ?? uncontrolledMonth
  const setMonth = onMonthChange ?? setUncontrolledMonth
  const cells = month ? getMonthCells(month) : []

  return (
    <div
      data-slot="calendar"
      className={cn("flex w-[252px] flex-col gap-2 p-2", className)}
    >
      <div className="flex items-center justify-between gap-2">
        <Button
          type="button"
          variant="ghost"
          size="icon-sm"
          aria-label="Previous month"
          disabled={!month}
          onClick={() => {
            if (!month) return
            setMonth(new Date(month.getFullYear(), month.getMonth() - 1, 1))
          }}
        >
          <ChevronLeftIcon />
        </Button>
        <div className="text-sm font-medium text-foreground">
          {month ? monthLabel(month) : "\u00a0"}
        </div>
        <Button
          type="button"
          variant="ghost"
          size="icon-sm"
          aria-label="Next month"
          disabled={!month}
          onClick={() => {
            if (!month) return
            setMonth(new Date(month.getFullYear(), month.getMonth() + 1, 1))
          }}
        >
          <ChevronRightIcon />
        </Button>
      </div>
      <div className="grid grid-cols-7 gap-1">
        {WEEKDAYS.map((day) => (
          <div
            key={day}
            className="flex size-8 items-center justify-center text-[0.7rem] text-muted-foreground"
          >
            {day}
          </div>
        ))}
        {(month ? cells : Array.from({ length: 42 }, () => null)).map(
          (day, index) => {
            if (!day || !month) {
              return <div key={index} className="size-8" aria-hidden />
            }
            const inMonth = day.getMonth() === month.getMonth()
            const selected = value ? isSameDay(day, value) : false
            const isToday = today ? isSameDay(day, today) : false
            return (
              <button
                key={day.toISOString()}
                type="button"
                data-ruido="select"
                data-ruido-emphasis="subtle"
                data-selected={selected || undefined}
                data-today={isToday || undefined}
                className={cn(
                  "flex size-8 items-center justify-center rounded-sm text-sm outline-none transition-colors in-data-[focus-style=ring]:focus-visible:ring-3 in-data-[focus-style=ring]:focus-visible:ring-ring/50",
                  inMonth ? "text-foreground" : "text-muted-foreground/50",
                  selected
                    ? "bg-foreground text-background hover:bg-foreground"
                    : "hover:bg-accent hover:text-accent-foreground focus-visible:bg-accent focus-visible:text-accent-foreground in-data-[focus-style=ring]:focus-visible:bg-transparent in-data-[focus-style=ring]:hover:bg-accent",
                  isToday && !selected && "ring-1 ring-border"
                )}
                onClick={() => onValueChange?.(startOfDay(day))}
              >
                {day.getDate()}
              </button>
            )
          }
        )}
      </div>
    </div>
  )
}

type DatePickerProps = {
  value?: Date | null
  defaultValue?: Date | null
  onValueChange?: (date: Date | null) => void
  placeholder?: string
  className?: string
  disabled?: boolean
}

function DatePicker({
  value: valueProp,
  defaultValue = null,
  onValueChange,
  placeholder = "Pick a date",
  className,
  disabled,
}: DatePickerProps) {
  const [open, setOpen] = React.useState(false)
  const [uncontrolled, setUncontrolled] = React.useState<Date | null>(
    defaultValue
  )
  const value = valueProp === undefined ? uncontrolled : valueProp
  const setValue = (next: Date | null) => {
    if (valueProp === undefined) setUncontrolled(next)
    onValueChange?.(next)
  }

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger
        disabled={disabled}
        render={
          <Button
            type="button"
            variant="outlined"
            className={cn(
              "min-w-48 justify-start font-normal",
              !value && "text-muted-foreground",
              className
            )}
            disabled={disabled}
          />
        }
      >
        <CalendarIcon className="size-4" />
        {value ? formatDisplay(value) : placeholder}
      </PopoverTrigger>
      <PopoverContent align="start" className="w-auto p-0">
        <Calendar
          value={value}
          onValueChange={(date) => {
            setValue(date)
            setOpen(false)
          }}
        />
      </PopoverContent>
    </Popover>
  )
}

export { Calendar, DatePicker }
