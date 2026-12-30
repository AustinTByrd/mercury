import type { Metadata } from "next"

import { Settings } from "@/components/settings/settings"

export const metadata: Metadata = {
  title: "Settings preview — Mercury",
}

export default function SettingsPreviewPage() {
  return <Settings backHref="/preview/data-table" />
}
