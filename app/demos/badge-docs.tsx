import { PlaygroundFigure, PlaygroundStage } from "@/components/site/playground"
import { Badge } from "@/components/ui/badge"
import { chartPalette } from "@/lib/chart-palette"

const BADGE_CODE = `import { Badge } from "@/components/ui/badge"

<Badge>Draft</Badge>
<Badge color="blue">Live</Badge>
<Badge color="sage" size="lg">Healthy</Badge>`

const labels: Record<(typeof chartPalette)[number], string> = {
  blue: "Live",
  sand: "Queued",
  terracotta: "At risk",
  plum: "Review",
  sage: "Healthy",
  amber: "Warning",
}

export function BadgeDemo() {
  return (
    <PlaygroundFigure code={BADGE_CODE}>
      <PlaygroundStage className="flex-col gap-4">
        <div className="flex flex-wrap items-center justify-center gap-2">
          <Badge>Draft</Badge>
          {chartPalette.map((color) => (
            <Badge color={color} key={color}>
              {labels[color]}
            </Badge>
          ))}
        </div>
        <div className="flex flex-wrap items-center justify-center gap-2">
          <Badge size="lg">Draft</Badge>
          {chartPalette.map((color) => (
            <Badge color={color} key={color} size="lg">
              {labels[color]}
            </Badge>
          ))}
        </div>
      </PlaygroundStage>
    </PlaygroundFigure>
  )
}
