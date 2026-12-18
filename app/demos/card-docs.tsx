"use client"

import * as React from "react"
import {
  ArrowDownTrayIcon,
  ArrowTrendingUpIcon,
  BoltIcon,
  BookmarkIcon,
  CheckCircleIcon,
  CheckIcon,
  ClockIcon,
  CloudArrowUpIcon,
  CommandLineIcon,
  CubeTransparentIcon,
  EllipsisHorizontalIcon,
  HeartIcon,
  PlayIcon,
  PlusIcon,
  ShareIcon,
  ShoppingBagIcon,
  SparklesIcon,
  Square2StackIcon,
  Squares2X2Icon,
} from "@heroicons/react/16/solid"

import {
  PlaygroundFigure,
  PlaygroundOptions,
  PlaygroundRow,
} from "@/components/site/playground"
import { Avatar, AvatarStack } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardAction,
  CardBento,
  CardBentoItem,
  CardContent,
  CardControls,
  CardDescription,
  CardDivider,
  CardFooter,
  CardGrid,
  CardHeader,
  CardLink,
  CardMedia,
  CardMetric,
  CardOverlay,
  CardSplit,
  CardStack,
  CardTitle,
  SurfaceProvider,
  type CardStackDirection,
} from "@/components/ui/card"
import { Image } from "@/components/ui/image"
import { Slider } from "@/components/ui/slider"
import { Switch } from "@/components/ui/switch"
import { PAINTINGS_BY_ID } from "@/lib/docs-paintings"

const HISTORY_ITEMS = [
  {
    id: "deck-layout",
    title: "How do I design a stacked deck of cards?",
    body: "Let's start with the layout and structure. Newest items sit at the front while earlier entries recede upward with gentle scale and surface softening.",
    timestamp: "Just now",
    tag: "Layout",
    icon: Square2StackIcon,
  },
  {
    id: "surface-ladder",
    title: "Audit surface tokens for dark mode contrast",
    body: "Each nested panel reads its substrate and climbs cleanly so cards, menus, and popovers never flatten into the surface behind them.",
    timestamp: "12m ago",
    tag: "Surfaces",
    icon: CubeTransparentIcon,
  },
  {
    id: "spring-damping",
    title: "Tune spring damping for deck expansion",
    body: "Critically damped motion keeps height and transform transitions crisp when fanning a stack into a full history list.",
    timestamp: "48m ago",
    tag: "Motion",
    icon: SparklesIcon,
  },
  {
    id: "smooth-corners",
    title: "Align card geometry with Lisse squircles",
    body: "Panel presets match Mercury radius tokens with squircle smoothing 1, while pills and avatars stay on rounded-full.",
    timestamp: "2h ago",
    tag: "Geometry",
    icon: CommandLineIcon,
  },
  {
    id: "reduced-motion",
    title: "Verify reduced-motion fallback behavior",
    body: "When prefers-reduced-motion is active, spatial travel settles immediately while preserving clear state transitions.",
    timestamp: "Yesterday",
    tag: "A11y",
    icon: CheckCircleIcon,
  },
] as const

const DIRECTION_OPTIONS = [
  { value: "up", label: "up (macOS deck)" },
  { value: "down", label: "down" },
] as const

const DEFAULT_VISIBLE = 4
const DEFAULT_OFFSET = 12
const DEFAULT_SCALE_STEP = 0.05
const DEFAULT_FADE_STEP = 0.2

export function CardStackPlaygroundDemo() {
  const [visibleCount, setVisibleCount] = React.useState(DEFAULT_VISIBLE)
  const [offset, setOffset] = React.useState(DEFAULT_OFFSET)
  const [scaleStep, setScaleStep] = React.useState(DEFAULT_SCALE_STEP)
  const [fadeStep, setFadeStep] = React.useState(DEFAULT_FADE_STEP)
  const [direction, setDirection] = React.useState<CardStackDirection>("up")
  const [expanded, setExpanded] = React.useState(false)
  const [activeIndex, setActiveIndex] = React.useState(0)

  const customized =
    visibleCount !== DEFAULT_VISIBLE ||
    offset !== DEFAULT_OFFSET ||
    scaleStep !== DEFAULT_SCALE_STEP ||
    fadeStep !== DEFAULT_FADE_STEP ||
    direction !== "up"

  const code = `<CardStack
  controls="bottom"
  direction="${direction}"
  fadeStep={${fadeStep.toFixed(2)}}
  offset={${offset}}
  scaleStep={${scaleStep.toFixed(2)}}
  visibleCount={${visibleCount}}
>
  {history.map((entry) => (
    <Card key={entry.id} shadowLevel={3}>
      <CardHeader>
        <CardTitle>{entry.title}</CardTitle>
        <CardAction>{entry.timestamp}</CardAction>
      </CardHeader>
      <CardContent>{entry.body}</CardContent>
    </Card>
  ))}
</CardStack>`

  return (
    <PlaygroundFigure code={code}>
      <SurfaceProvider value={1}>
        <div className="flex min-h-72 flex-col items-center justify-center bg-surface-1 px-6 py-10">
          <div className="w-full max-w-md">
            <CardStack
              activeIndex={activeIndex}
              controls="bottom"
              direction={direction}
              expanded={expanded}
              fadeStep={fadeStep}
              label="Prompt history deck"
              offset={offset}
              onActiveIndexChange={setActiveIndex}
              onExpandedChange={setExpanded}
              scaleStep={scaleStep}
              visibleCount={visibleCount}
            >
              {HISTORY_ITEMS.map((entry) => {
                const Icon = entry.icon
                return (
                  <Card key={entry.id} shadowLevel={3}>
                    <CardHeader>
                      <CardTitle>{entry.title}</CardTitle>
                      <CardAction>
                        <Icon
                          aria-hidden="true"
                          className="size-4 text-muted-foreground/75"
                        />
                      </CardAction>
                    </CardHeader>
                    <CardContent className="pt-1 text-muted-foreground">
                      {entry.body}
                    </CardContent>
                    <CardFooter className="pt-1">
                      <Badge>{entry.tag}</Badge>
                      <span className="inline-flex items-center gap-1 tabular-nums">
                        <ClockIcon aria-hidden="true" className="size-3" />
                        {entry.timestamp}
                      </span>
                    </CardFooter>
                  </Card>
                )
              })}
            </CardStack>
          </div>
        </div>
      </SurfaceProvider>

      <div className="grid gap-3 border-t border-border p-3 sm:grid-cols-2">
        <Slider
          formatValue={(v) => `${v} cards`}
          label="visibleCount"
          max={5}
          min={2}
          onChange={(v) => setVisibleCount(v as number)}
          step={1}
          value={visibleCount}
        />
        <Slider
          formatValue={(v) => `${v}px`}
          label="offset"
          max={24}
          min={6}
          onChange={(v) => setOffset(v as number)}
          step={1}
          value={offset}
        />
        <Slider
          formatValue={(v) => Number(v).toFixed(2)}
          label="scaleStep"
          max={0.1}
          min={0.02}
          onChange={(v) => setScaleStep(Math.round((v as number) * 100) / 100)}
          step={0.01}
          value={scaleStep}
        />
        <Slider
          formatValue={(v) => Number(v).toFixed(2)}
          label="fadeStep"
          max={0.35}
          min={0}
          onChange={(v) => setFadeStep(Math.round((v as number) * 100) / 100)}
          step={0.01}
          value={fadeStep}
        />
      </div>
      <PlaygroundRow label="direction">
        <PlaygroundOptions
          label="Stack direction"
          onValueChange={setDirection}
          options={DIRECTION_OPTIONS}
          value={direction}
        />
        <Button
          disabled={!customized}
          onClick={() => {
            setVisibleCount(DEFAULT_VISIBLE)
            setOffset(DEFAULT_OFFSET)
            setScaleStep(DEFAULT_SCALE_STEP)
            setFadeStep(DEFAULT_FADE_STEP)
            setDirection("up")
          }}
          size="sm"
          variant="ghost"
        >
          Reset
        </Button>
      </PlaygroundRow>
    </PlaygroundFigure>
  )
}

