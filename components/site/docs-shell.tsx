"use client"

import * as React from "react"
import { usePathname } from "next/navigation"
import { Bars3Icon } from "@heroicons/react/16/solid"

import { DocsNav } from "@/components/site/docs-nav"
import { Button } from "@/components/ui/button"
import {
  Drawer,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer"
import { cn } from "@/lib/utils"

export function DocsMobileNav() {
  const pathname = usePathname()
  const [open, setOpen] = React.useState(false)

  React.useEffect(() => {
    setOpen(false)
  }, [pathname])

  return (
    <Drawer onOpenChange={setOpen} open={open} showSwipeHandle>
      <div className="pointer-events-none fixed bottom-0 left-0 z-40 p-4 pb-[max(1rem,env(safe-area-inset-bottom))] pl-[max(1rem,env(safe-area-inset-left))] lg:hidden">
        <DrawerTrigger
          render={
            <Button
              className="pointer-events-auto"
              size="lg"
              variant="default"
            />
          }
        >
          <Bars3Icon className="size-4" />
          Menu
        </DrawerTrigger>
      </div>
      <DrawerContent>
        <DrawerHeader className="sr-only">
          <DrawerTitle>Navigation</DrawerTitle>
        </DrawerHeader>
        <div className="min-h-0 flex-1 overflow-y-auto p-6 pb-[max(1.5rem,env(safe-area-inset-bottom))]">
          <DocsNav onNavigate={() => setOpen(false)} />
        </div>
      </DrawerContent>
    </Drawer>
  )
}

export function DocsSidebar() {
  return (
    <aside
      className={cn(
        "pointer-events-none invisible fixed inset-y-0 left-0 z-20 w-[272px] -translate-x-3 overflow-y-auto border-r border-sidebar-border bg-sidebar px-3 py-6 opacity-0",
        "transition-[opacity,translate,visibility] duration-(--duration-exit) ease-(--ease-exit) motion-reduce:transition-none",
        "lg:pointer-events-auto lg:visible lg:translate-x-0 lg:opacity-100 lg:duration-(--duration-standard) lg:ease-(--ease-enter)",
      )}
    >
      <DocsNav />
    </aside>
  )
}
