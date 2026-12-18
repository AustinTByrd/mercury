"use client"

import * as React from "react"

import { PlaygroundFigure, PlaygroundStage } from "@/components/site/playground"
import { Calendar, DatePicker } from "@/components/ui/date-picker"

const DATE_PICKER_CODE = `import { DatePicker } from "@/components/ui/date-picker"

const [date, setDate] = useState<Date>()

<DatePicker value={date} onValueChange={setDate} placeholder="Due date" />`

const CALENDAR_CODE = `import { Calendar } from "@/components/ui/date-picker"

<Calendar value={date} onValueChange={setDate} />`

export function DatePickerDemo() {
  // Fixed seed so prerender stays deterministic (no `new Date()` during render).
  const [date, setDate] = React.useState<Date | null>(
    () => new Date(2026, 11, 7)
  )

  return (
    <PlaygroundFigure code={DATE_PICKER_CODE}>
      <PlaygroundStage>
        <DatePicker onValueChange={setDate} value={date} />
      </PlaygroundStage>
    </PlaygroundFigure>
  )
}

export function CalendarDemo() {
  const [date, setDate] = React.useState<Date | null>(
    () => new Date(2026, 11, 7)
  )

  return (
    <PlaygroundFigure code={CALENDAR_CODE}>
      <PlaygroundStage>
        <Calendar onValueChange={setDate} value={date} />
      </PlaygroundStage>
    </PlaygroundFigure>
  )
}