import type { Metadata } from "next"

import { SettingsFailedSave } from "@/app/demos/settings-docs"

export const metadata: Metadata = {
  title: "Settings failed save — Mercury",
}

export default function SettingsFailedSavePage() {
  return <SettingsFailedSave />
}
