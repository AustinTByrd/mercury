// @mercury 0.3.0
"use client"

import * as React from "react"

import { TooltipProvider } from "@/components/ui/tooltip"
import { breakpoints } from "@/lib/breakpoints"
import {
  FocusProvider,
  type FocusStyle,
} from "@/lib/focus-context"
import {
  ShapeProvider,
  type ShapeVariant,
} from "@/lib/shape-context"
import {
  SizeProvider,
  type SizeVariant,
} from "@/lib/size-context"
import { SurfaceProvider } from "@/lib/surface-context"
import { ThemeProvider } from "@/lib/theme-mode"

type MercuryContextValue = {
  isMobile: boolean
}

const MercuryContext = React.createContext<MercuryContextValue | null>(
  null
)

export function useMercury() {
  const context = React.useContext(MercuryContext)

  if (!context) {
    throw new Error("useMercury must be used within MercuryProvider.")
  }

  return context
}

export function MercuryProvider({
  children,
  breakpoint = breakpoints.md.px,
  isMobile: isMobileProp,
  defaultTheme = "dark",
  enableSystem = true,
  forcedTheme,
  size = "default",
  shape = "rounded",
  focusStyle = "match-hover",
}: {
  children: React.ReactNode
  breakpoint?: number
  isMobile?: boolean
  defaultTheme?: "light" | "dark" | "system"
  enableSystem?: boolean
  forcedTheme?: "light" | "dark"
  size?: SizeVariant
  shape?: ShapeVariant
  focusStyle?: FocusStyle
}) {
  const [isMobileDetected, setIsMobileDetected] = React.useState(false)

  React.useEffect(() => {
    const media = window.matchMedia(`(max-width: ${breakpoint - 1}px)`)
    const update = () => setIsMobileDetected(media.matches)

    update()
    media.addEventListener("change", update)
    return () => media.removeEventListener("change", update)
  }, [breakpoint])

  const isMobile = isMobileProp ?? isMobileDetected

  return (
    <ThemeProvider
      attribute="class"
      // Snap palette changes together. Without this, controls that transition
      // background-color fade while the page snaps (reads as a flash).
      // Theme mode uses a shared external store so Next.js cacheComponents /
      // Activity cannot re-apply a stale light/dark class from a hidden tree.
      disableTransitionOnChange
      defaultTheme={defaultTheme}
      enableSystem={enableSystem}
      forcedTheme={forcedTheme}
    >
      <SizeProvider size={size}>
        <ShapeProvider shape={shape}>
          <FocusProvider focusStyle={focusStyle}>
            <TooltipProvider>
              <MercuryContext.Provider value={{ isMobile }}>
                <SurfaceProvider value={1}>{children}</SurfaceProvider>
              </MercuryContext.Provider>
            </TooltipProvider>
          </FocusProvider>
        </ShapeProvider>
      </SizeProvider>
    </ThemeProvider>
  )
}
