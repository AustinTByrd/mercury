// @mercury 0.3.0
"use client"

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type ReactNode,
  type CSSProperties,
  type KeyboardEvent,
  type RefObject,
} from "react"
import { ArrowDownIcon, ArrowUpIcon, ChevronRightIcon } from "@heroicons/react/16/solid"
import { useVirtualizer } from "@tanstack/react-virtual"
import {
  columnVisibilityFeature,
  createColumnHelper,
  createSortedRowModel,
  metaHelper,
  rowSortingFeature,
  sortFn_alphanumeric,
  sortFn_basic,
  sortFn_datetime,
  sortFn_text,
  tableFeatures,
  useTable,
  type Cell,
  type ColumnDef,
  type Header,
  type RowData,
  type SortingState,
} from "@tanstack/react-table"

import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { FluidHoverHighlight, useFluidHover } from "@/lib/fluid-hover"
import { duration } from "@/lib/motion"
import { SURFACE_BG } from "@/lib/surface-classes"
import { useSurface } from "@/lib/surface-context"
import { cn } from "@/lib/utils"

/**
 * How far (px) before a breakpoint a merged value starts leaning toward the
 * column it will join, and how far after a breakpoint a split value starts
 * pulling back. Too small and the snap fights the pointer. Too large and the
 * columns never feel like they click.
 */
const MAGNET_ZONE = 72
/** Share of the trip the value covers while it is still attached. The rest is the snap. */
const STRAIN = 0.3
const SNAP_MS = 140
const GIVE_PX = 7
/** Tracks the table adds itself, before the first column. */
const SELECT_WIDTH = 40
const EXPAND_WIDTH = 32
/** Widths used when a scrolling table's column does not set its own. */
const MIN_COLUMN_WIDTH = 160
const FROZEN_COLUMN_WIDTH = 200
/** Width changes larger than this skip the lean and land on the new layout. */
const JUMP_PX = 480

export type IconComponent = (props: { className?: string; style?: CSSProperties }) => ReactNode

export type TableColumnMeta = {
  icon?: IconComponent
  align?: "start" | "end"
  /** Fixed track width for columns that do not split. Splitting columns use `ColumnSplit.width`. */
  width?: number
  /** With `scrollX`, the narrowest a flexible column gets before the table scrolls. */
  minWidth?: number
  /** With `scrollX`, stay in view while the rest scroll. Frozen columns come first. */
  frozen?: boolean
  /** The cell holds a control, such as EditableText, so its edges are not clipped. */
  control?: boolean
}

const dataTableFeatures = tableFeatures({
  columnVisibilityFeature,
  rowSortingFeature,
  sortedRowModel: createSortedRowModel(),
  sortFns: {
    alphanumeric: sortFn_alphanumeric,
    basic: sortFn_basic,
    datetime: sortFn_datetime,
    text: sortFn_text,
  },
  columnMeta: metaHelper<TableColumnMeta>(),
})

export type DataTableFeatures = typeof dataTableFeatures

export function createTableColumnHelper<TData extends RowData>() {
  return createColumnHelper<DataTableFeatures, TData>()
}

export type TableSorting = SortingState
export type TableColumnVisibility = Record<string, boolean>
/** Row ids that are on. Ids come from `getRowId`. */
export type TableRowSet = Record<string, boolean>

const ROW_DEFAULT = { tabIndex: 0 }
const TableRowContext = createContext<{ tabIndex: number }>(ROW_DEFAULT)

/**
 * For controls inside a cell. Only the current row's controls take a tab stop,
 * so Tab does not walk through every cell of every row.
 */
export function useTableRow() {
  return useContext(TableRowContext)
}

export type ColumnSplit = {
  /** Column the guest sits inside while the container is narrow. */
  host: string
  /** Column that breaks out on its own once the container crosses `breakpoint`. */
  guest: string
  /** Container width, in px, where the guest snaps into its own column. */
  breakpoint: number
  /** Width of the guest column after it has snapped out. */
  width: number
  /**
   * `inline` draws the guest inside the host until it snaps out.
   * `hidden` keeps it out of the host and fades it in as its column opens.
   */
  merged?: "inline" | "hidden"
}

const EMPTY_SPLITS: ColumnSplit[] = []
const EMPTY_SORTING: TableSorting = []
const EMPTY_VISIBILITY: TableColumnVisibility = {}

type Channel = {
  spec: ColumnSplit
  travel: number
  give: number
  split: boolean
  anim: { from: number; to: number; start: number } | null
}

function token(id: string) {
  return id.replace(/[^a-zA-Z0-9_-]/g, "-")
}

/** Reads every host, then writes, so a resize does not reflow once per row. */
function measureAnchors(root: HTMLElement) {
  const hosts = root.querySelectorAll<HTMLElement>("[data-split-host]")
  const updates: { row: HTMLElement; name: string; value: string }[] = []
  for (const cell of hosts) {
    const content = cell.querySelector<HTMLElement>("[data-split-content]")
    const row = cell.closest<HTMLElement>("[role=row]")
    const id = cell.dataset.splitHost
    if (!content || !row || !id) continue
    const gap = cell.getBoundingClientRect().right - content.getBoundingClientRect().right
    updates.push({
      row,
      name: `--split-${id}-anchor`,
      value: `${Math.max(0, gap).toFixed(1)}px`,
    })
  }
  for (const update of updates) {
    if (update.row.style.getPropertyValue(update.name) === update.value) continue
    update.row.style.setProperty(update.name, update.value)
  }
}

