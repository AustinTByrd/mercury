"use client"

import * as React from "react"

import { saveSettings } from "@/components/settings/data"
import { Settings } from "@/components/settings/settings"

/** The first save fails, and trying again works. */
export function SettingsFailedSave() {
  const failed = React.useRef(false)

  return (
    <Settings
      backHref="/preview/data-table"
      onSave={async (values) => {
        const result = await saveSettings(values)
        if (failed.current) return result
        failed.current = true
        throw new Error("Demo failure")
      }}
    />
  )
}