const VARIANT_OPTIONS = [
  { value: "elevated", label: "elevated" },
  { value: "outlined", label: "outlined" },
  { value: "subtle", label: "subtle" },
] as const

const SIZE_OPTIONS = [
  { value: "sm", label: "sm" },
  { value: "default", label: "default" },
  { value: "lg", label: "lg" },
] as const

const INTERACTIVE_OPTIONS = [
  { value: "static", label: "static" },
  { value: "interactive", label: "interactive" },
] as const

export function CardVariantsDemo() {
  const [variant, setVariant] = React.useState<
    "elevated" | "outlined" | "subtle"
  >("elevated")
  const [size, setSize] = React.useState<"sm" | "default" | "lg">("default")
  const [mode, setMode] = React.useState<"static" | "interactive">("static")

  const interactive = mode === "interactive"

  const code = `<Card variant="${variant}" size="${size}"${interactive ? " interactive" : ""}>
  <CardHeader>
    <CardTitle>Release notes · v0.2</CardTitle>
    <CardDescription>
      Composable surfaces, smooth corners, and token-native typography.
    </CardDescription>
    <CardAction>
      <Badge color="sage">Published</Badge>
    </CardAction>
  </CardHeader>
  <CardContent>
    Cards lift two steps above their substrate so nested controls stay crisp.
  </CardContent>
  <CardFooter bordered>
    <span>Updated 4m ago</span>
    <Button size="sm">View diff</Button>
  </CardFooter>
</Card>`

  return (
    <PlaygroundFigure code={code}>
      <SurfaceProvider value={1}>
        <div className="flex min-h-56 items-center justify-center bg-surface-1 px-6 py-10">
          <Card
            className="w-full max-w-md"
            interactive={interactive}
            size={size}
            tabIndex={interactive ? 0 : undefined}
            variant={variant}
          >
            <CardHeader>
              <CardTitle>Release notes · v0.2</CardTitle>
              <CardDescription>
                Composable surfaces, smooth corners, and token-native
                typography.
              </CardDescription>
              <CardAction>
                <Badge color="sage">Published</Badge>
              </CardAction>
            </CardHeader>
            <CardContent>
              Cards lift two steps above their substrate so nested controls,
              badges, and menus always resolve cleanly.
            </CardContent>
            <CardFooter bordered>
              <span>Updated 4m ago</span>
              <Button size="sm">View diff</Button>
            </CardFooter>
          </Card>
        </div>
      </SurfaceProvider>
      <PlaygroundRow label="variant">
        <PlaygroundOptions
          label="Card variant"
          onValueChange={setVariant}
          options={VARIANT_OPTIONS}
          value={variant}
        />
      </PlaygroundRow>
      <PlaygroundRow label="size">
        <PlaygroundOptions
          label="Card size"
          onValueChange={setSize}
          options={SIZE_OPTIONS}
          value={size}
        />
      </PlaygroundRow>
      <PlaygroundRow label="state">
        <PlaygroundOptions
          label="Interaction mode"
          onValueChange={setMode}
          options={INTERACTIVE_OPTIONS}
          value={mode}
        />
      </PlaygroundRow>
    </PlaygroundFigure>
  )
}

