import type { ReactNode } from "react"
import type { Metadata } from "next"
import { GeistMono } from "geist/font/mono"
import { GeistSans } from "geist/font/sans"
import { Caveat, Inter } from "next/font/google"
import localFont from "next/font/local"

import { MercuryProvider } from "@/components/mercury-provider"

import "./globals.css"

const geistSans = GeistSans

const geistMono = GeistMono

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
})

const caveat = Caveat({
  variable: "--font-hand",
  subsets: ["latin"],
  weight: "400",
})

const geistSerif = localFont({
  src: "../node_modules/geist/dist/fonts/geist-serif/GeistSerifVF.woff2",
  variable: "--font-geist-serif",
  weight: "100 900",
  fallback: ["Times New Roman", "Times", "serif"],
  adjustFontFallback: "Times New Roman",
})

export const metadata: Metadata = {
  title: "Mercury",
  description:
    "A personal design system as a shadcn registry. Your components. Your defaults. Every project.",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode
}>) {
  return (
    <html
      className={`${geistSans.variable} ${geistMono.variable} ${geistSerif.variable} ${inter.variable} ${caveat.variable}`}
      lang="en"
      suppressHydrationWarning
    >
      <body className="min-h-svh antialiased">
        <MercuryProvider defaultTheme="system" enableSystem>
          {children}
        </MercuryProvider>
      </body>
    </html>
  )
}
