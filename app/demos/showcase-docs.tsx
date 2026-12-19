"use client"

import * as React from "react"
import Link from "next/link"
import {
  ArchiveBoxIcon,
  ArrowTrendingUpIcon,
  ArrowUpRightIcon,
  BoldIcon,
  BoltIcon,
  BookOpenIcon,
  CheckCircleIcon,
  CheckIcon,
  ClipboardIcon,
  ClockIcon,
  ExclamationTriangleIcon,
  FolderIcon,
  HeartIcon,
  ItalicIcon,
  MagnifyingGlassIcon,
  StarIcon,
  UnderlineIcon,
} from "@heroicons/react/16/solid"
import {
  ExclamationCircleIcon,
  InboxIcon,
} from "@heroicons/react/24/outline"

import {
  Accordion,
  AccordionHeader,
  AccordionItem,
  AccordionPanel,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Avatar, AvatarStack } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { CardMetric } from "@/components/ui/card"
import {
  CheckboxGroup,
  CheckboxItem,
} from "@/components/ui/checkbox-group"
import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxInputGroup,
  ComboboxItem,
  ComboboxList,
  ComboboxTrigger,
} from "@/components/ui/combobox"
import {
  BarChart,
  LineChart,
  type BarDatum,
  type LineDatum,
} from "@/components/ui/data-display"
import { DatePicker } from "@/components/ui/date-picker"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer"
import { Empty } from "@/components/ui/empty"
import { ErrorState } from "@/components/ui/error"
import {
  feedbackPop,
  FeedbackPopHost,
  FeedbackPopProvider,
} from "@/components/ui/feedback-pop"
import { FileUpload } from "@/components/ui/file-upload"
import { Highlight } from "@/components/ui/highlight"
import { Input } from "@/components/ui/input"
import {
  Lightbox,
  LightboxGallery,
  type LightboxGalleryItem,
  LightboxTrigger,
} from "@/components/ui/lightbox"
import { List, ListItem } from "@/components/ui/list"
import {
  Menu,
  MenuContent,
  MenuItem,
  MenuSeparator,
  MenuTrigger,
} from "@/components/ui/menu"
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "@/components/ui/pagination"
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverFooter,
  PopoverHeader,
  PopoverSourceChip,
  PopoverTitle,
} from "@/components/ui/popover"
import {
  Progress,
  ProgressIndicator,
  ProgressLabel,
  ProgressTrack,
  ProgressValue,
} from "@/components/ui/progress"
import { RadioGroup, RadioItem } from "@/components/ui/radio-group"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { Skeleton } from "@/components/ui/skeleton"
import { Slider } from "@/components/ui/slider"
import { Switch } from "@/components/ui/switch"
import { Tabs, TabsItem, TabsPanel } from "@/components/ui/tabs"
import { Textarea } from "@/components/ui/textarea"
import {
  Toaster,
  ToastProvider,
  toast,
} from "@/components/ui/toast"
import {
  ToggleButton,
  ToggleButtonGroup,
} from "@/components/ui/toggle-button"
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import { chartPalette } from "@/lib/chart-palette"
import { DOCS_AVATAR_PEOPLE, DOCS_PAINTINGS } from "@/lib/docs-paintings"
import { Elevated } from "@/lib/elevated"
import { cn } from "@/lib/utils"

function ShowcaseCard({
  title,
  href,
  className,
  contentClassName,
  children,
}: {
  title: string
  href: string
  className?: string
  contentClassName?: string
  children: React.ReactNode
}) {
  return (
    <Elevated
      className={cn(
        "relative flex min-h-0 flex-col overflow-hidden",
        className,
      )}
      offset={2}
      shadowLevel={2}
    >
      <div className="flex items-center justify-between gap-2 border-b border-border/60 px-4 py-2.5">
        <p className="text-sm font-medium text-foreground">{title}</p>
        <Link
          aria-label={`Open ${title} docs`}
          className="rounded-sm p-1 text-muted-foreground outline-none transition-colors hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
          href={href}
        >
          <ArrowUpRightIcon className="size-3.5" />
        </Link>
      </div>
      <div
        className={cn(
          "flex flex-1 items-center justify-center p-5",
          contentClassName,
        )}
      >
        {children}
      </div>
    </Elevated>
  )
}

function ButtonsCard() {
  return (
    <ShowcaseCard
      className="md:col-span-2"
      href="/component/button"
      title="Button"
    >
      <div className="flex flex-wrap items-center justify-center gap-2">
        <Button>Default</Button>
        <Button variant="primary">Primary</Button>
        <Button variant="outlined">Outlined</Button>
        <Button variant="ghost">Ghost</Button>
        <Button variant="destructive">Delete</Button>
      </div>
    </ShowcaseCard>
  )
}