export function CardBentoDemo() {
  const code = `<CardBento columns={3}>
  <CardBentoItem colSpan={2} rowSpan={2}>
    <Card>
      <CardHeader>
        <CardTitle>Design system rollout</CardTitle>
        <CardDescription>14 packages synced to Mercury tokens.</CardDescription>
        <CardAction><Badge color="blue">In progress</Badge></CardAction>
      </CardHeader>
      <CardContent>…</CardContent>
      <CardFooter bordered>…</CardFooter>
    </Card>
  </CardBentoItem>
  <CardBentoItem>
    <CardMetric
      delta={<Badge color="sage">+12.4%</Badge>}
      detail="Across 6 workspaces"
      icon={<ArrowTrendingUpIcon />}
      label="Active sessions"
      value="1,284"
    />
  </CardBentoItem>
  <CardBentoItem>
    <CardMetric
      delta={<Badge color="amber">p95</Badge>}
      detail="24h rolling window"
      icon={<BoltIcon />}
      label="Render latency"
      value="18ms"
    />
  </CardBentoItem>
</CardBento>`

  return (
    <PlaygroundFigure code={code}>
      <SurfaceProvider value={1}>
        <div className="bg-surface-1 p-5 sm:p-6">
          <CardBento columns={3}>
            <CardBentoItem colSpan={2} rowSpan={2}>
              <Card>
                <CardHeader>
                  <CardTitle>Design system rollout</CardTitle>
                  <CardDescription>
                    14 packages synced to Mercury surfaces and smooth
                    corners.
                  </CardDescription>
                  <CardAction>
                    <Badge color="blue">In progress</Badge>
                  </CardAction>
                </CardHeader>
                <CardContent className="flex flex-1 flex-col justify-between gap-4">
                  <p className="text-sm text-pretty text-muted-foreground">
                    All primitives share one semantic token ladder, so dark mode
                    elevation and hover washes work a la carte without copying
                    global styles.
                  </p>
                  <div className="grid grid-cols-3 gap-2 rounded-lg bg-muted/60 p-3">
                    <div className="flex flex-col gap-0.5">
                      <span className="text-xs text-muted-foreground">
                        Components
                      </span>
                      <span className="text-sm font-medium tabular-nums text-foreground">
                        28 / 30
                      </span>
                    </div>
                    <div className="flex flex-col gap-0.5">
                      <span className="text-xs text-muted-foreground">
                        Contrast
                      </span>
                      <span className="text-sm font-medium tabular-nums text-foreground">
                        7.4:1
                      </span>
                    </div>
                    <div className="flex flex-col gap-0.5">
                      <span className="text-xs text-muted-foreground">
                        Bundle
                      </span>
                      <span className="text-sm font-medium tabular-nums text-foreground">
                        4.2 kB
                      </span>
                    </div>
                  </div>
                </CardContent>
                <CardFooter bordered>
                  <AvatarStack label="Rollout reviewers" max={3} size="xs">
                    <Avatar name="Ada Lovelace" />
                    <Avatar name="Grace Hopper" />
                    <Avatar name="Alan Turing" />
                    <Avatar name="Margaret Hamilton" />
                  </AvatarStack>
                  <Button size="sm" variant="outlined">
                    Inspect tokens
                  </Button>
                </CardFooter>
              </Card>
            </CardBentoItem>
            <CardBentoItem>
              <CardMetric
                delta={<Badge color="sage">+12.4%</Badge>}
                detail="Across 6 workspaces"
                icon={<ArrowTrendingUpIcon />}
                label="Active sessions"
                value="1,284"
              />
            </CardBentoItem>
            <CardBentoItem>
              <CardMetric
                delta={<Badge color="amber">p95</Badge>}
                detail="24h rolling window"
                icon={<BoltIcon />}
                label="Render latency"
                value="18ms"
              />
            </CardBentoItem>
          </CardBento>
        </div>
      </SurfaceProvider>
    </PlaygroundFigure>
  )
}

const GRID_COLUMN_OPTIONS = [
  { value: "2", label: "2 columns" },
  { value: "3", label: "3 columns" },
] as const

const GRID_GAP_OPTIONS = [
  { value: "sm", label: "sm" },
  { value: "default", label: "default" },
  { value: "lg", label: "lg" },
] as const

const GRID_CARDS = [
  {
    title: "Surface ladder",
    description: "Automatic depth elevation for nested dialogs, cards, and menus.",
    badge: "System",
    color: "blue" as const,
  },
  {
    title: "Smooth corners",
    description: "Lisse squircles matched to --radius tokens with zero clipping.",
    badge: "Geometry",
    color: "plum" as const,
  },
  {
    title: "Reduced motion",
    description: "Springs settle immediately when prefers-reduced-motion is on.",
    badge: "Motion",
    color: "sage" as const,
  },
] as const

export function CardGridDemo() {
  const [columns, setColumns] = React.useState<"2" | "3">("3")
  const [gap, setGap] = React.useState<"sm" | "default" | "lg">("default")

  const cols = Number(columns) as 2 | 3

  const code = `<CardGrid columns={${cols}} gap="${gap}">
  {items.map((item) => (
    <Card key={item.title} size="sm">
      <CardHeader>
        <CardTitle>{item.title}</CardTitle>
        <CardAction><Badge color={item.color}>{item.badge}</Badge></CardAction>
      </CardHeader>
      <CardContent>{item.description}</CardContent>
    </Card>
  ))}
</CardGrid>`

  return (
    <PlaygroundFigure code={code}>
      <SurfaceProvider value={1}>
        <div className="bg-surface-1 p-5 sm:p-6">
          <CardGrid columns={cols} gap={gap}>
            {GRID_CARDS.map((item) => (
              <Card key={item.title} size="sm">
                <CardHeader>
                  <CardTitle>{item.title}</CardTitle>
                  <CardAction>
                    <Badge color={item.color}>{item.badge}</Badge>
                  </CardAction>
                </CardHeader>
                <CardContent className="text-muted-foreground">
                  {item.description}
                </CardContent>
              </Card>
            ))}
          </CardGrid>
        </div>
      </SurfaceProvider>
      <PlaygroundRow label="columns">
        <PlaygroundOptions
          label="Grid columns"
          onValueChange={setColumns}
          options={GRID_COLUMN_OPTIONS}
          value={columns}
        />
      </PlaygroundRow>
      <PlaygroundRow label="gap">
        <PlaygroundOptions
          label="Grid gap"
          onValueChange={setGap}
          options={GRID_GAP_OPTIONS}
          value={gap}
        />
      </PlaygroundRow>
    </PlaygroundFigure>
  )
}

const MEDIA_POS_OPTIONS = [
  { value: "start", label: "start" },
  { value: "end", label: "end" },
] as const

const SPLIT_RATIO_OPTIONS = [
  { value: "1/3", label: "1/3" },
  { value: "2/5", label: "2/5" },
  { value: "1/2", label: "1/2" },
] as const

