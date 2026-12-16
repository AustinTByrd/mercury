import { highlightCode } from "@/lib/highlight-code"
import { cn } from "@/lib/utils"

export function CodeBlock({
  children,
  className,
}: {
  children: string
  className?: string
}) {
  return (
    <pre
      className={cn(
        "code-block overflow-x-auto whitespace-pre rounded-xl bg-surface-2 px-4 py-3.5 font-mono text-[13px] leading-5 text-foreground shadow-surface-1",
        className,
      )}
      dangerouslySetInnerHTML={{ __html: highlightCode(children) }}
    />
  )
}
