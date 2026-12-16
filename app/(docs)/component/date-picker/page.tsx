import type { Metadata } from "next"
import Link from "next/link"

import { DatePickerDemo } from "@/app/demos/date-picker-docs"
import { CodeBlock } from "@/components/site/code-block"
import {
  DocsArticle,
  DocsProse,
  DocsSection,
  DocsTable,
} from "@/components/site/docs-article"
import { getCatalogItem, installCommand } from "@/lib/catalog"

export const metadata: Metadata = {
  title: "Date picker — Mercury",
  description:
    "Popover trigger and a native-Date month grid. Exports Calendar for custom layouts and DatePicker for the common pick-a-day field.",
}

const toc = [
  { id: "overview", title: "Overview" },
  { id: "picker", title: "Date picker" },
  { id: "calendar", title: "Calendar alone" },
  { id: "api", title: "API" },
]

const usageSample = `import { DatePicker } from "@/components/ui/date-picker"

const [date, setDate] = useState<Date>()

<DatePicker value={date} onValueChange={setDate} placeholder="Due date" />`

const calendarSample = `import { Calendar } from "@/components/ui/date-picker"

<Calendar value={date} onValueChange={setDate} />`

export default function DatePickerPage() {
  const item = getCatalogItem("date-picker")
  if (!item) return null

  return (
    <DocsArticle install={installCommand(item.slug)} lede={item.description} title={item.title} toc={toc}>
      <DocsSection id="picker" title="Date picker">
        <DocsProse>
          <code>DatePicker</code> is a{" "}
          <Link href="/component/popover">Popover</Link> on an outlined{" "}
          <Link href="/component/button">Button</Link> trigger. The month grid
          uses native <code>Date</code> only — no <code>react-day-picker</code>{" "}
          dependency.
        </DocsProse>
        <DatePickerDemo />
        <CodeBlock>{usageSample}</CodeBlock>
      </DocsSection>
      <DocsSection id="calendar" title="Calendar alone">
        <DocsProse>
          Use <code>Calendar</code> inline when the popover trigger is not what
          you need. Chevron buttons change month; today gets a hairline border
          and the selected day fills with primary.
        </DocsProse>
        <CodeBlock>{calendarSample}</CodeBlock>
      </DocsSection>
      <DocsSection id="api" title="API">
        <DocsTable
          headers={["Prop", "Notes"]}
          rows={[
            [<code key="p">DatePicker value</code>, "Controlled selected date"],
            [<code key="p">DatePicker onValueChange</code>, "Called with the picked date"],
            [<code key="p">DatePicker placeholder</code>, 'Shown when empty; default "Pick a date"'],
            [<code key="p">Calendar value</code>, "Highlighted day"],
            [<code key="p">Calendar defaultMonth</code>, "Initial month when nothing selected"],
          ]}
        />
      </DocsSection>
    </DocsArticle>
  )
}