export function CardSplitDemo() {
  const [mediaPosition, setMediaPosition] = React.useState<"start" | "end">(
    "start",
  )
  const [ratio, setRatio] = React.useState<"1/3" | "2/5" | "1/2">("2/5")
  const splitPainting = PAINTINGS_BY_ID["school-of-athens"]

  const code = `<CardSplit
  media={
    <Image
      alt="${splitPainting.alt}"
      bordered={false}
      className="size-full"
      lowSrc="${splitPainting.lowSrc}"
      src="${splitPainting.src}"
    />
  }
  mediaPosition="${mediaPosition}"
  ratio="${ratio}"
>
  <CardHeader>
    <CardTitle>Study notes: ${splitPainting.title}</CardTitle>
    <CardDescription>${splitPainting.artist} · ${splitPainting.collection}, ${splitPainting.year}</CardDescription>
  </CardHeader>
  <CardContent>
    Switches cleanly from a side-by-side layout to a vertical stack when the container narrows.
  </CardContent>
  <CardFooter bordered>
    <span>4 min read</span>
    <Button size="sm">Open note</Button>
  </CardFooter>
</CardSplit>`

  return (
    <PlaygroundFigure code={code}>
      <SurfaceProvider value={1}>
        <div className="bg-surface-1 p-5 sm:p-6">
          <CardSplit
            media={
              <Image
                alt={splitPainting.alt}
                bordered={false}
                className="size-full"
                lowSrc={splitPainting.lowSrc}
                src={splitPainting.src}
              />
            }
            mediaPosition={mediaPosition}
            ratio={ratio}
          >
            <CardHeader>
              <CardTitle>Study notes: {splitPainting.title}</CardTitle>
              <CardDescription>
                {splitPainting.artist} · {splitPainting.collection},{" "}
                {splitPainting.year}
              </CardDescription>
            </CardHeader>
            <CardContent className="text-muted-foreground">
              Uses CSS container queries so the card flips between horizontal
              and stacked orientations based on its own width, not the viewport.
            </CardContent>
            <CardFooter bordered>
              <span>4 min read</span>
              <Button size="sm">Open note</Button>
            </CardFooter>
          </CardSplit>
        </div>
      </SurfaceProvider>
      <PlaygroundRow label="mediaPosition">
        <PlaygroundOptions
          label="Media pane side"
          onValueChange={setMediaPosition}
          options={MEDIA_POS_OPTIONS}
          value={mediaPosition}
        />
      </PlaygroundRow>
      <PlaygroundRow label="ratio">
        <PlaygroundOptions
          label="Media pane ratio"
          onValueChange={setRatio}
          options={SPLIT_RATIO_OPTIONS}
          value={ratio}
        />
      </PlaygroundRow>
    </PlaygroundFigure>
  )
}

// ---------------------------------------------------------------------------
// Documented Card Patterns (12 copyable recipes)
// ---------------------------------------------------------------------------

const MEDIA_RECIPE_OPTIONS = [
  { value: "tile", label: "Media tile" },
  { value: "poster", label: "Editorial poster" },
  { value: "asset", label: "Asset gallery" },
] as const

const MEDIA_RECIPE_CODE: Record<
  (typeof MEDIA_RECIPE_OPTIONS)[number]["value"],
  string
> = {
  tile: `<Card className="overflow-hidden" interactive>
  <CardMedia aspect="4/3" bleed bordered={false}>
    <Image
      alt="The Birth of Venus by Sandro Botticelli"
      className="size-full"
      lowSrc="/paintings/birth-of-venus-lqip.webp"
      src="/paintings/birth-of-venus.webp"
    />
    <CardOverlay align="between" scrim="both">
      <div className="flex items-center justify-between gap-2">
        <Badge className="bg-black/45 text-white backdrop-blur-sm">Uffizi</Badge>
        {/* Hidden until hover/focus on pointer devices; always visible on touch. */}
        <CardControls reveal="hover">
          <Button aria-label="Favorite" size="icon-sm">
            <HeartIcon />
          </Button>
          <Button aria-label="Share" size="icon-sm">
            <ShareIcon />
          </Button>
          <Button aria-label="Download" size="icon-sm">
            <ArrowDownTrayIcon />
          </Button>
        </CardControls>
      </div>
      <div>
        <p className="text-sm font-medium text-white">The Birth of Venus</p>
        <p className="text-xs text-white/75">Botticelli · c. 1484–1486</p>
      </div>
    </CardOverlay>
  </CardMedia>
</Card>`,
  poster: `<Card className="overflow-hidden">
  <CardMedia aspect="portrait" bleed bordered={false}>
    <Image
      alt="Lady with an Ermine by Leonardo da Vinci"
      className="size-full"
      lowSrc="/paintings/lady-with-an-ermine-lqip.webp"
      src="/paintings/lady-with-an-ermine.webp"
    />
    <CardOverlay align="bottom" scrim="bottom">
      <Badge className="w-fit bg-white/15 text-white backdrop-blur-sm">
        Plate 03
      </Badge>
      <h3 className="font-display text-xl text-balance text-white">
        Leonardo’s Milan portrait studies
      </h3>
      <p className="text-xs text-white/75">
        Czartoryski Museum · c. 1489
      </p>
    </CardOverlay>
  </CardMedia>
</Card>`,
  asset: `<Card className="overflow-hidden" interactive size="sm">
  <CardMedia aspect="4/3" bordered={false}>
    <Image
      alt="The Hunters in the Snow by Pieter Bruegel the Elder"
      className="size-full"
      imgClassName="transition-transform duration-(--duration-standard) ease-(--ease-standard) group-hover/card:scale-[1.03]"
      lowSrc="/paintings/hunters-in-the-snow-lqip.webp"
      src="/paintings/hunters-in-the-snow.webp"
    />
  </CardMedia>
  <CardHeader>
    <CardTitle>
      <CardLink href="#asset">hunters-in-the-snow.webp</CardLink>
    </CardTitle>
    <CardDescription>1400 × 996 · 227 kB</CardDescription>
    <CardAction>
      <Button aria-label="More options" size="icon-sm" variant="ghost">
        <EllipsisHorizontalIcon />
      </Button>
    </CardAction>
  </CardHeader>
</Card>`,
}

