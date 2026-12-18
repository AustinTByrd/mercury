import { highlightCode } from "@/lib/highlight-code"
import { cn } from "@/lib/utils"

export function CodeBlock({
  children,
  className,
  bare = false,
}: {
  children: string
  className?: string
  /** Omit card surface, rounding, and shadow when hosted inside another container. */
  bare?: boolean
}) {
  return (
    <pre
      className={cn(
        "code-block overflow-x-auto whitespace-pre font-mono text-[13px] leading-5 text-foreground",
        !bare && "rounded-xl bg-surface-2 px-4 py-3.5 shadow-surface-1",
        className,
      )}
      dangerouslySetInnerHTML={{ __html: highlightCode(children) }}
    />
  )
}
