import type { Metadata } from "next"

import { Customers } from "@/components/customers/customers"
import { Toaster, ToastProvider } from "@/components/ui/toast"

export const metadata: Metadata = {
  title: "Data table preview — Mercury",
}

export default function DataTablePreviewPage() {
  // Apps made with Mercury mount these at the root.
  return (
    <ToastProvider>
      <Customers />
      <Toaster />
    </ToastProvider>
  )
}