export function CardMediaPatternsDemo() {
  const [recipe, setRecipe] =
    React.useState<(typeof MEDIA_RECIPE_OPTIONS)[number]["value"]>("tile")
  const [liked, setLiked] = React.useState(false)
  const venus = PAINTINGS_BY_ID["birth-of-venus"]
  const ermine = PAINTINGS_BY_ID["lady-with-an-ermine"]
  const hunters = PAINTINGS_BY_ID["hunters-in-the-snow"]

  return (
    <PlaygroundFigure code={MEDIA_RECIPE_CODE[recipe]}>
      <SurfaceProvider value={1}>
        <div className="bg-surface-1 p-5 sm:p-6">
          <CardGrid columns={3}>
            {/* 1. Media tile with hover / touch controls */}
            <Card className="overflow-hidden" interactive>
              <CardMedia aspect="4/3" bleed bordered={false}>
                <Image
                  alt={venus.alt}
                  className="size-full"
                  lowSrc={venus.lowSrc}
                  src={venus.src}
                />
                <CardOverlay align="between" scrim="both">
                  <div className="flex items-center justify-between gap-2">
                    <Badge className="bg-black/45 text-white backdrop-blur-sm">
                      Uffizi
                    </Badge>
                    <CardControls reveal="hover">
                      <Button
                        aria-label={liked ? "Remove favorite" : "Favorite"}
                        aria-pressed={liked}
                        onClick={() => setLiked((v) => !v)}
                        size="icon-sm"
                      >
                        <HeartIcon
                          className={liked ? "text-destructive" : undefined}
                        />
                      </Button>
                      <Button aria-label="Share" size="icon-sm">
                        <ShareIcon />
                      </Button>
                      <Button aria-label="Download" size="icon-sm">
                        <ArrowDownTrayIcon />
                      </Button>
                    </CardControls>
                  </div>
                  <div className="flex flex-col gap-0.5">
                    <p className="text-sm font-medium text-white">
                      {venus.title}
                    </p>
                    <p className="text-xs text-white/75">
                      Botticelli · {venus.year}
                    </p>
                  </div>
                </CardOverlay>
              </CardMedia>
            </Card>

            {/* 2. Editorial poster card */}
            <Card className="overflow-hidden">
              <CardMedia aspect="4/3" bleed bordered={false}>
                <Image
                  alt={ermine.alt}
                  className="size-full"
                  imgClassName="object-top"
                  lowSrc={ermine.lowSrc}
                  src={ermine.src}
                />
                <CardOverlay align="bottom" scrim="bottom">
                  <Badge className="w-fit bg-white/15 text-white backdrop-blur-sm">
                    Plate 03
                  </Badge>
                  <h3 className="font-display text-xl text-balance text-white">
                    Leonardo’s Milan portrait studies
                  </h3>
                  <p className="text-xs text-white/75">
                    {ermine.collection} · c. 1489
                  </p>
                </CardOverlay>
              </CardMedia>
            </Card>

            {/* 3. Asset / gallery card with stretched CardLink + independent action */}
            <Card className="overflow-hidden" interactive size="sm">
              <CardMedia aspect="4/3" bordered={false}>
                <Image
                  alt={hunters.alt}
                  className="size-full"
                  imgClassName="transition-transform duration-(--duration-standard) ease-(--ease-standard) group-hover/card:scale-[1.03]"
                  lowSrc={hunters.lowSrc}
                  src={hunters.src}
                />
              </CardMedia>
              <CardHeader>
                <CardTitle>
                  <CardLink
                    href="#pattern-media"
                    onClick={(e) => e.preventDefault()}
                  >
                    hunters-in-the-snow.webp
                  </CardLink>
                </CardTitle>
                <CardDescription>
                  {hunters.width} × {hunters.height} · {hunters.fileSizeLabel}
                </CardDescription>
                <CardAction>
                  <Button
                    aria-label="Asset options"
                    size="icon-sm"
                    variant="ghost"
                  >
                    <EllipsisHorizontalIcon />
                  </Button>
                </CardAction>
              </CardHeader>
            </Card>
          </CardGrid>
        </div>
      </SurfaceProvider>
      <PlaygroundRow label="recipe">
        <PlaygroundOptions
          label="Media recipe code"
          onValueChange={setRecipe}
          options={MEDIA_RECIPE_OPTIONS}
          value={recipe}
        />
      </PlaygroundRow>
    </PlaygroundFigure>
  )
}

const COMMERCE_RECIPE_OPTIONS = [
  { value: "article", label: "Article preview" },
  { value: "product", label: "Product card" },
  { value: "pricing", label: "Pricing tier" },
] as const

const COMMERCE_RECIPE_CODE: Record<
  (typeof COMMERCE_RECIPE_OPTIONS)[number]["value"],
  string
> = {
  article: `<Card className="overflow-hidden" interactive size="sm">
  <CardMedia aspect="video" bordered={false}>
    <Image
      alt="The Harvesters by Pieter Bruegel the Elder"
      className="size-full"
      lowSrc="/paintings/the-harvesters-lqip.webp"
      src="/paintings/the-harvesters.webp"
    />
  </CardMedia>
  <CardHeader>
    <CardTitle>
      <CardLink href="/essays/surface-ladders">
        Light and depth in Bruegel’s The Harvesters
      </CardLink>
    </CardTitle>
    <CardAction><Badge color="blue">Essay</Badge></CardAction>
  </CardHeader>
  <CardContent className="pt-0 text-muted-foreground">
    How layered ochre glazes separate foreground harvest labor from the distant valley.
  </CardContent>
  <CardFooter bordered>
    <span className="inline-flex items-center gap-2">
      <Avatar name="Ginevra de' Benci" size="xs" src="/paintings/avatars/ginevra-de-benci.webp" />
      Ginevra de' Benci
    </span>
    <span>6 min read</span>
  </CardFooter>
</Card>`,
  product: `<Card className="overflow-hidden" size="sm">
  <CardMedia aspect="square" bordered={false}>
    <Image
      alt="The Ambassadors by Hans Holbein the Younger"
      className="size-full"
      lowSrc="/paintings/the-ambassadors-lqip.webp"
      src="/paintings/the-ambassadors.webp"
    />
    <CardControls position="top-end" reveal="hover">
      <Button aria-label="Save item" size="icon-sm">
        <BookmarkIcon />
      </Button>
    </CardControls>
  </CardMedia>
  <CardHeader>
    <CardTitle>Holbein Monograph 04</CardTitle>
    <CardDescription>Linen hardcover · 212 pages</CardDescription>
    <CardAction className="font-mono text-sm font-medium tabular-nums text-foreground">
      $48
    </CardAction>
  </CardHeader>
  <CardFooter>
    <Button className="w-full" size="sm" variant="primary">
      <ShoppingBagIcon data-icon="inline-start" />
      Add to bag
    </Button>
  </CardFooter>
</Card>`,
  pricing: `<Card size="sm">
  <CardHeader>
    <CardTitle>Studio</CardTitle>
    <CardDescription>For product teams shipping daily.</CardDescription>
    <CardAction><Badge color="sage">Popular</Badge></CardAction>
  </CardHeader>
  <CardContent className="flex flex-col gap-3 pt-1">
    <p className="flex items-baseline gap-1">
      <span className="text-3xl font-medium tabular-nums tracking-[-0.03em] text-foreground">$29</span>
      <span className="text-xs text-muted-foreground">/ seat / mo</span>
    </p>
    <CardDivider />
    <ul className="flex flex-col gap-1.5 text-xs text-muted-foreground">
      <li className="flex items-center gap-2"><CheckIcon className="size-3.5 text-foreground" /> Unlimited workspaces</li>
      <li className="flex items-center gap-2"><CheckIcon className="size-3.5 text-foreground" /> Custom token themes</li>
      <li className="flex items-center gap-2"><CheckIcon className="size-3.5 text-foreground" /> Priority support</li>
    </ul>
  </CardContent>
  <CardFooter>
    <Button className="w-full" size="sm" variant="primary">Upgrade</Button>
  </CardFooter>
</Card>`,
}