const BADGE_LABELS: Record<(typeof chartPalette)[number], string> = {
  blue: "Live",
  sand: "Queued",
  terracotta: "At risk",
  plum: "Review",
  sage: "Healthy",
  amber: "Warning",
}

function BadgeCard() {
  return (
    <ShowcaseCard href="/component/badge" title="Badge">
      <div className="flex max-w-56 flex-wrap items-center justify-center gap-1.5">
        <Badge>Draft</Badge>
        {chartPalette.map((color) => (
          <Badge color={color} key={color}>
            {BADGE_LABELS[color]}
          </Badge>
        ))}
      </div>
    </ShowcaseCard>
  )
}

const SHOWCASE_TABS = [
  {
    label: "Teamspaces",
    icon: FolderIcon,
    summary: "Shared spaces with permissions, templates, and weekly activity.",
  },
  {
    label: "Recents",
    icon: ClockIcon,
    summary: "Documents and threads you opened over the last fourteen days.",
  },
  {
    label: "Favorites",
    icon: StarIcon,
    summary: "Pinned views that stay one click away across projects.",
  },
] as const

function TabsCard() {
  const [selected, setSelected] = React.useState(0)

  return (
    <ShowcaseCard
      className="md:col-span-2"
      href="/component/tabs"
      title="Tabs"
    >
      <div className="flex w-full max-w-md flex-col items-center gap-3.5">
        <Tabs
          idPrefix="showcase-tabs"
          onSelect={setSelected}
          selectedIndex={selected}
        >
          {SHOWCASE_TABS.map((tab, index) => (
            <TabsItem
              icon={tab.icon}
              index={index}
              key={tab.label}
              label={tab.label}
            />
          ))}
        </Tabs>
        {SHOWCASE_TABS.map((tab, index) => (
          <TabsPanel
            className="text-center text-sm text-pretty text-muted-foreground"
            idPrefix="showcase-tabs"
            index={index}
            key={tab.label}
            selectedIndex={selected}
          >
            {tab.summary}
          </TabsPanel>
        ))}
      </div>
    </ShowcaseCard>
  )
}

function ToggleCard() {
  const [range, setRange] = React.useState<string[]>(["week"])
  const [marks, setMarks] = React.useState<string[]>(["bold"])

  return (
    <ShowcaseCard href="/component/toggle-button" title="Toggle button">
      <div className="flex flex-col items-center gap-3">
        <ToggleButtonGroup
          aria-label="Range"
          onValueChange={setRange}
          value={range}
        >
          <ToggleButton value="day">Day</ToggleButton>
          <ToggleButton value="week">Week</ToggleButton>
          <ToggleButton value="month">Month</ToggleButton>
        </ToggleButtonGroup>
        <ToggleButtonGroup
          aria-label="Text style"
          multiple
          onValueChange={setMarks}
          value={marks}
        >
          <ToggleButton aria-label="Bold" size="icon" value="bold">
            <BoldIcon />
          </ToggleButton>
          <ToggleButton aria-label="Italic" size="icon" value="italic">
            <ItalicIcon />
          </ToggleButton>
          <ToggleButton aria-label="Underline" size="icon" value="underline">
            <UnderlineIcon />
          </ToggleButton>
        </ToggleButtonGroup>
      </div>
    </ShowcaseCard>
  )
}

function SwitchCard() {
  const [notifications, setNotifications] = React.useState(true)
  const [marketing, setMarketing] = React.useState(false)

  return (
    <ShowcaseCard href="/component/switch" title="Switch">
      <div className="flex w-full max-w-56 flex-col gap-1">
        <Switch
          checked={notifications}
          label="Notifications"
          onToggle={() => setNotifications((value) => !value)}
        />
        <Switch
          checked={marketing}
          label="Marketing emails"
          onToggle={() => setMarketing((value) => !value)}
        />
      </div>
    </ShowcaseCard>
  )
}

function SliderCard() {
  const [volume, setVolume] = React.useState(42)
  const [quality, setQuality] = React.useState(2)

  return (
    <ShowcaseCard
      className="md:col-span-2"
      href="/component/slider"
      title="Slider"
    >
      <div className="flex w-full max-w-md flex-col gap-5">
        <Slider
          label="Roundness"
          max={4}
          min={0}
          onChange={(value) => setQuality(value as number)}
          value={quality}
        />
        <Slider
          formatValue={(value) => `${value}%`}
          label="Opacity"
          onChange={(value) => setVolume(value as number)}
          size="compact"
          value={volume}
        />
      </div>
    </ShowcaseCard>
  )
}

