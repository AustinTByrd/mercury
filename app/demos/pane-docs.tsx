"use client"

import * as React from "react"

import {
  PlaygroundFigure,
  PlaygroundOptions,
  PlaygroundRow,
} from "@/components/site/playground"
import { Avatar } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Pane, PaneBody, PaneHeader, PaneLayout, type PaneMode } from "@/components/ui/pane"

const MODES = [
  { value: "push", label: "Push" },
  { value: "float", label: "Float" },
  { value: "cover", label: "Cover" },
] as const

const PEOPLE = [
  { name: "Amina Shah", role: "Research", city: "Porto" },
  { name: "Jonah Adler", role: "Design", city: "Leeds" },
  { name: "Priya Raman", role: "Engineering", city: "Pune" },
  { name: "Elena Voss", role: "Support", city: "Berlin" },
]

const NOTES = [
  "Moved the interview notes into one folder.",
  "Asked for a second reviewer on the pricing page.",
  "Shared the survey results with the team.",
  "Booked the room for the planning day.",
  "Closed the last three questions from the pilot.",
  "Wrote up what changed since the spring release.",
  "Handed the onboarding checklist to support.",
  "Set the date for the next customer call.",
]

export function PaneDemo() {
  const [mode, setMode] = React.useState<PaneMode>("push")
  const [name, setName] = React.useState<string | null>("Amina Shah")
  const person = PEOPLE.find((item) => item.name === name)

  const code = `<PaneLayout>
  <main className="min-w-0 flex-1">{/* list */}</main>
  <Pane label="Amina Shah" mode="${mode}" open={open} onOpenChange={setOpen}>
    <PaneHeader title="Amina Shah" description="Research" media={<Avatar name="Amina Shah" size="xl" />} />
    <PaneBody>{/* detail */}</PaneBody>
  </Pane>
</PaneLayout>`

  return (
    <PlaygroundFigure code={code}>
      <PaneLayout className="h-96 flex-none">
        <ul className="flex min-w-0 flex-1 flex-col gap-1 p-3">
          {PEOPLE.map((item) => (
            <li key={item.name}>
              <Button
                aria-pressed={item.name === name}
                className="w-full justify-start"
                onClick={() => setName(item.name)}
                variant="ghost"
              >
                <Avatar aria-hidden="true" name={item.name} size="xs" />
                <span className="flex-1 truncate text-left">{item.name}</span>
              </Button>
            </li>
          ))}
        </ul>
        <Pane
          defaultSize={264}
          label={person?.name ?? "Person"}
          maxSize={400}
          minSize={240}
          mode={mode}
          onOpenChange={(open) => {
            if (!open) setName(null)
          }}
          open={person != null}
        >
          {person ? (
            <>
              <PaneHeader
                description={`${person.role} · ${person.city}`}
                media={<Avatar aria-hidden="true" name={person.name} size="xl" />}
                title={person.name}
              />
              <PaneBody>
                <ul className="flex flex-col gap-4 text-sm">
                  {NOTES.map((note) => (
                    <li key={note}>{note}</li>
                  ))}
                </ul>
              </PaneBody>
            </>
          ) : null}
        </Pane>
      </PaneLayout>
      <PlaygroundRow>
        <PlaygroundOptions label="Mode" onValueChange={setMode} options={MODES} value={mode} />
      </PlaygroundRow>
    </PlaygroundFigure>
  )
}
