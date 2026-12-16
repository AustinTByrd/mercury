import { DocsStickyTitle } from "@/components/site/docs-sticky-title"
import { InstallCommand } from "@/components/site/install-command"

export function DocsArticleHeader({
  title,
  lede,
  install,
}: {
  title: string
  lede?: string
  install?: string | string[]
  /** Kept for call-site compatibility; sticky titles no longer need the toc. */
  toc?: unknown
}) {
  return (
    <header className="flex flex-col gap-3" id="overview">
      <DocsStickyTitle>{title}</DocsStickyTitle>
      {lede ? (
        <p className="text-lg text-muted-foreground italic">{lede}</p>
      ) : null}
      {install ? <InstallCommand command={install} /> : null}
    </header>
  )
}