function CheckboxGroupCard() {
  const items = ["Apples", "Bananas", "Cherries", "Dates"]
  const [checked, setChecked] = React.useState<Set<number>>(new Set([0, 1]))

  return (
    <ShowcaseCard href="/component/checkbox-group" title="Checkbox group">
      <CheckboxGroup checkedIndices={checked}>
        {items.map((label, index) => (
          <CheckboxItem
            checked={checked.has(index)}
            index={index}
            key={label}
            label={label}
            onToggle={() => {
              setChecked((previous) => {
                const next = new Set(previous)
                if (next.has(index)) next.delete(index)
                else next.add(index)
                return next
              })
            }}
          />
        ))}
      </CheckboxGroup>
    </ShowcaseCard>
  )
}

function RadioCard() {
  const options = ["Option A", "Option B", "Option C"]
  const [selected, setSelected] = React.useState(1)

  return (
    <ShowcaseCard href="/component/radio-group" title="Radio group">
      <RadioGroup selectedIndex={selected}>
        {options.map((label, index) => (
          <RadioItem
            index={index}
            key={label}
            label={label}
            onSelect={() => setSelected(index)}
            selected={selected === index}
          />
        ))}
      </RadioGroup>
    </ShowcaseCard>
  )
}

function SelectCard() {
  return (
    <ShowcaseCard href="/component/select" title="Select">
      <Select defaultValue="apple">
        <SelectTrigger aria-label="Fruit" className="w-44">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="apple">Apple</SelectItem>
          <SelectItem value="banana">Banana</SelectItem>
          <SelectItem value="orange">Orange</SelectItem>
          <SelectItem value="grape">Grape</SelectItem>
        </SelectContent>
      </Select>
    </ShowcaseCard>
  )
}

function InputCard() {
  return (
    <ShowcaseCard href="/component/input" title="Input">
      <Input
        aria-label="Search"
        className="w-full max-w-56"
        placeholder="Search"
        start={<MagnifyingGlassIcon />}
        type="search"
      />
    </ShowcaseCard>
  )
}

const COMBOBOX_FRUITS = [
  { label: "Apple", value: "apple" },
  { label: "Banana", value: "banana" },
  { label: "Orange", value: "orange" },
  { label: "Grape", value: "grape" },
  { label: "Mango", value: "mango" },
]

function ComboboxCard() {
  return (
    <ShowcaseCard href="/component/combobox" title="Combobox">
      <Combobox defaultValue={COMBOBOX_FRUITS[0]} items={COMBOBOX_FRUITS}>
        <ComboboxInputGroup className="w-full max-w-56">
          <ComboboxInput
            aria-label="Search fruit"
            placeholder="Search fruit…"
          />
          <ComboboxTrigger aria-label="Open options" />
        </ComboboxInputGroup>
        <ComboboxContent>
          <ComboboxEmpty>No matches.</ComboboxEmpty>
          <ComboboxList>
            {(item: (typeof COMBOBOX_FRUITS)[number]) => (
              <ComboboxItem key={item.value} value={item}>
                {item.label}
              </ComboboxItem>
            )}
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
    </ShowcaseCard>
  )
}

function DatePickerCard() {
  // Deterministic seed so SSR and client hydration always match.
  const [date, setDate] = React.useState<Date | null>(
    () => new Date(2026, 11, 18),
  )

  return (
    <ShowcaseCard href="/component/date-picker" title="Date picker">
      <DatePicker onValueChange={setDate} value={date} />
    </ShowcaseCard>
  )
}

function TextareaCard() {
  return (
    <ShowcaseCard href="/component/textarea" title="Textarea">
      <div className="w-full max-w-xs">
        <Textarea
          aria-label="Release note"
          count="characters"
          defaultValue="Grows one line at a time as your note wraps."
          maxLength={140}
          maxRows={5}
          placeholder="Write a note…"
          rows={2}
        />
      </div>
    </ShowcaseCard>
  )
}