export function CardEditorialCommercePatternsDemo() {
  const [recipe, setRecipe] =
    React.useState<(typeof COMMERCE_RECIPE_OPTIONS)[number]["value"]>("article")
  const [saved, setSaved] = React.useState(false)
  const harvesters = PAINTINGS_BY_ID["the-harvesters"]
  const ambassadors = PAINTINGS_BY_ID["the-ambassadors"]

  return (
    <PlaygroundFigure code={COMMERCE_RECIPE_CODE[recipe]}>
      <SurfaceProvider value={1}>
        <div className="bg-surface-1 p-5 sm:p-6">
          <CardGrid columns={3}>
            {/* 4. Article preview card */}
            <Card className="overflow-hidden" interactive size="sm">
              <CardMedia aspect="video" bordered={false}>
                <Image
                  alt={harvesters.alt}
                  className="size-full"
                  lowSrc={harvesters.lowSrc}
                  src={harvesters.src}
                />
              </CardMedia>
              <CardHeader>
                <CardTitle>
                  <CardLink
                    href="#pattern-commerce"
                    onClick={(e) => e.preventDefault()}
                  >
                    Light and depth in Bruegel’s The Harvesters
                  </CardLink>
                </CardTitle>
                <CardAction>
                  <Badge color="blue">Essay</Badge>
                </CardAction>
              </CardHeader>
              <CardContent className="pt-0 text-muted-foreground">
                How layered ochre glazes separate foreground harvest labor from
                the distant valley.
              </CardContent>
              <CardFooter bordered>
                <span className="inline-flex items-center gap-2">
                  <Avatar
                    name="Ginevra de' Benci"
                    size="xs"
                    src="/paintings/avatars/ginevra-de-benci.webp"
                  />
                  Ginevra de&apos; Benci
                </span>
                <span>6 min</span>
              </CardFooter>
            </Card>

            {/* 5. Product / commerce card */}
            <Card className="overflow-hidden" size="sm">
              <CardMedia aspect="video" bordered={false}>
                <Image
                  alt={ambassadors.alt}
                  className="size-full"
                  imgClassName="object-top"
                  lowSrc={ambassadors.lowSrc}
                  src={ambassadors.src}
                />
                <CardControls position="top-end" reveal="hover">
                  <Button
                    aria-label={saved ? "Saved" : "Save item"}
                    aria-pressed={saved}
                    onClick={() => setSaved((v) => !v)}
                    size="icon-sm"
                  >
                    <BookmarkIcon
                      className={saved ? "text-foreground" : undefined}
                    />
                  </Button>
                </CardControls>
              </CardMedia>
              <CardHeader>
                <CardTitle>Holbein Monograph 04</CardTitle>
                <CardDescription>Linen hardcover · 212 pages</CardDescription>
                <CardAction className="font-mono text-sm font-medium tabular-nums text-foreground">
                  $48
                </CardAction>
              </CardHeader>
              <CardFooter>
                <Button className="w-full" size="sm" variant="primary">
                  <ShoppingBagIcon data-icon="inline-start" />
                  Add to bag
                </Button>
              </CardFooter>
            </Card>

            {/* 6. Pricing tier card */}
            <Card size="sm">
              <CardHeader>
                <CardTitle>Studio</CardTitle>
                <CardDescription>For teams shipping daily.</CardDescription>
                <CardAction>
                  <Badge color="sage">Popular</Badge>
                </CardAction>
              </CardHeader>
              <CardContent className="flex flex-col gap-3 pt-1">
                <p className="flex items-baseline gap-1">
                  <span className="text-3xl font-medium tabular-nums tracking-[-0.03em] text-foreground">
                    $29
                  </span>
                  <span className="text-xs text-muted-foreground">
                    / seat / mo
                  </span>
                </p>
                <CardDivider />
                <ul className="flex flex-col gap-1.5 text-xs text-muted-foreground">
                  <li className="flex items-center gap-2">
                    <CheckIcon className="size-3.5 shrink-0 text-foreground" />
                    Unlimited workspaces
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckIcon className="size-3.5 shrink-0 text-foreground" />
                    Custom token themes
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckIcon className="size-3.5 shrink-0 text-foreground" />
                    Priority support
                  </li>
                </ul>
              </CardContent>
              <CardFooter>
                <Button className="w-full" size="sm" variant="primary">
                  Upgrade
                </Button>
              </CardFooter>
            </Card>
          </CardGrid>
        </div>
      </SurfaceProvider>
      <PlaygroundRow label="recipe">
        <PlaygroundOptions
          label="Editorial & commerce recipe code"
          onValueChange={setRecipe}
          options={COMMERCE_RECIPE_OPTIONS}
          value={recipe}
        />
      </PlaygroundRow>
    </PlaygroundFigure>
  )
}

const PEOPLE_RECIPE_OPTIONS = [
  { value: "profile", label: "Profile card" },
  { value: "selectable", label: "Selectable option" },
  { value: "activity", label: "Activity request" },
] as const

const PEOPLE_RECIPE_CODE: Record<
  (typeof PEOPLE_RECIPE_OPTIONS)[number]["value"],
  string
