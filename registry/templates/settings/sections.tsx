"use client"

import { useFormContext, useWatch } from "react-hook-form"

import { FormInput, FormTextarea } from "@/components/ui/form"

import { DAYS, SESSIONS, TIME_ZONES, WEEK_STARTS, type SectionId, type SettingsValues } from "./data"
import { DeleteWorkspace } from "./delete-workspace"
import { FormSelect, FormSwitch, SettingsGroup } from "./form-fields"

function Profile() {
  return (
    <SettingsGroup description="People in your workspace see this." title="About you">
      <FormInput<SettingsValues> autoComplete="name" label="Name" name="name" />
      <FormInput<SettingsValues>
        autoComplete="email"
        description="Sign-in links and notifications go here."
        label="Email"
        name="email"
        type="email"
      />
      <FormTextarea<SettingsValues>
        count="characters"
        label="Bio"
        labelAside="Optional"
        maxLength={160}
        name="bio"
      />
    </SettingsGroup>
  )
}

function Workspace({ onDelete }: { onDelete: () => Promise<void> }) {
  const { formState } = useFormContext<SettingsValues>()

  return (
    <>
      <SettingsGroup title="General">
        <FormInput<SettingsValues> autoComplete="off" label="Name" name="workspaceName" />
        <FormInput<SettingsValues>
          autoCapitalize="none"
          autoComplete="off"
          description="Old links stop working when you change it."
          label="Address"
          name="address"
          spellCheck={false}
          start="app.example/"
        />
      </SettingsGroup>
      <SettingsGroup description="Used for reports and due dates." title="Dates">
        <FormSelect label="Time zone" name="timeZone" options={TIME_ZONES} />
        <FormSelect label="Week starts on" name="weekStart" options={WEEK_STARTS} />
      </SettingsGroup>
      <SettingsGroup
        description="Removes the workspace for everyone in it."
        title="Delete workspace"
      >
        {/* The saved name, so an unsaved rename cannot change what to type. */}
        <DeleteWorkspace name={formState.defaultValues?.workspaceName ?? ""} onDelete={onDelete} />
      </SettingsGroup>
    </>
  )
}

function Notifications() {
  const summary = useWatch<SettingsValues, "summary">({ name: "summary" })

  return (
    <>
      <SettingsGroup title="Email me when">
        <div className="flex flex-col gap-3">
          <FormSwitch label="Someone mentions me" name="mentions" />
          <FormSwitch label="A customer is assigned to me" name="assigned" />
        </div>
      </SettingsGroup>
      <SettingsGroup title="Summary">
        <FormSwitch
          description="New customers, renewals, and overdue invoices."
          label="Send a weekly summary"
          name="summary"
        />
        <FormSelect disabled={!summary} label="Send it on" name="summaryDay" options={DAYS} />
      </SettingsGroup>
    </>
  )
}

function Security() {
  return (
    <SettingsGroup description="Applies to everyone in the workspace." title="Signing in">
      <FormSwitch
        description="People without it set it up the next time they sign in."
        label="Require two-step verification"
        name="twoStep"
      />
      <FormSelect label="Sign people out after" name="session" options={SESSIONS} />
    </SettingsGroup>
  )
}

export function SectionContent({
  id,
  onDelete,
}: {
  id: SectionId
  onDelete: () => Promise<void>
}) {
  if (id === "workspace") return <Workspace onDelete={onDelete} />
  if (id === "notifications") return <Notifications />
  if (id === "security") return <Security />
  return <Profile />
}
