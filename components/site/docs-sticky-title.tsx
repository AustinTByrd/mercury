import type { ElementType, ReactNode } from "react"

import { cn } from "@/lib/utils"

/**
 * Shared sticky chrome so page and section titles push each other at the same top.
 * Solid background with a bottom rule that fades out at both ends, like the article's side rails.
 */
export function DocsStickyTitle({
  as: Tag = "h1",
  id,
  children,
  className,
}: {
  as?: ElementType
  id?: string
  children: ReactNode
  className?: string
}) {
  return (
    <Tag
      className={cn(
        "article-rule sticky top-0 z-10 -mx-8 bg-background px-8 py-3 font-display lg:-mx-10 lg:px-10",
        Tag === "h2" ? "text-2xl" : "text-4xl",
        className
      )}
      id={id}
    >
      {children}
    </Tag>
  )
}
