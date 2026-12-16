"use client"

import * as React from "react"

import { Calendar, DatePicker } from "@/components/ui/date-picker"

export function DatePickerDemo() {
  // Fixed seed so prerender stays deterministic (no `new Date()` during render).
  const [date, setDate] = React.useState<Date | null>(
    () => new Date(2026, 11, 7)
  )

  return (
    <div className="flex max-w-xs flex-col gap-6">
      <DatePicker onValueChange={setDate} value={date} />
      <Calendar onValueChange={setDate} value={date} />
    </div>
  )
}