function ListCard() {
  const roles = [
    { title: "Compute Partnerships", team: "Engineering" },
    { title: "Customer Support", team: "Engineering" },
    { title: "Staff Design Engineer", team: "Engineering" },
    { title: "Commercial Counsel", team: "Legal" },
  ]

  return (
    <ShowcaseCard
      className="md:col-span-2"
      href="/component/list"
      title="List"
    >
      <div className="w-full max-w-sm">
        <List label="Open roles">
          {roles.map((role) => (
            <ListItem
              href="#"
              key={role.title}
              meta={role.team}
              onClick={(event) => event.preventDefault()}
            >
              {role.title}
            </ListItem>
          ))}
        </List>
      </div>
    </ShowcaseCard>
  )
}

function MenuCard() {
  return (
    <ShowcaseCard href="/component/menu" title="Menu">
      <Menu>
        <MenuTrigger
          render={<Button variant="outlined">Open menu</Button>}
        />
        <MenuContent align="start" className="w-44">
          <MenuItem>Duplicate</MenuItem>
          <MenuItem>Rename</MenuItem>
          <MenuSeparator />
          <MenuItem>
            <ArchiveBoxIcon data-icon="inline-start" />
            Archive
          </MenuItem>
        </MenuContent>
      </Menu>
    </ShowcaseCard>
  )
}

function PopoverCard() {
  const [copied, setCopied] = React.useState(false)

  return (
    <ShowcaseCard href="/component/popover" title="Popover">
      <p className="max-w-56 text-center text-sm leading-relaxed text-foreground">
        Popups lift two steps off their substrate{" "}
        <Popover>
          <PopoverSourceChip index={1}>mercury.ui</PopoverSourceChip>
          <PopoverContent align="center" showArrow side="top" size="sm" variant="preview">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-foreground/75">
                <BookOpenIcon className="size-3.5" />
                mercury.ui/surfaces
              </span>
              <Badge color="blue">Source</Badge>
            </div>
            <PopoverHeader className="mt-1.5">
              <PopoverTitle>Overlay lift &amp; shadow</PopoverTitle>
              <PopoverDescription>
                Anchored popovers lift +2 steps with fixed shadow-surface-3 so
                nested cards stay legible.
              </PopoverDescription>
            </PopoverHeader>
            <PopoverFooter>
              <Button
                className="text-foreground/80"
                onClick={() => {
                  setCopied(true)
                  window.setTimeout(() => setCopied(false), 1500)
                }}
                size="xs"
                variant="ghost"
              >
                {copied ? (
                  <>
                    <CheckIcon />
                    Copied
                  </>
                ) : (
                  <>
                    <ClipboardIcon />
                    Copy quote
                  </>
                )}
              </Button>
            </PopoverFooter>
          </PopoverContent>
        </Popover>.
      </p>
    </ShowcaseCard>
  )
}

function TooltipCard() {
  return (
    <ShowcaseCard href="/component/tooltip" title="Tooltip">
      <TooltipProvider>
        <div className="flex items-center gap-1">
          <Tooltip>
            <TooltipTrigger
              render={<Button aria-label="Archive" size="icon" variant="ghost" />}
            >
              <ArchiveBoxIcon />
            </TooltipTrigger>
            <TooltipContent>Archive</TooltipContent>
          </Tooltip>
          <Tooltip>
            <TooltipTrigger
              render={
                <Button aria-label="Bold" size="icon" variant="ghost" />
              }
            >
              <BoldIcon />
            </TooltipTrigger>
            <TooltipContent>Bold</TooltipContent>
          </Tooltip>
          <Tooltip>
            <TooltipTrigger
              render={
                <Button aria-label="Italic" size="icon" variant="ghost" />
              }
            >
              <ItalicIcon />
            </TooltipTrigger>
            <TooltipContent>Italic</TooltipContent>
          </Tooltip>
        </div>
      </TooltipProvider>
    </ShowcaseCard>
  )
}

function DialogCard() {
  return (
    <ShowcaseCard href="/component/dialog" title="Dialog">
      <Dialog>
        <DialogTrigger render={<Button variant="outlined" />}>
          Open dialog
        </DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Invite teammate</DialogTitle>
            <DialogDescription>
              Send a link. They join with the role you pick.
            </DialogDescription>
          </DialogHeader>
          <Input
            aria-label="Teammate email"
            placeholder="ada@mercury.design"
            type="email"
          />
          <DialogFooter>
            <DialogClose render={<Button variant="outlined" />}>
              Cancel
            </DialogClose>
            <DialogClose render={<Button variant="primary" />}>
              Send invite
            </DialogClose>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </ShowcaseCard>
  )
}