function useColumnSplits(
  ref: RefObject<HTMLElement | null>,
  splits: readonly ColumnSplit[]
) {
  const splitsRef = useRef(splits)
  useLayoutEffect(() => {
    splitsRef.current = splits
  }, [splits])

  useLayoutEffect(() => {
    const el = ref.current
    if (!el) return

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)")
    let channels: Channel[] = []
    let prevWidth = el.clientWidth
    let frame = 0

    const paint = () => {
      for (const channel of channels) {
        const id = token(channel.spec.guest)
        el.style.setProperty(`--split-${id}-travel`, channel.travel.toFixed(4))
        el.style.setProperty(`--split-${id}-give`, channel.give.toFixed(4))
      }
    }

    const settle = (width: number) => {
      channels = splitsRef.current.map((spec) => {
        const split = width >= spec.breakpoint
        return {
          spec,
          travel: split ? 1 : 0,
          give: 0,
          split,
          anim: null,
        }
      })
    }

    const tick = (now: number) => {
      let running = false
      for (const channel of channels) {
        if (!channel.anim) continue
        const t = Math.min(1, (now - channel.anim.start) / SNAP_MS)
        const eased = 1 - (1 - t) ** 3
        channel.travel =
          channel.anim.from + (channel.anim.to - channel.anim.from) * eased
        if (t >= 1) {
          channel.travel = channel.anim.to
          channel.anim = null
        } else {
          running = true
        }
      }
      paint()
      if (running) frame = requestAnimationFrame(tick)
    }

    const kick = () => {
      if (!channels.some((channel) => channel.anim)) return
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(tick)
    }

    const sync = (width: number) => {
      const widening = width >= prevWidth
      const jumped = Math.abs(width - prevWidth) > JUMP_PX
      prevWidth = width

      if (
        channels.length !== splitsRef.current.length ||
        channels.some((channel, index) => channel.spec !== splitsRef.current[index])
      ) {
        settle(width)
      } else {
        splitsRef.current.forEach((spec, index) => {
          channels[index].spec = spec
        })
      }

      if (motion.matches || jumped) {
        settle(width)
        paint()
        return
      }

      for (const channel of channels) {
        const breakpoint = channel.spec.breakpoint
        const crossedForward = widening && !channel.split && width >= breakpoint
        const crossedBack = !widening && channel.split && width < breakpoint

        if (channel.anim) {
          const toSplit = channel.anim.to === 1
          const reversed =
            (toSplit && !widening && width < breakpoint) ||
            (!toSplit && widening && width >= breakpoint)
          if (reversed) {
            channel.split = !toSplit
            channel.give = 0
            channel.anim = {
              from: channel.travel,
              to: toSplit ? 0 : 1,
              start: performance.now(),
            }
          }
          continue
        }

        if (crossedForward || crossedBack) {
          const to = crossedForward ? 1 : 0
          channel.split = crossedForward
          channel.give = 0
          if (Math.abs(channel.travel - to) > 0.001) {
            channel.anim = {
              from: channel.travel,
              to,
              start: performance.now(),
            }
          } else {
            channel.travel = to
          }
          continue
        }

        const approachingSplit =
          !channel.split && width > breakpoint - MAGNET_ZONE && width < breakpoint
        const approachingMerge =
          channel.split && width >= breakpoint && width < breakpoint + MAGNET_ZONE

        if (approachingSplit && (widening || channel.travel > 0)) {
          const t = (width - (breakpoint - MAGNET_ZONE)) / MAGNET_ZONE
          channel.travel = t * t * STRAIN
          channel.give = -Math.sin(t * Math.PI)
          continue
        }

        if (approachingMerge && (!widening || channel.travel < 1)) {
          const t = (breakpoint + MAGNET_ZONE - width) / MAGNET_ZONE
          channel.travel = 1 - t * t * STRAIN
          channel.give = Math.sin(t * Math.PI)
          continue
        }

        channel.split = width >= breakpoint
        channel.travel = channel.split ? 1 : 0
        channel.give = 0
      }

      paint()
      kick()
    }

    settle(prevWidth)
    paint()

    const observer = new ResizeObserver((entries) => {
      const width = entries[0]?.contentRect.width
      if (width == null) return
      sync(width)
      measureAnchors(el)
    })
    observer.observe(el)

    const onMotion = () => sync(el.clientWidth)
    motion.addEventListener("change", onMotion)

    return () => {
      cancelAnimationFrame(frame)
      observer.disconnect()
      motion.removeEventListener("change", onMotion)
    }
  }, [ref])
}

