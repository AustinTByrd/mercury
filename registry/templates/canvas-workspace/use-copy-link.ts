"use client"

import * as React from "react"

/** Copies the address of the page, which includes the view and the open painting. */
export function useCopyLink() {
  const [copied, setCopied] = React.useState(false)

  React.useEffect(() => {
    if (!copied) return
    const timer = window.setTimeout(() => setCopied(false), 2000)
    return () => window.clearTimeout(timer)
  }, [copied])

  const copy = () => {
    navigator.clipboard.writeText(window.location.href).then(
      () => setCopied(true),
      () => {}
    )
  }

  return { copied, copy }
}
