import type { Metadata } from "next"

import { Inbox } from "@/components/inbox/inbox"
import { Toaster, ToastProvider } from "@/components/ui/toast"

export const metadata: Metadata = {
  title: "List and detail preview — Mercury",
}

export default function ListDetailPreviewPage() {
  // Apps made with Mercury mount these at the root.
  return (
    <ToastProvider>
      <Inbox />
      <Toaster />
    </ToastProvider>
  )
}