function trackTemplate(
  columns: { id: string; columnDef: { meta?: TableColumnMeta } }[],
  splits: readonly ColumnSplit[]
) {
  const guests = new Map(splits.map((split) => [split.guest, split]))
  return columns
    .map((column) => {
      const guest = guests.get(column.id)
      if (guest) {
        return `calc(var(--split-${token(guest.guest)}-travel, 0) * ${guest.width}px)`
      }
      if (column.columnDef.meta?.width) return `${column.columnDef.meta.width}px`
      return "minmax(0, 1fr)"
    })
    .join(" ")
}

type LeadingTrack = { id: "select" | "expand"; width: number }

/** Tracks for a table that scrolls sideways, and where each frozen one sticks. */
function scrollTracks(
  leading: readonly LeadingTrack[],
  columns: { id: string; columnDef: { meta?: TableColumnMeta } }[]
) {
  const offsets = new Map<string, number>()
  const tracks: string[] = []
  let freezing = columns[0]?.columnDef.meta?.frozen === true
  let frozenWidth = 0
  let minWidth = 0

  const add = (id: string, width: number, track: string) => {
    if (freezing) {
      offsets.set(id, frozenWidth)
      frozenWidth += width
    }
    minWidth += width
    tracks.push(track)
  }

  for (const track of leading) add(track.id, track.width, `${track.width}px`)
  for (const column of columns) {
    const meta = column.columnDef.meta
    if (!meta?.frozen) freezing = false
    const fixed = meta?.width ?? (freezing ? FROZEN_COLUMN_WIDTH : undefined)
    const min = fixed ?? meta?.minWidth ?? MIN_COLUMN_WIDTH
    add(column.id, min, fixed ? `${fixed}px` : `minmax(${min}px, 1fr)`)
  }

  return { template: tracks.join(" "), offsets, frozenWidth, minWidth }
}

const controlSelector =
  "a, button, input, select, textarea, label, [role=checkbox], [role=menuitem], [contenteditable=true]"

/** Hairline above a frozen cell. The row's own line is behind the frozen layer. */
const frozenDivider =
  "in-data-divided:before:pointer-events-none in-data-divided:before:absolute in-data-divided:before:inset-x-0 in-data-divided:before:top-0 in-data-divided:before:h-px in-data-divided:before:bg-border/70 before:transition-opacity before:duration-150 in-data-fluid-hover-active:before:opacity-0 [[data-fluid-hover-active]+[role=row]_&]:before:opacity-0"

const selectedTint = "in-aria-selected:bg-primary/6 in-data-open:bg-primary/6"

function isEmpty(value: unknown) {
  return value == null || value === ""
}

function inlineSplit(split?: ColumnSplit) {
  return split != null && split.merged !== "hidden"
}

function TableHeaderCell<TData extends RowData>({
  header,
  guest,
  frozenLeft,
  surface,
  render: Render,
}: {
  header: Header<DataTableFeatures, TData, unknown>
  guest?: ColumnSplit
  frozenLeft?: number
  surface: string
  render: (props: { header: Header<DataTableFeatures, TData, unknown> }) => ReactNode
}) {
  const meta = header.column.columnDef.meta
  const Icon = meta?.icon
  const id = guest ? token(guest.guest) : ""
  const sortable = header.column.getCanSort()
  const sorted = header.column.getIsSorted()
  const label = header.isPlaceholder ? null : <Render header={header} />
  const SortIcon = sorted === "desc" ? ArrowDownIcon : ArrowUpIcon

  return (
    <div
      aria-sort={
        sorted === "asc" ? "ascending" : sorted === "desc" ? "descending" : undefined
      }
      className={cn(
        "h-8 min-w-0",
        guest ? "overflow-hidden" : "px-3",
        frozenLeft != null && cn("sticky z-10", surface)
      )}
      role="columnheader"
      style={
        guest
          ? {
              opacity: `clamp(0, calc((var(--split-${id}-travel, 0) - 0.62) * 2.632), 1)`,
            }
          : { left: frozenLeft }
      }
    >
      <span
        className={cn(
          "flex h-full min-w-0 items-center gap-1.5 text-xs font-medium text-muted-foreground [&_svg]:opacity-70",
          guest ? "px-3" : "w-full",
          meta?.align === "end" && cn("flex-row-reverse", !sortable && "justify-end")
        )}
        style={
          guest
            ? {
                transform: `translateX(calc((1 - var(--split-${id}-travel, 0)) * -16px))`,
              }
            : undefined
        }
      >
        {Icon ? <Icon className="size-3.5 shrink-0" /> : null}
        {sortable ? (
          <button
            className={cn(
              "group/sort -mx-1.5 flex h-6 min-w-0 cursor-pointer items-center gap-1 rounded-xs px-1.5 outline-none hover:bg-hover hover:text-foreground focus-visible:bg-hover focus-visible:text-foreground",
              meta?.align === "end" && "flex-row-reverse"
            )}
            onClick={header.column.getToggleSortingHandler()}
            type="button"
          >
            <span className={cn("truncate", sorted && "text-foreground")}>{label}</span>
            <SortIcon
              aria-hidden="true"
              className={cn(
                "size-3 shrink-0",
                !sorted &&
                  "opacity-0! group-hover/sort:opacity-50! group-focus-visible/sort:opacity-50!"
              )}
            />
          </button>
        ) : (
          <span className="truncate">{label}</span>
        )}
      </span>
    </div>
  )
}