> = {
  profile: `<Card size="sm">
  <CardHeader>
    <div className="flex items-center gap-3">
      <Avatar name="Grace Hopper" size="lg" status="online" />
      <div className="min-w-0">
        <CardTitle>Grace Hopper</CardTitle>
        <CardDescription>Principal Systems</CardDescription>
      </div>
    </div>
  </CardHeader>
  <CardContent className="flex flex-col gap-3 pt-1 text-muted-foreground">
    <p>Compiler tooling and readable abstractions for design systems.</p>
    <div className="grid grid-cols-2 gap-2 rounded-lg bg-muted/60 p-2.5 text-xs">
      <div><span className="block font-medium tabular-nums text-foreground">42</span>Packages</div>
      <div><span className="block font-medium tabular-nums text-foreground">1.8k</span>Commits</div>
    </div>
  </CardContent>
  <CardFooter bordered>
    <Button size="sm" variant="outlined">Message</Button>
    <Button size="sm" variant="primary">Follow</Button>
  </CardFooter>
</Card>`,
  selectable: `<Card
  aria-pressed={selected}
  interactive
  onClick={() => setSelected((v) => !v)}
  role="button"
  selected={selected}
  size="sm"
  tabIndex={0}
>
  <CardHeader>
    <div className="flex items-center gap-2.5">
      <span className="inline-flex size-7 items-center justify-center rounded-md bg-muted text-foreground">
        <Squares2X2Icon className="size-4" />
      </span>
      <div>
        <CardTitle>Starter kit</CardTitle>
        <CardDescription>Full app shell & tokens</CardDescription>
      </div>
    </div>
    <CardAction>
      <span className="inline-flex size-5 items-center justify-center rounded-full border border-border group-data-[selected]/card:border-foreground group-data-[selected]/card:bg-foreground group-data-[selected]/card:text-background">
        <CheckIcon className="size-3 opacity-0 group-data-[selected]/card:opacity-100" />
      </span>
    </CardAction>
  </CardHeader>
</Card>`,
  activity: `<Card size="sm">
  <CardHeader>
    <div className="flex items-center gap-2.5">
      <Avatar name="Alan Turing" size="sm" />
      <div className="min-w-0">
        <CardTitle>Access request</CardTitle>
        <CardDescription>Alan Turing · 4m ago</CardDescription>
      </div>
    </div>
  </CardHeader>
  <CardContent className="pt-0 text-muted-foreground">
    Requested editor permissions on <strong>mercury-registry</strong>.
  </CardContent>
  <CardFooter bordered>
    <Button size="sm" variant="ghost">Dismiss</Button>
    <Button size="sm" variant="primary">Approve</Button>
  </CardFooter>
</Card>`,
}

export function CardPeopleSelectionPatternsDemo() {
  const [recipe, setRecipe] =
    React.useState<(typeof PEOPLE_RECIPE_OPTIONS)[number]["value"]>("profile")
  const [selectedPlan, setSelectedPlan] = React.useState<"starter" | "minimal">(
    "starter",
  )

  return (
    <PlaygroundFigure code={PEOPLE_RECIPE_CODE[recipe]}>
      <SurfaceProvider value={1}>
        <div className="bg-surface-1 p-5 sm:p-6">
          <CardGrid columns={3}>
            {/* 7. Profile / person card */}
            <Card size="sm">
              <CardHeader>
                <div className="flex items-center gap-3">
                  <Avatar name="Grace Hopper" size="lg" status="online" />
                  <div className="min-w-0">
                    <CardTitle>Grace Hopper</CardTitle>
                    <CardDescription>Principal Systems</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="flex flex-col gap-3 pt-1 text-muted-foreground">
                <p>
                  Compiler tooling and readable abstractions for design systems.
                </p>
                <div className="grid grid-cols-2 gap-2 rounded-lg bg-muted/60 p-2.5 text-xs">
                  <div>
                    <span className="block font-medium tabular-nums text-foreground">
                      42
                    </span>
                    Packages
                  </div>
                  <div>
                    <span className="block font-medium tabular-nums text-foreground">
                      1.8k
                    </span>
                    Commits
                  </div>
                </div>
              </CardContent>
              <CardFooter bordered>
                <Button size="sm" variant="outlined">
                  Message
                </Button>
                <Button size="sm" variant="primary">
                  Follow
                </Button>
              </CardFooter>
            </Card>

            {/* 8. Selectable option / template cards */}
            <div className="flex flex-col gap-2.5">
              {(
                [
                  {
                    id: "starter",
                    title: "Starter kit",
                    desc: "Full app shell & tokens",
                    icon: Squares2X2Icon,
                  },
                  {
                    id: "minimal",
                    title: "Base tokens",
                    desc: "Theme & elevation only",
                    icon: SparklesIcon,
                  },
                ] as const
              ).map((opt) => {
                const Icon = opt.icon
                const isSelected = selectedPlan === opt.id
                return (
                  <Card
                    aria-pressed={isSelected}
                    className="flex-1"
                    interactive
                    key={opt.id}
                    onClick={() => setSelectedPlan(opt.id)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault()
                        setSelectedPlan(opt.id)
                      }
                    }}
                    role="button"
                    selected={isSelected}
                    size="sm"
                    tabIndex={0}
                  >
                    <CardHeader>
                      <div className="flex items-center gap-2.5">
                        <span className="inline-flex size-7 shrink-0 items-center justify-center rounded-md bg-muted text-foreground">
                          <Icon className="size-4" />
                        </span>
                        <div className="min-w-0">
                          <CardTitle>{opt.title}</CardTitle>
                          <CardDescription>{opt.desc}</CardDescription>
                        </div>
                      </div>
                      <CardAction>
                        <span className="inline-flex size-5 items-center justify-center rounded-full border border-border transition-colors group-data-[selected]/card:border-foreground group-data-[selected]/card:bg-foreground group-data-[selected]/card:text-background">
                          <CheckIcon className="size-3 opacity-0 transition-opacity group-data-[selected]/card:opacity-100" />
                        </span>
                      </CardAction>
                    </CardHeader>
                  </Card>
                )
              })}
            </div>

            {/* 9. Activity / request card */}
            <Card size="sm">
              <CardHeader>
                <div className="flex items-center gap-2.5">
                  <Avatar name="Alan Turing" size="sm" />
                  <div className="min-w-0">
                    <CardTitle>Access request</CardTitle>
                    <CardDescription>Alan Turing · 4m ago</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="pt-0 text-muted-foreground">
                Requested editor permissions on{" "}
                <strong className="font-medium text-foreground">
                  mercury-registry
                </strong>
                .
              </CardContent>
              <CardFooter bordered>
                <Button size="sm" variant="ghost">
                  Dismiss
                </Button>
                <Button size="sm" variant="primary">
                  Approve
                </Button>
              </CardFooter>
            </Card>
          </CardGrid>
        </div>
      </SurfaceProvider>
      <PlaygroundRow label="recipe">
        <PlaygroundOptions
          label="People & selection recipe code"
          onValueChange={setRecipe}
          options={PEOPLE_RECIPE_OPTIONS}
          value={recipe}
        />
      </PlaygroundRow>
    </PlaygroundFigure>
  )
}

