import { PlaygroundFigure, PlaygroundStage } from "@/components/site/playground"
import { ScrollFade } from "@/lib/scroll-fade"

const tasks = [
  "Review the focus ring on the date picker",
  "Rewrite the empty state",
  "Check contrast in dark mode",
  "Draft the 0.4 notes",
  "Pair on the sidebar resize",
  "Archive the old marketing page",
  "Book the offsite room",
  "Migrate the icons to Heroicons",
]

const teams = [
  "Design",
  "Engineering",
  "Product",
  "Marketing",
  "Research",
  "Support",
  "Finance",
  "Legal",
  "People",
]

function TaskList() {
  return (
    <ul>
      {tasks.map((task) => (
        <li
          className="border-b border-border/70 px-3 py-2.5 text-sm last:border-b-0"
          key={task}
        >
          {task}
        </li>
      ))}
    </ul>
  )
}

function SurfaceCard({ title, note }: { title: string; note: string }) {
  return (
    <div className="flex min-h-[28rem] flex-col rounded-lg bg-surface-3 px-3 py-4 shadow-surface-3">
      <p className="text-sm font-medium text-foreground">{title}</p>
      <p className="mt-1 text-xs text-muted-foreground">{note}</p>
    </div>
  )
}

const SCROLL_FADE_CODE = `import { ScrollFade } from "@/lib/scroll-fade"

<ScrollFade className="h-52">
  {rows}
</ScrollFade>

<ScrollFade blur className="h-52">
  {rows}
</ScrollFade>

<ScrollFade axis="x" blur className="flex gap-2">
  {chips}
</ScrollFade>`

export function ScrollFadeDemo() {
  return (
    <PlaygroundFigure code={SCROLL_FADE_CODE}>
      <PlaygroundStage className="w-full min-w-0 flex-col flex-nowrap items-stretch gap-6 p-6">
        <div className="flex w-full min-w-0 flex-col gap-2">
          <p className="text-sm text-muted-foreground">Vertical</p>
          <div className="w-full min-w-0 overflow-hidden rounded-xl border border-border bg-surface-1">
            <ScrollFade blur className="h-52 overscroll-contain" scrollbar="none">
              <TaskList />
            </ScrollFade>
          </div>
        </div>
        <div className="flex w-full min-w-0 flex-col gap-2">
          <p className="text-sm text-muted-foreground">Horizontal</p>
          <div className="w-full min-w-0 overflow-hidden rounded-xl border border-border bg-surface-1">
            <ScrollFade
              axis="x"
              blur
              className="flex items-center gap-2 overscroll-contain px-3 py-3"
            >
              {teams.map((team) => (
                <span
                  className="shrink-0 rounded-full border border-border px-3 py-1 text-sm text-muted-foreground"
                  key={team}
                >
                  {team}
                </span>
              ))}
            </ScrollFade>
          </div>
        </div>
      </PlaygroundStage>
    </PlaygroundFigure>
  )
}

export function ScrollFadeSurfaceDemo() {
  return (
    <div className="grid w-full min-w-0 grid-cols-2 gap-4">
      <div className="flex min-w-0 flex-col gap-2">
        <p className="text-sm text-muted-foreground">Mask grows</p>
        <div className="min-w-0 overflow-hidden rounded-xl border border-border bg-surface-1">
          <ScrollFade className="h-56 overscroll-contain" scrollbar="none">
            <div className="p-3">
              <SurfaceCard note="Date picker" title="Focus ring" />
            </div>
          </ScrollFade>
        </div>
      </div>
      <div className="flex min-w-0 flex-col gap-2">
        <p className="text-sm text-muted-foreground">Blur fades in</p>
        <div className="min-w-0 overflow-hidden rounded-xl border border-border bg-surface-1">
          <ScrollFade blur className="h-56 overscroll-contain" scrollbar="none">
            <div className="p-3">
              <SurfaceCard note="Rewrite copy" title="Empty state" />
            </div>
          </ScrollFade>
        </div>
      </div>
    </div>
  )
}