function TableBodyCell<TData extends RowData>({
  cell,
  guest,
  host,
  frozenLeft,
  role,
  render: Render,
}: {
  cell: Cell<DataTableFeatures, TData, unknown>
  guest?: ColumnSplit
  host?: ColumnSplit
  frozenLeft?: number
  role: "cell" | "gridcell"
  render: (props: { cell: Cell<DataTableFeatures, TData, unknown> }) => ReactNode
}) {
  const meta = cell.column.columnDef.meta
  const empty = isEmpty(cell.getValue())
  const measureRef = useRef<HTMLSpanElement>(null)
  const contentRef = useRef<HTMLSpanElement>(null)
  const inlineHost = inlineSplit(host) ? host : undefined
  const guestId = guest ? token(guest.guest) : inlineHost ? token(inlineHost.guest) : ""

  useLayoutEffect(() => {
    const el = measureRef.current
    if (!guest || guest.merged === "hidden" || !el) return
    const row = el.closest("[role=row]")
    if (!(row instanceof HTMLElement)) return
    row.style.setProperty(`--split-${guestId}-size`, `${el.offsetWidth}px`)
  }, [guest, guestId])

  useLayoutEffect(() => {
    const el = contentRef.current
    if (!inlineHost || !el) return
    const row = el.closest("[role=row]")
    const cellEl = el.closest("[role=cell], [role=gridcell]")
    if (!(row instanceof HTMLElement) || !(cellEl instanceof HTMLElement)) return
    const gap = cellEl.getBoundingClientRect().right - el.getBoundingClientRect().right
    row.style.setProperty(
      `--split-${guestId}-anchor`,
      `${Math.max(0, gap).toFixed(1)}px`
    )
  }, [guestId, inlineHost])

  if (guest?.merged === "hidden") {
    return (
      <div
        className="h-9 min-w-0 overflow-hidden text-sm"
        role={role}
        style={{
          opacity: `clamp(0, calc((var(--split-${guestId}-travel, 0) - 0.4) * 2.4), 1)`,
        }}
      >
        <div
          className={cn(
            "flex h-full min-w-0 items-center px-3",
            empty && "text-muted-foreground"
          )}
        >
          {empty ? "—" : <Render cell={cell} />}
        </div>
      </div>
    )
  }

  if (guest) {
    return (
      <div className="relative h-9 min-w-0" role={role} style={{ overflow: "visible" }}>
        <span
          className={cn(
            "absolute top-1/2 left-0 w-max whitespace-nowrap px-3 text-sm",
            meta?.align === "end" && "tabular-nums",
            empty && "text-muted-foreground"
          )}
          ref={measureRef}
          style={{
            transform: `translate(calc((var(--split-${guestId}-travel, 0) - 1) * var(--split-${guestId}-anchor, 0px)), -50%)`,
          }}
        >
          {empty ? "—" : <Render cell={cell} />}
        </span>
      </div>
    )
  }

  return (
    <div
      className={cn(
        "min-w-0",
        frozenLeft != null && cn("sticky z-30", selectedTint, frozenDivider)
      )}
      data-split-host={inlineHost ? guestId : undefined}
      role={role}
      style={{ left: frozenLeft }}
    >
      <div className="flex h-9 min-w-0 items-center px-3 text-sm">
        <span
          className={cn(
            "min-w-0",
            meta?.control ? "flex items-center" : "truncate",
            empty && "text-muted-foreground",
            inlineHost ? "font-medium" : "flex-1"
          )}
          data-split-content={inlineHost ? "" : undefined}
          ref={contentRef}
          style={
            inlineHost
              ? {
                  width: "max-content",
                  maxWidth: `calc(100% - (1 - round(down, var(--split-${guestId}-travel, 0), 1)) * var(--split-${guestId}-size, 0px))`,
                  transform: `translateX(calc(var(--split-${guestId}-give, 0) * ${GIVE_PX}px))`,
                }
              : undefined
          }
        >
          {empty ? "—" : <Render cell={cell} />}
        </span>
      </div>
    </div>
  )
}

