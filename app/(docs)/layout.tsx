import type { ReactNode } from "react"
import { Suspense } from "react"

import { KitSettingsProvider } from "@/components/site/kit-settings-provider"
import { DocsMobileNav, DocsSidebar } from "@/components/site/docs-shell"

export default function DocsLayout({
  children,
}: Readonly<{
  children: ReactNode
}>) {
  return (
    <KitSettingsProvider>
      <div className="min-h-svh">
        <Suspense fallback={null}>
          <DocsMobileNav />
        </Suspense>
        <Suspense fallback={null}>
          <DocsSidebar />
        </Suspense>
        <div className="min-w-0 px-6 pt-10 pb-24 transition-[padding] duration-(--duration-considered) ease-[cubic-bezier(0.45,0,0.2,1)] motion-reduce:transition-none lg:py-16 lg:pl-[272px] xl:pr-[280px]">
          {children}
        </div>
      </div>
    </KitSettingsProvider>
  )
}
