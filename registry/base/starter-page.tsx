import { AppShell } from "@/components/ui/app-shell"

export default function Page() {
  return (
    <AppShell
      nav={
        <div className="flex flex-col gap-1 p-2 text-sm text-muted-foreground">
          <p className="px-2 py-1.5 font-medium text-foreground">Mercury</p>
          <p className="px-2 py-1.5">Replace this nav</p>
        </div>
      }
    >
      <div className="flex flex-col gap-3 p-6">
        <h1 className="font-display text-3xl">Your app starts here</h1>
        <p className="max-w-prose text-muted-foreground">
          The starter kit components are in components/ui (CRUD defaults —
          Card, Avatar, forms, overlays, AppShell). Optional marketing items
          like Faq, Highlight, and Lightbox stay a la carte. Edit this page,
          and change defaults in components/providers.tsx.
        </p>
      </div>
    </AppShell>
  )
}
