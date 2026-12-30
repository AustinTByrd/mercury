"use client"

import * as React from "react"

import { AppShell } from "@/components/ui/app-shell"
import { Button } from "@/components/ui/button"
import { Empty } from "@/components/ui/empty"
import { Form, useMercuryForm } from "@/components/ui/form"

import {
  deleteWorkspace,
  sampleSettings,
  saveSettings,
  SECTIONS,
  settingsSchema,
  type SaveResult,
  type SettingsValues,
} from "./data"
import { LeaveWarning } from "./leave-warning"
import { SaveBar } from "./save-bar"
import { SectionContent } from "./sections"
import { SettingsNav } from "./settings-nav"
import { openSection, useSection } from "./use-section"

export function Settings({
  initial = sampleSettings,
  backHref = "/",
  onSave = saveSettings,
  onDelete = deleteWorkspace,
}: {
  initial?: SettingsValues
  backHref?: string
  onSave?: (values: SettingsValues) => Promise<SaveResult>
  onDelete?: () => Promise<void>
}) {
  const section = useSection()
  const form = useMercuryForm(settingsSchema, { defaultValues: initial })
  const { dirtyFields, errors, isDirty, submitCount } = form.formState
  const [saved, setSaved] = React.useState(false)
  const [deleted, setDeleted] = React.useState(false)
  const headingRef = React.useRef<HTMLHeadingElement>(null)
  const shownRef = React.useRef(section)
  const handledRef = React.useRef(0)

  const title = SECTIONS.find((item) => item.id === section)?.title
  const changedIn = SECTIONS.filter((item) => item.fields.some((name) => dirtyFields[name])).map(
    (item) => item.title
  )

  // The save bar leaves with its buttons, so focus needs somewhere to go.
  const keepFocus = () => {
    const active = document.activeElement
    if (!active || active === document.body || active.closest("[data-slot=save-bar]")) {
      headingRef.current?.focus({ preventScroll: true })
    }
  }

  const save = async (values: SettingsValues) => {
    try {
      const refused = await onSave(values)
      if (refused) {
        form.setError(refused.field, { type: "server", message: refused.message })
        return
      }
      form.reset(values)
      setSaved(true)
      keepFocus()
    } catch {
      form.setError("root", {
        message: "Changes weren't saved. Check your connection and try again.",
      })
    }
  }

  React.useEffect(() => {
    if (!saved) return
    const timer = window.setTimeout(() => setSaved(false), 2400)
    return () => window.clearTimeout(timer)
  }, [saved])

  // Each section starts at its top.
  React.useEffect(() => {
    if (shownRef.current === section) return
    shownRef.current = section
    headingRef.current?.scrollIntoView({ block: "end" })
  }, [section])

  // A failed save opens the section with the first error, then focuses it.
  React.useEffect(() => {
    if (submitCount === handledRef.current) return
    const target = SECTIONS.find((item) => item.fields.some((name) => errors[name]))
    if (target && target.id !== section) {
      openSection(target.id)
      return
    }
    handledRef.current = submitCount
    const name = target?.fields.find((field) => errors[field])
    if (name) form.setFocus(name)
  }, [errors, form, section, submitCount])

  if (deleted) {
    return (
      <main className="flex min-h-svh items-center justify-center">
        <Empty
          actions={<Button onClick={() => setDeleted(false)}>Restore workspace</Button>}
          description="You can restore it for the next 30 days."
          title={`${form.getValues("workspaceName")} was deleted`}
        />
      </main>
    )
  }

  return (
    <AppShell nav={<SettingsNav backHref={backHref} section={section} />} title="Settings">
      <Form
        className="flex shrink-0 grow flex-col *:data-[slot=field-group]:flex-1"
        form={form}
        onSubmit={save}
      >
        <div className="mx-auto flex w-full max-w-xl flex-col gap-8 px-4 py-8 sm:px-6">
          <h1 className="font-display text-2xl outline-none" ref={headingRef} tabIndex={-1}>
            {title}
          </h1>
          <SectionContent
            id={section}
            onDelete={async () => {
              await onDelete()
              form.reset()
              setDeleted(true)
            }}
          />
        </div>
        <SaveBar
          changedIn={changedIn}
          onDiscard={() => {
            form.reset()
            keepFocus()
          }}
          saved={saved}
        />
      </Form>
      <LeaveWarning changedIn={changedIn} when={isDirty} />
    </AppShell>
  )
}