function SheetCard() {
  const [size, setSize] = React.useState(384)

  return (
    <ShowcaseCard href="/component/sheet" title="Sheet">
      <Sheet>
        <SheetTrigger render={<Button variant="outlined" />}>
          Open sheet
        </SheetTrigger>
        <SheetContent
          defaultSize={384}
          maxSize={600}
          minSize={280}
          onSizeChange={setSize}
          resizable
          showDragHandle
          side="right"
        >
          <SheetHeader className="pl-6">
            <SheetTitle>Inspector</SheetTitle>
            <SheetDescription>
              Drag the inner edge handle to resize, or double-click to reset.
            </SheetDescription>
          </SheetHeader>
          <div className="flex flex-col gap-2 px-4 pl-6">
            <div className="flex items-baseline justify-between rounded-lg border border-border bg-muted/40 px-3 py-2.5">
              <span className="text-xs text-muted-foreground">Width</span>
              <span className="font-mono text-sm font-medium text-foreground tabular-nums">
                {size}px
              </span>
            </div>
          </div>
          <SheetFooter className="pl-6">
            <SheetClose render={<Button size="sm" variant="outlined" />}>
              Done
            </SheetClose>
          </SheetFooter>
        </SheetContent>
      </Sheet>
    </ShowcaseCard>
  )
}

function DrawerCard() {
  const [archived, setArchived] = React.useState(false)
  const [assigned, setAssigned] = React.useState(true)

  return (
    <ShowcaseCard href="/component/drawer" title="Drawer">
      <Drawer showSwipeHandle swipeDirection="down">
        <DrawerTrigger render={<Button variant="outlined" />}>
          Open drawer
        </DrawerTrigger>
        <DrawerContent>
          <DrawerHeader>
            <DrawerTitle>Filters</DrawerTitle>
            <DrawerDescription>
              Swipe down on the handle or panel to dismiss.
            </DrawerDescription>
          </DrawerHeader>
          <div className="flex flex-col gap-1 px-4 py-2">
            <Switch
              checked={assigned}
              label="Assigned to me"
              onToggle={() => setAssigned((value) => !value)}
            />
            <Switch
              checked={archived}
              label="Include archived"
              onToggle={() => setArchived((value) => !value)}
            />
          </div>
          <DrawerFooter>
            <DrawerClose render={<Button variant="outlined" />}>
              Cancel
            </DrawerClose>
            <DrawerClose render={<Button variant="primary" />}>
              Apply
            </DrawerClose>
          </DrawerFooter>
        </DrawerContent>
      </Drawer>
    </ShowcaseCard>
  )
}

function ToastCard() {
  return (
    <ShowcaseCard href="/component/toast" title="Toast">
      <div className="flex flex-wrap items-center justify-center gap-2">
        <Button
          onClick={() =>
            toast("Draft saved", {
              description: "Stored locally in this browser.",
            })
          }
          size="sm"
        >
          Default
        </Button>
        <Button
          onClick={() =>
            toast.success("Invite sent", {
              description: "Ada will receive an email link.",
            })
          }
          size="sm"
        >
          Success
        </Button>
        <Button
          onClick={() =>
            toast.warning("Storage almost full", {
              description: "92% of your plan is in use.",
            })
          }
          size="sm"
        >
          Warning
        </Button>
      </div>
    </ShowcaseCard>
  )
}

function FeedbackPopCard() {
  return (
    <ShowcaseCard href="/component/feedback-pop" title="Feedback pop">
      <div className="flex items-center gap-2">
        <Button
          onClick={(event) => {
            feedbackPop("+1", event)
          }}
          size="sm"
          type="button"
        >
          Like
        </Button>
        <Button
          onClick={(event) => {
            feedbackPop(<HeartIcon className="size-4 text-destructive" />, {
              event,
              variant: "bounce",
            })
          }}
          size="sm"
          type="button"
          variant="outlined"
        >
          Heart
        </Button>
      </div>
    </ShowcaseCard>
  )
}

function HighlightCard() {
  return (
    <ShowcaseCard href="/component/highlight" title="Highlight">
      <p className="font-display max-w-52 text-center text-lg leading-snug text-foreground">
        Mark <Highlight color="sand">key phrases</Highlight>,{" "}
        <Highlight color="blue" variant="underline">
          underline
        </Highlight>{" "}
        notes, or{" "}
        <Highlight color="sage" variant="circle">
          circle
        </Highlight>{" "}
        a word.
      </p>
    </ShowcaseCard>
  )
}

