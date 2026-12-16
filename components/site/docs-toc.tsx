import type { TocItem } from "@/lib/catalog"
import { DocsTocNav } from "@/components/site/docs-toc-nav"
import { MakeThemYours } from "@/components/site/make-them-yours"
import { cn } from "@/lib/utils"

export function DocsToc({ items }: { items: TocItem[] }) {
  return (
    <div
      className={cn(
        "pointer-events-none invisible fixed inset-y-0 right-0 z-20 w-[280px] translate-x-full overflow-y-auto py-10 pr-6 pl-3 opacity-0 blur-[4px]",
        "transition-[opacity,translate,filter,visibility] duration-(--duration-exit) ease-(--ease-exit) motion-reduce:transition-none",
        "xl:pointer-events-auto xl:visible xl:translate-x-0 xl:opacity-100 xl:blur-none xl:duration-(--duration-standard) xl:ease-(--ease-enter) xl:delay-150",
      )}
    >
      <div className="flex flex-col gap-8">
        {items.length > 0 ? (
          <div className="flex flex-col gap-3">
            <p className="text-sm font-medium">On this page</p>
            <DocsTocNav items={items} />
          </div>
        ) : null}
        <MakeThemYours />
      </div>
    </div>
  )
}