const WORKSPACE_RECIPE_OPTIONS = [
  { value: "row", label: "Horizontal row" },
  { value: "integration", label: "Integration toggle" },
  { value: "create", label: "Add-new slot" },
] as const

const WORKSPACE_RECIPE_CODE: Record<
  (typeof WORKSPACE_RECIPE_OPTIONS)[number]["value"],
  string
> = {
  row: `<Card className="flex-row items-center gap-3 p-3" interactive size="sm">
  <Image
    alt="The School of Athens by Raphael"
    aspect="square"
    className="size-12 shrink-0 rounded-lg"
    lowSrc="/paintings/school-of-athens-lqip.webp"
    src="/paintings/school-of-athens-thumb.webp"
  />
  <div className="min-w-0 flex-1">
    <CardTitle className="truncate">
      <CardLink href="#track">Gallery audio guide: Raphael</CardLink>
    </CardTitle>
    <CardDescription className="truncate">03:42 · Stanza della Segnatura</CardDescription>
  </div>
  <Button aria-label="Play audio guide" className="relative z-20 shrink-0" size="icon-sm">
    <PlayIcon />
  </Button>
</Card>`,
  integration: `<Card size="sm">
  <CardHeader>
    <div className="flex items-center gap-2.5">
      <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-lg bg-muted text-foreground">
        <CloudArrowUpIcon className="size-4" />
      </span>
      <div className="min-w-0">
        <CardTitle>Blob storage</CardTitle>
        <CardDescription>Auto-sync uploaded images</CardDescription>
      </div>
    </div>
    <CardAction>
      <Badge color={enabled ? "sage" : undefined}>
        {enabled ? "Connected" : "Paused"}
      </Badge>
    </CardAction>
  </CardHeader>
  <CardFooter bordered>
    <Switch
      checked={enabled}
      className="w-full"
      label="Auto-sync"
      onToggle={() => setEnabled((v) => !v)}
    />
  </CardFooter>
</Card>`,
  create: `<Card
  className="items-center justify-center border-dashed py-6 text-center"
  interactive
  role="button"
  size="sm"
  tabIndex={0}
  variant="outlined"
>
  <span className="mb-2 inline-flex size-8 items-center justify-center rounded-full bg-muted text-muted-foreground">
    <PlusIcon className="size-4" />
  </span>
  <CardTitle>New collection</CardTitle>
  <CardDescription>Group images, links, or notes</CardDescription>
</Card>`,
}

export function CardWorkspacePatternsDemo() {
  const [recipe, setRecipe] =
    React.useState<(typeof WORKSPACE_RECIPE_OPTIONS)[number]["value"]>("row")
  const [syncEnabled, setSyncEnabled] = React.useState(true)
  const athens = PAINTINGS_BY_ID["school-of-athens"]

  return (
    <PlaygroundFigure code={WORKSPACE_RECIPE_CODE[recipe]}>
      <SurfaceProvider value={1}>
        <div className="bg-surface-1 p-5 sm:p-6">
          <CardGrid columns={3}>
            {/* 10. Horizontal compact media row card */}
            <Card
              className="flex-row items-center gap-3 p-3.5"
              interactive
              size="sm"
            >
              <Image
                alt={athens.alt}
                aspect="square"
                className="size-12 shrink-0 rounded-lg"
                lowSrc={athens.lowSrc}
                src={athens.thumb}
              />
              <div className="min-w-0 flex-1">
                <CardTitle className="truncate">
                  <CardLink
                    href="#pattern-workspace"
                    onClick={(e) => e.preventDefault()}
                  >
                    Gallery audio guide: Raphael
                  </CardLink>
                </CardTitle>
                <CardDescription className="truncate">
                  03:42 · Stanza della Segnatura
                </CardDescription>
              </div>
              <Button
                aria-label="Play recording"
                className="relative z-20 shrink-0"
                size="icon-sm"
              >
                <PlayIcon />
              </Button>
            </Card>

            {/* 11. Integration / settings toggle card */}
            <Card size="sm">
              <CardHeader>
                <div className="flex items-center gap-2.5">
                  <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-lg bg-muted text-foreground">
                    <CloudArrowUpIcon className="size-4" />
                  </span>
                  <div className="min-w-0">
                    <CardTitle>Blob storage</CardTitle>
                    <CardDescription>Auto-sync uploads</CardDescription>
                  </div>
                </div>
                <CardAction>
                  <Badge color={syncEnabled ? "sage" : undefined}>
                    {syncEnabled ? "Connected" : "Paused"}
                  </Badge>
                </CardAction>
              </CardHeader>
              <CardFooter bordered>
                <Switch
                  checked={syncEnabled}
                  className="w-full"
                  label="Auto-sync"
                  onToggle={() => setSyncEnabled((v) => !v)}
                />
              </CardFooter>
            </Card>

            {/* 12. Add-new / dashed placeholder card */}
            <Card
              className="items-center justify-center border-dashed py-6 text-center"
              interactive
              role="button"
              size="sm"
              tabIndex={0}
              variant="outlined"
            >
              <span className="mb-2 inline-flex size-8 items-center justify-center rounded-full bg-muted text-muted-foreground">
                <PlusIcon className="size-4" />
              </span>
              <CardTitle>New collection</CardTitle>
              <CardDescription>Group images, links, or notes</CardDescription>
            </Card>
          </CardGrid>
        </div>
      </SurfaceProvider>
      <PlaygroundRow label="recipe">
        <PlaygroundOptions
          label="Workspace recipe code"
          onValueChange={setRecipe}
          options={WORKSPACE_RECIPE_OPTIONS}
          value={recipe}
        />
      </PlaygroundRow>
    </PlaygroundFigure>
  )
}