const SHOWCASE_ACCORDION = [
  {
    value: "tokens",
    title: "Does each component work without copying globals.css?",
    body: "Yes. Every registry item ships its token dependencies via AustinTByrd/mercury/theme.",
  },
  {
    value: "find",
    title: "Can visitors search closed answers with ⌘F?",
    body: "Collapsed panels use hidden=\"until-found\" so browser find-in-page opens matching rows.",
  },
  {
    value: "motion",
    title: "How does it behave with reduced motion?",
    body: "Panel height and chevron rotation settle immediately when prefers-reduced-motion is on.",
  },
] as const

function AccordionCard() {
  return (
    <ShowcaseCard
      className="md:col-span-2"
      href="/component/accordion"
      title="Accordion"
    >
      <div className="w-full max-w-lg">
        <Accordion defaultValue={["tokens"]} variant="contained">
          {SHOWCASE_ACCORDION.map((item) => (
            <AccordionItem key={item.value} value={item.value}>
              <AccordionHeader>
                <AccordionTrigger>{item.title}</AccordionTrigger>
              </AccordionHeader>
              <AccordionPanel>{item.body}</AccordionPanel>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </ShowcaseCard>
  )
}

const PROGRESS_STEPS = [25, 62, 100] as const

function ProgressCard() {
  const [value, setValue] = React.useState<number>(62)

  return (
    <ShowcaseCard href="/component/progress" title="Progress">
      <div className="flex w-full max-w-56 flex-col gap-4">
        <Progress className="flex w-full flex-col gap-2" value={value}>
          <div className="flex items-center justify-between gap-2">
            <ProgressLabel>Uploading</ProgressLabel>
            <ProgressValue />
          </div>
          <ProgressTrack>
            <ProgressIndicator />
          </ProgressTrack>
        </Progress>
        <div className="flex items-center justify-center gap-1.5">
          {PROGRESS_STEPS.map((step) => (
            <Button
              key={step}
              onClick={() => setValue(step)}
              size="xs"
              variant={value === step ? "outlined" : "ghost"}
            >
              {step}%
            </Button>
          ))}
        </div>
      </div>
    </ShowcaseCard>
  )
}

function AlertCard() {
  return (
    <ShowcaseCard
      className="md:col-span-2"
      href="/component/alert"
      title="Alert"
    >
      <div className="flex w-full max-w-md flex-col gap-2.5">
        <Alert icon={<CheckCircleIcon />} variant="success">
          <AlertTitle>Saved</AlertTitle>
          <AlertDescription>Your changes are live.</AlertDescription>
        </Alert>
        <Alert icon={<ExclamationTriangleIcon />} variant="destructive">
          <AlertTitle>Could not connect</AlertTitle>
          <AlertDescription>
            Retry in a moment or contact support.
          </AlertDescription>
        </Alert>
      </div>
    </ShowcaseCard>
  )
}

function AvatarCard() {
  return (
    <ShowcaseCard href="/component/avatar" title="Avatar">
      <div className="flex flex-col items-center gap-4">
        <AvatarStack hover="lift" label="Contributors" max={4} size="lg">
          {DOCS_AVATAR_PEOPLE.map((person) => (
            <Avatar key={person.name} name={person.name} src={person.src} />
          ))}
        </AvatarStack>
        <div className="flex items-center gap-2">
          <Avatar
            name={DOCS_AVATAR_PEOPLE[0].name}
            size="md"
            src={DOCS_AVATAR_PEOPLE[0].src}
            status="online"
          />
          <Avatar
            name={DOCS_AVATAR_PEOPLE[1].name}
            shape="square"
            size="md"
            src={DOCS_AVATAR_PEOPLE[1].src}
            status="away"
          />
          <Avatar name="Hermann von Wedigh" size="md" status="busy" />
        </div>
      </div>
    </ShowcaseCard>
  )
}

function SkeletonCard() {
  const [loading, setLoading] = React.useState(true)

  return (
    <ShowcaseCard href="/component/skeleton" title="Skeleton">
      <div className="flex w-full max-w-56 flex-col gap-4">
        <Skeleton label="Loading profile" loading={loading}>
          <div className="flex items-start gap-3">
            <Avatar
              name={DOCS_AVATAR_PEOPLE[0].name}
              size="md"
              src={DOCS_AVATAR_PEOPLE[0].src}
            />
            <div className="flex min-w-0 flex-1 flex-col">
              <p className="text-sm font-medium text-foreground">Avery Chen</p>
              <p className="text-xs text-muted-foreground">Product design</p>
              <p className="text-xs text-muted-foreground">Active 2h ago</p>
            </div>
          </div>
        </Skeleton>
        <div className="flex justify-center">
          <Button
            onClick={() => setLoading((value) => !value)}
            size="xs"
            variant="outlined"
          >
            {loading ? "Reveal content" : "Show skeleton"}
          </Button>
        </div>
      </div>
    </ShowcaseCard>
  )
}

function EmptyCard() {
  return (
    <ShowcaseCard href="/component/empty" title="Empty">
      <Empty
        actions={<Button size="sm">New order</Button>}
        className="py-2"
        description="Orders you create will show up here."
        icon={<InboxIcon />}
        title="No orders yet"
      />
    </ShowcaseCard>
  )
}

function ErrorCard() {
  return (
    <ShowcaseCard href="/component/error" title="Error">
      <ErrorState
        actions={<Button size="sm">Try again</Button>}
        className="py-2"
        description="Your place in the list is unchanged."
        icon={<ExclamationCircleIcon />}
        title="Orders didn't load"
      />
    </ShowcaseCard>
  )
}

function PaginationCard() {
  const [page, setPage] = React.useState(2)
  const pages = [1, 2, 3, 4] as const

  return (
    <ShowcaseCard
      className="md:col-span-2"
      href="/component/pagination"
      title="Pagination"
    >
      <Pagination>
        <PaginationContent>
          <PaginationItem>
            <PaginationPrevious
              disabled={page <= 1}
              onClick={() => setPage((current) => Math.max(1, current - 1))}
            />
          </PaginationItem>
          {pages.map((number) => (
            <PaginationItem key={number}>
              <PaginationLink
                isActive={page === number}
                onClick={() => setPage(number)}
              >
                {number}
              </PaginationLink>
            </PaginationItem>
          ))}
          <PaginationItem>
            <PaginationEllipsis />
          </PaginationItem>
          <PaginationItem>
            <PaginationNext
              disabled={page >= pages[pages.length - 1]}
              onClick={() =>
                setPage((current) => Math.min(pages[pages.length - 1], current + 1))
              }
            />
          </PaginationItem>
        </PaginationContent>
      </Pagination>
    </ShowcaseCard>
  )
}

function FileUploadCard() {
  const [files, setFiles] = React.useState<FileList | null>(null)

  return (
    <ShowcaseCard href="/component/file-upload" title="File upload">
      <div className="w-full max-w-xs">
        <FileUpload
          hint="Drop a file or browse"
          label="Upload asset"
          onValueChange={setFiles}
          value={files}
        />
      </div>
    </ShowcaseCard>
  )
}

const SHOWCASE_BAR_DATA: BarDatum[] = [
  { label: "Gatsby", value: 47094 },
  { label: "Frankenstein", value: 75380 },
  { label: "1984", value: 88942 },
  { label: "Pride", value: 121970 },
  { label: "Jane Eyre", value: 183858 },
  { label: "Moby-Dick", value: 206052 },
]

function BarChartCard() {
  return (
    <ShowcaseCard
      className="md:col-span-2"
      contentClassName="items-stretch p-4"
      href="/component/bar-chart"
      title="Bar chart"
    >
      <BarChart
        caption="Total words in six classic novels"
        categoryLabel="Work"
        className="w-full"
        data={SHOWCASE_BAR_DATA}
        title="Total words in the book"
        valueLabel="Words"
      />
    </ShowcaseCard>
  )
}

function CardMetricCard() {
  return (
    <ShowcaseCard
      className="md:col-span-2 lg:col-span-1"
      contentClassName="p-4"
      href="/component/card"
      title="Card"
    >
      <div className="flex w-full flex-col gap-3">
        <CardMetric
          delta={<Badge color="sage">+12.4%</Badge>}
          detail="Across 6 workspaces"
          icon={<ArrowTrendingUpIcon />}
          label="Sessions"
          value="1,284"
        />
        <CardMetric
          delta={<Badge color="amber">p95</Badge>}
          detail="24h rolling window"
          icon={<BoltIcon />}
          label="Latency"
          value="18ms"
        />
      </div>
    </ShowcaseCard>
  )
}

const SHOWCASE_PAINTINGS: LightboxGalleryItem[] = DOCS_PAINTINGS.map((p) => ({
  id: p.id,
  src: p.src,
  thumb: p.thumb,
  alt: p.alt,
  caption: p.caption,
  width: p.width,
  height: p.height,
}))

const ALBUM_CORNERS = [
  "rounded-tl-lg",
  "rounded-tr-lg",
  "rounded-bl-lg",
  "rounded-br-lg",
]

function LightboxCard() {
  const extra = SHOWCASE_PAINTINGS.length - 4

  return (
    <ShowcaseCard
      contentClassName="p-4"
      href="/component/lightbox"
      title="Lightbox"
    >
      <Lightbox morphTo="closest">
        <div className="grid aspect-square w-full max-w-xs grid-cols-2 grid-rows-2 gap-0.5">
          {SHOWCASE_PAINTINGS.slice(0, 4).map((painting, index) => {
            const overflow = index === 3 && extra > 0
            return (
              <LightboxTrigger
                className={cn("min-h-0 rounded-none", ALBUM_CORNERS[index])}
                crossfade={overflow ? "both" : undefined}
                index={index}
                key={painting.id}
              >
                {({ imageRef }) => (
                  <>
                    <img
                      alt={painting.alt}
                      className="absolute inset-0 size-full object-cover"
                      decoding="async"
                      height={painting.height}
                      loading="lazy"
                      ref={imageRef}
                      src={painting.thumb}
                      width={painting.width}
                    />
                    {overflow ? (
                      <span className="absolute inset-0 flex items-center justify-center bg-black/50 text-base font-medium text-white">
                        +{extra}
                      </span>
                    ) : null}
                  </>
                )}
              </LightboxTrigger>
            )
          })}
        </div>
        <LightboxGallery
          aria-label="Renaissance oil paintings"
          items={SHOWCASE_PAINTINGS}
        />
      </Lightbox>
    </ShowcaseCard>
  )
}

const formatThousands = (value: number) =>
  value >= 1000 ? `${(value / 1000).toFixed(1)}k` : String(value)

const SHOWCASE_LINE_DATA: LineDatum[] = [
  { label: "I", value: 4200 },
  { label: "II", value: 3800 },
  { label: "III", value: 5100 },
  { label: "IV", value: 6400 },
  { label: "V", value: { value: 7200, note: "Calypso" } },
  { label: "VI", value: 3900 },
  { label: "VII", value: 4500 },
  { label: "VIII", value: 5800 },
]

function LineChartCard() {
  return (
    <ShowcaseCard
      className="md:col-span-2"
      contentClassName="items-stretch p-4"
      href="/component/line-chart"
      title="Line chart"
    >
      <LineChart
        caption="Approximate word counts by book in the Odyssey, books I–VIII"
        categoryLabel="Book"
        className="w-full"
        data={SHOWCASE_LINE_DATA}
        detail="· Odyssey"
        format={formatThousands}
        formatTick={formatThousands}
        title="Words per book"
        valueLabel="Words"
      />
    </ShowcaseCard>
  )
}

export function ShowcaseBento() {
  return (
    <ToastProvider>
      <FeedbackPopProvider clip={false}>
        <div className="grid grid-flow-dense grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
          {/* Row 1: 2 + 1 */}
          <ButtonsCard />
          <BadgeCard />

          {/* Row 2: 2 + 1 */}
          <TabsCard />
          <ToggleCard />

          {/* Row 3: 1 + 2 */}
          <SwitchCard />
          <SliderCard />

          {/* Row 4: 1 + 1 + 1 */}
          <CheckboxGroupCard />
          <RadioCard />
          <SelectCard />

          {/* Row 5: 1 + 1 + 1 */}
          <InputCard />
          <ComboboxCard />
          <DatePickerCard />

          {/* Row 6: 1 + 2 */}
          <TextareaCard />
          <ListCard />

          {/* Row 7: 1 + 1 + 1 */}
          <MenuCard />
          <PopoverCard />
          <TooltipCard />

          {/* Row 8: 1 + 1 + 1 */}
          <DialogCard />
          <SheetCard />
          <DrawerCard />

          {/* Row 9: 1 + 1 + 1 */}
          <ToastCard />
          <FeedbackPopCard />
          <HighlightCard />

          {/* Row 10: 2 + 1 */}
          <AccordionCard />
          <ProgressCard />

          {/* Row 11: 2 + 1 */}
          <AlertCard />
          <AvatarCard />

          {/* Row 12: 1 + 1 + 1 */}
          <SkeletonCard />
          <EmptyCard />
          <ErrorCard />

          {/* Row 13: 2 + 1 */}
          <PaginationCard />
          <FileUploadCard />

          {/* Row 14: 2 + 1 */}
          <BarChartCard />
          <CardMetricCard />

          {/* Row 15: 1 + 2 */}
          <LightboxCard />
          <LineChartCard />
        </div>
        <FeedbackPopHost />
      </FeedbackPopProvider>
      <Toaster position="bottom-right" />
    </ToastProvider>
  )
}