/** Content under an expanded row. Its height is measured, then animated. */
function RowPanel({
  id,
  open,
  top,
  height,
  onMeasure,
  surface,
  children,
}: {
  id: string
  open: boolean
  top: number
  height: number
  onMeasure: (height: number) => void
  surface: string
  children: ReactNode
}) {
  const ref = useRef<HTMLDivElement>(null)
  const measureRef = useRef(onMeasure)
  useLayoutEffect(() => {
    measureRef.current = onMeasure
  }, [onMeasure])

  useLayoutEffect(() => {
    const el = ref.current
    if (!el) return
    const measure = () => measureRef.current(el.offsetHeight)
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <div
      className="absolute inset-x-0 z-30 overflow-clip motion-safe:transition-[height] motion-safe:duration-(--duration-standard) motion-safe:ease-(--ease-standard) motion-safe:in-data-moving:transition-[height,top]"
      id={id}
      inert={!open}
      role="row"
      style={{ top, height: open ? height : 0 }}
    >
      {/* Stays put while the columns scroll sideways. */}
      <div
        className={cn("sticky left-0 w-(--table-view)", surface)}
        ref={ref}
        role="gridcell"
      >
        {children}
      </div>
    </div>
  )
}

export function DataTable<TData extends RowData>({
  data,
  columns,
  splits = EMPTY_SPLITS,
  estimateSize = 36,
  groupSize = 40,
  groupRow,
  showHeader = true,
  scrollX = false,
  getRowId,
  rowLabel,
  sorting,
  onSortingChange,
  manualSorting = false,
  columnVisibility,
  selection,
  onSelectionChange,
  expanded: expandedProp,
  onExpandedChange,
  renderExpanded,
  openRowId,
  onRowOpen,
  empty,
  bottomInset = 0,
  rowClassName,
  className,
  "aria-label": ariaLabel,
}: {
  data: TData[]
  columns: ColumnDef<DataTableFeatures, TData>[]
  splits?: ColumnSplit[]
  /** Row height passed to the virtualizer. Rows are a single line, so keep this in sync with the row. */
  estimateSize?: number
  /** Height of a group row. */
  groupSize?: number
  /** Return content to draw the row as a full-width group label instead of cells. */
  groupRow?: (original: TData) => ReactNode | null | undefined
  showHeader?: boolean
  /**
   * Scroll sideways once the columns run out of room, instead of squeezing
   * them. Turns `splits` off. Freeze columns with `meta.frozen`.
   */
  scrollX?: boolean
  /** A stable id. Needed for selection, expansion, and `openRowId` to survive sorting. */
  getRowId?: (original: TData) => string
  /** Names the row for its checkbox and expand button, such as the customer's name. */
  rowLabel?: (original: TData) => string
  sorting?: TableSorting
  /** Makes headers sort. Turn it off per column with `enableSorting: false`. */
  onSortingChange?: (sorting: TableSorting) => void
  /** The data arrives sorted, such as from a server. */
  manualSorting?: boolean
  /** Column ids set to `false` are hidden. */
  columnVisibility?: TableColumnVisibility
  selection?: TableRowSet
  /** Adds a checkbox column. Shift selects a range. */
  onSelectionChange?: (selection: TableRowSet) => void
  expanded?: TableRowSet
  onExpandedChange?: (expanded: TableRowSet) => void
  /** Adds an expand column. Returns what shows under the row. */
  renderExpanded?: (original: TData) => ReactNode
  /** The row whose detail is showing. The arrow keys then open each row they reach. */
  openRowId?: string | null
  /** A click on the row, or Enter. Controls inside the row keep their own clicks. */
  onRowOpen?: (original: TData) => void
  /** Shown in place of rows when there are none. */
  empty?: ReactNode
  /** Space after the last row, in px, so a bar floating over the table never covers it. */
  bottomInset?: number
  rowClassName?: (row: { original: TData }) => string | undefined
  className?: string
  "aria-label"?: string
}) {
  const rootRef = useRef<HTMLDivElement>(null)
  const scrollRef = useRef<HTMLDivElement>(null)
  const surface = SURFACE_BG[useSurface()]
  const hover = useFluidHover<HTMLDivElement>()
  const activeSplits = scrollX ? EMPTY_SPLITS : splits

  const selectable = onSelectionChange != null
  const expandable = renderExpanded != null
  const interactive = selectable || expandable || onRowOpen != null
  const cellRole = interactive ? "gridcell" : "cell"

  const [ownExpanded, setOwnExpanded] = useState<TableRowSet>({})
  const expanded = expandedProp ?? ownExpanded
  /** Rows folding away. Their panel stays until the height reaches zero. */
  const [closing, setClosing] = useState<TableRowSet>({})
  const [panelHeights, setPanelHeights] = useState<Record<string, number>>({})
  const [moving, setMoving] = useState(false)
  const [currentId, setCurrentId] = useState<string | null>(null)
  const moveTimer = useRef(0)
  const pendingFocus = useRef<string | null>(null)
  const rangeAnchor = useRef<string | null>(null)
  const shiftHeld = useRef(false)

  useColumnSplits(rootRef, activeSplits)

  const table = useTable({
    features: dataTableFeatures,
    columns,
    data,
    getRowId,
    enableSorting: onSortingChange != null,
    manualSorting,
    onSortingChange: (updater) =>
      onSortingChange?.(typeof updater === "function" ? updater(sorting ?? []) : updater),
    state: {
      sorting: sorting ?? EMPTY_SORTING,
      columnVisibility: columnVisibility ?? EMPTY_VISIBILITY,
    },
  })

  const rows = table.getRowModel().rows
  const leafColumns = table.getVisibleLeafColumns()
  const leading: LeadingTrack[] = []
  if (selectable) leading.push({ id: "select", width: SELECT_WIDTH })
  if (expandable) leading.push({ id: "expand", width: EXPAND_WIDTH })
  const scroll = scrollX ? scrollTracks(leading, leafColumns) : null
  const template =
    scroll?.template ??
    [...leading.map((track) => `${track.width}px`), trackTemplate(leafColumns, activeSplits)].join(
      " "
    )
  const minWidth = scroll?.minWidth
  const frozenAt = (id: string) => scroll?.offsets.get(id)
  const frozen = (scroll?.frozenWidth ?? 0) > 0
  const guests = new Map(activeSplits.map((split) => [split.guest, split]))
  const hosts = new Map(activeSplits.map((split) => [split.host, split]))
  const headerGroup = table.getHeaderGroups()[0]
  const groups = rows.map((row) => groupRow?.(row.original) ?? null)

  const sizes = rows.map((row, index) =>
    groups[index] != null
      ? groupSize
      : estimateSize + (expandable && expanded[row.id] ? (panelHeights[row.id] ?? 0) : 0)
  )
  const sizesRef = useRef(sizes)
  sizesRef.current = sizes
  const sizeKey = expandable ? sizes.join() : ""

  const estimate = useCallback(
    (index: number) => sizesRef.current[index] ?? estimateSize,
    [estimateSize]
  )
  const virtualizer = useVirtualizer({
    count: rows.length,
    getScrollElement: () => scrollRef.current,
    estimateSize: estimate,
    getItemKey: (index) => rows[index]?.id ?? index,
    overscan: 8,
    // The sticky header covers the first rows of the scroller.
    scrollPaddingEnd: (showHeader ? 40 : 8) + bottomInset,
  })

  useLayoutEffect(() => {
    if (sizeKey) virtualizer.measure()
  }, [sizeKey, virtualizer])

  // Panels under a row span the visible width, not the scrolled one.
  useLayoutEffect(() => {
    const el = scrollRef.current
    if (!el || !expandable) return
    const update = () => el.style.setProperty("--table-view", `${el.clientWidth}px`)
    update()
    const observer = new ResizeObserver(update)
    observer.observe(el)
    return () => observer.disconnect()
  }, [expandable])

  // The row can be out of the rendered window when the arrows reach it.
  useLayoutEffect(() => {
    const id = pendingFocus.current
    if (id == null) return
    const el = scrollRef.current?.querySelector<HTMLElement>(
      `[data-row-id="${CSS.escape(id)}"]`
    )
    if (!el) return
    pendingFocus.current = null
    el.focus({ preventScroll: true })
  })

  useEffect(() => () => window.clearTimeout(moveTimer.current), [])

  const Render = table.FlexRender
  const dataRows = rows.filter((_, index) => groups[index] == null)
  const tabStop =
    currentId != null && dataRows.some((row) => row.id === currentId)
      ? currentId
      : dataRows[0]?.id
  const selectedCount = selection
    ? dataRows.reduce((count, row) => count + (selection[row.id] ? 1 : 0), 0)
    : 0

  const toggleExpanded = (id: string) => {
    const isOpen = Boolean(expanded[id])
    const next = { ...expanded, [id]: !isOpen }
    if (isOpen) setClosing((current) => ({ ...current, [id]: true }))
    setMoving(true)
    window.clearTimeout(moveTimer.current)
    moveTimer.current = window.setTimeout(() => {
      setMoving(false)
      setClosing({})
    }, duration.standard + 20)
    if (expandedProp === undefined) setOwnExpanded(next)
    onExpandedChange?.(next)
  }

  const toggleSelected = (id: string, range: boolean) => {
    if (!onSelectionChange) return
    const on = !selection?.[id]
    const next = { ...selection }
    const ids = dataRows.map((row) => row.id)
    const from = range && rangeAnchor.current ? ids.indexOf(rangeAnchor.current) : -1
    const to = ids.indexOf(id)
    const picked = from < 0 ? [id] : ids.slice(Math.min(from, to), Math.max(from, to) + 1)
    for (const item of picked) {
      if (on) next[item] = true
      else delete next[item]
    }
    rangeAnchor.current = id
    onSelectionChange(next)
  }

  const toggleAll = () => {
    const next = { ...selection }
    const on = selectedCount < dataRows.length
    for (const row of dataRows) {
      if (on) next[row.id] = true
      else delete next[row.id]
    }
    onSelectionChange?.(next)
  }

  const moveTo = (index: number, step: 1 | -1) => {
    let target = index
    while (rows[target] && groups[target] != null) target += step
    const row = rows[target]
    if (!row) return
    pendingFocus.current = row.id
    setCurrentId(row.id)
    virtualizer.scrollToIndex(target)
    if (openRowId != null) onRowOpen?.(row.original)
  }

  const onRowKeyDown = (event: KeyboardEvent<HTMLDivElement>, index: number) => {
    // A control inside the row handles its own keys.
    if (event.target !== event.currentTarget) return
    const row = rows[index]
    if (!row) return
    const isOpen = Boolean(expanded[row.id])
    if (event.key === "ArrowDown") moveTo(index + 1, 1)
    else if (event.key === "ArrowUp") moveTo(index - 1, -1)
    else if (event.key === "Home") moveTo(0, 1)
    else if (event.key === "End") moveTo(rows.length - 1, -1)
    else if (event.key === "Enter" && onRowOpen) onRowOpen(row.original)
    else if (event.key === " " && selectable) toggleSelected(row.id, event.shiftKey)
    else if (event.key === "ArrowRight" && expandable && !isOpen) toggleExpanded(row.id)
    else if (event.key === "ArrowLeft" && expandable && isOpen) toggleExpanded(row.id)
    else return
    event.preventDefault()
  }

  return (
    <div
      aria-label={ariaLabel}
      aria-multiselectable={selectable || undefined}
      aria-rowcount={interactive ? rows.length + (showHeader ? 1 : 0) : undefined}
      className={cn("isolate min-w-0 overflow-hidden text-foreground", scrollX && "h-full", surface)}
      data-slot="data-table"
      ref={rootRef}
      role={interactive ? "grid" : "table"}
    >
      <div
        className={cn(
          scrollX
            ? "h-full overflow-auto overscroll-x-contain"
            : "overflow-x-hidden overflow-y-auto [scrollbar-gutter:stable]",
          className
        )}
        onScroll={
          frozen
            ? (event) =>
                rootRef.current?.toggleAttribute(
                  "data-scrolled-x",
                  event.currentTarget.scrollLeft > 0
                )
            : undefined
        }
        ref={scrollRef}
        style={bottomInset ? { paddingBottom: bottomInset } : undefined}
      >
        {showHeader && headerGroup ? (
          <div
            className={cn(
              "sticky top-0 grid after:absolute after:inset-x-0 after:bottom-0 after:h-px after:bg-border",
              frozen ? "z-40 after:z-20" : "z-10",
              surface
            )}
            role="row"
            style={{ gridTemplateColumns: template, minWidth }}
          >
            {selectable ? (
              <div
                className={cn("flex h-8 items-center pl-3", frozen && cn("sticky z-10", surface))}
                role="columnheader"
                style={{ left: frozenAt("select") }}
              >
                <Checkbox
                  aria-label="Select all rows"
                  checked={dataRows.length > 0 && selectedCount === dataRows.length}
                  disabled={dataRows.length === 0}
                  indeterminate={selectedCount > 0 && selectedCount < dataRows.length}
                  onCheckedChange={toggleAll}
                />
              </div>
            ) : null}
            {expandable ? (
              <div
                className={cn("h-8", frozen && cn("sticky z-10", surface))}
                role="columnheader"
                style={{ left: frozenAt("expand") }}
              >
                <span className="sr-only">Expand</span>
              </div>
            ) : null}
            {headerGroup.headers.map((header) => (
              <TableHeaderCell
                frozenLeft={frozenAt(header.column.id)}
                guest={guests.get(header.column.id)}
                header={header}
                key={header.id}
                render={Render}
                surface={surface}
              />
            ))}
          </div>
        ) : null}
        {rows.length === 0 ? (
          (empty ?? (
            <div className="px-3 py-8 text-center text-sm text-muted-foreground">
              Nothing to show.
            </div>
          ))
        ) : (
          <div
            className="relative isolate w-full"
            data-moving={moving ? "" : undefined}
            ref={hover.ref}
            role="rowgroup"
            style={{ height: virtualizer.getTotalSize(), minWidth }}
            {...hover.handlers}
          >
            <FluidHoverHighlight className="rounded-sm" hover={hover} inset={{ x: 4 }} />
            {frozen ? (
              // Columns slide under this layer. It carries its own copy of the
              // highlight, clipped at the edge, so the two read as one.
              <div
                aria-hidden="true"
                className={cn(
                  "pointer-events-none sticky left-0 z-20 h-full overflow-hidden border-r border-transparent transition-[border-color] duration-(--duration-fast) in-data-scrolled-x:border-border",
                  surface
                )}
                style={{ width: scroll?.frozenWidth }}
              >
                <FluidHoverHighlight className="rounded-sm" hover={hover} inset={{ x: 4 }} />
              </div>
            ) : null}
            {virtualizer.getVirtualItems().map((item) => {
              const row = rows[item.index]
              if (!row) return null
              const group = groups[item.index]
              if (group != null) {
                return (
                  <div
                    className={cn(
                      "absolute inset-x-0 flex items-end gap-2 px-3 pb-2 text-xs font-medium text-muted-foreground",
                      rowClassName?.(row)
                    )}
                    data-index={item.index}
                    key={row.id}
                    role="row"
                    style={{ height: item.size, top: item.start }}
                  >
                    <div className="flex min-w-0 flex-1 items-center gap-2" role={cellRole}>
                      {group}
                    </div>
                  </div>
                )
              }
              const divided = item.index > 0 && groups[item.index - 1] == null
              const isExpanded = Boolean(expanded[row.id])
              const isSelected = Boolean(selection?.[row.id])
              const isCurrent = row.id === tabStop
              const label = rowLabel?.(row.original) ?? `row ${item.index + 1}`
              const panelId = `${row.id}-panel`
              const tabIndex = isCurrent ? 0 : -1
              return [
                <div
                  aria-expanded={expandable ? isExpanded : undefined}
                  aria-rowindex={interactive ? item.index + (showHeader ? 2 : 1) : undefined}
                  aria-selected={selectable ? isSelected : undefined}
                  className={cn(
                    "absolute inset-x-0 grid",
                    divided &&
                      "before:pointer-events-none before:absolute before:inset-x-3 before:top-0 before:h-px before:bg-border/70 before:transition-opacity before:duration-150 data-fluid-hover-active:before:opacity-0 [[data-fluid-hover-active]+&]:before:opacity-0",
                    interactive &&
                      "outline-none aria-selected:bg-primary/6 data-open:bg-primary/6 motion-safe:in-data-moving:transition-[top] motion-safe:in-data-moving:duration-(--duration-standard) motion-safe:in-data-moving:ease-(--ease-standard) in-data-[focus-style=ring]:focus-visible:after:pointer-events-none in-data-[focus-style=ring]:focus-visible:after:absolute in-data-[focus-style=ring]:focus-visible:after:inset-x-1 in-data-[focus-style=ring]:focus-visible:after:inset-y-0 in-data-[focus-style=ring]:focus-visible:after:z-40 in-data-[focus-style=ring]:focus-visible:after:rounded-sm in-data-[focus-style=ring]:focus-visible:after:ring-2 in-data-[focus-style=ring]:focus-visible:after:ring-ring/50 in-data-[focus-style=ring]:focus-visible:after:ring-inset",
                    onRowOpen && "cursor-pointer",
                    rowClassName?.(row)
                  )}
                  data-divided={divided ? "" : undefined}
                  data-fluid-hover-item=""
                  data-index={item.index}
                  data-open={openRowId != null && openRowId === row.id ? "" : undefined}
                  data-row-id={row.id}
                  key={row.id}
                  onClick={
                    onRowOpen
                      ? (event) => {
                          const target = event.target as Element
                          // Menus opened from a cell bubble here through React.
                          if (!event.currentTarget.contains(target)) return
                          if (target.closest(controlSelector)) return
                          if (window.getSelection()?.isCollapsed === false) return
                          onRowOpen(row.original)
                        }
                      : undefined
                  }
                  onFocus={interactive ? () => setCurrentId(row.id) : undefined}
                  onKeyDown={
                    interactive ? (event) => onRowKeyDown(event, item.index) : undefined
                  }
                  role="row"
                  style={{
                    height: expandable ? estimateSize : item.size,
                    top: item.start,
                    gridTemplateColumns: template,
                  }}
                  tabIndex={interactive ? tabIndex : undefined}
                >
                  <TableRowContext.Provider value={interactive ? { tabIndex } : ROW_DEFAULT}>
                    {selectable ? (
                      <div
                        className={cn(
                          "flex h-9 cursor-default items-center pl-3",
                          frozen && cn("sticky z-30", selectedTint, frozenDivider)
                        )}
                        onClick={(event) => {
                          // The whole cell is the target, not only the box.
                          event.stopPropagation()
                          if ((event.target as Element).closest("[data-slot=checkbox]")) return
                          toggleSelected(row.id, event.shiftKey)
                        }}
                        onMouseDown={(event) => {
                          shiftHeld.current = event.shiftKey
                          if (event.shiftKey) event.preventDefault()
                        }}
                        role={cellRole}
                        style={{ left: frozenAt("select") }}
                      >
                        <Checkbox
                          aria-label={`Select ${label}`}
                          checked={isSelected}
                          onCheckedChange={() => {
                            toggleSelected(row.id, shiftHeld.current)
                            shiftHeld.current = false
                          }}
                          tabIndex={tabIndex}
                        />
                      </div>
                    ) : null}
                    {expandable ? (
                      <div
                        className={cn(
                          "flex h-9 items-center justify-center",
                          frozen && cn("sticky z-30", selectedTint, frozenDivider)
                        )}
                        role={cellRole}
                        style={{ left: frozenAt("expand") }}
                      >
                        <Button
                          aria-controls={isExpanded ? panelId : undefined}
                          aria-expanded={isExpanded}
                          aria-label={`${isExpanded ? "Collapse" : "Expand"} ${label}`}
                          className="aria-expanded:bg-transparent"
                          onClick={() => toggleExpanded(row.id)}
                          size="icon-xs"
                          tabIndex={tabIndex}
                          variant="ghost"
                        >
                          <ChevronRightIcon
                            className={cn(
                              "text-muted-foreground motion-safe:transition-transform motion-safe:duration-(--duration-fast)",
                              isExpanded && "rotate-90"
                            )}
                          />
                        </Button>
                      </div>
                    ) : null}
                    {row.getVisibleCells().map((cell) => (
                      <TableBodyCell
                        cell={cell}
                        frozenLeft={frozenAt(cell.column.id)}
                        guest={guests.get(cell.column.id)}
                        host={hosts.get(cell.column.id)}
                        key={cell.id}
                        render={Render}
                        role={cellRole}
                      />
                    ))}
                  </TableRowContext.Provider>
                </div>,
                renderExpanded && (isExpanded || closing[row.id]) ? (
                  <RowPanel
                    height={panelHeights[row.id] ?? 0}
                    id={panelId}
                    key={panelId}
                    onMeasure={(height) =>
                      setPanelHeights((current) =>
                        current[row.id] === height ? current : { ...current, [row.id]: height }
                      )
                    }
                    open={isExpanded}
                    surface={surface}
                    top={item.start + estimateSize}
                  >
                    {renderExpanded(row.original)}
                  </RowPanel>
                ) : null,
              ]
            })}
          </div>
        )}
      </div>
    </div>
  )
}
