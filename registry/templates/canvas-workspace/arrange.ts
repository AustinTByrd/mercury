export type Rect = { x: number; y: number; width: number; height: number }

export type Item = {
  id: string
  year: number
  subject: string
  /** The real size, in centimeters. */
  height: number
  width: number
  image: { width: number; height: number }
}

export type Arrangement = "year" | "subject" | "size"
export type Place = Rect & { id: string }
export type Heading = { text: string; x: number; y: number }

export type Board = {
  places: Place[]
  headings: Heading[]
  /** Everything on the board, centered on the canvas origin. */
  bounds: Rect
}

export type Direction = "up" | "down" | "left" | "right"

const COLUMN = 240
const GAP = 32
/** Room for the title and date under each work. */
const CAPTION = 56
const HEADING = 96
const GROUP_GAP = 160

/** Pixels for each real centimeter, when works hang at their true size. */
export const SCALE = 2
const SHELF = 3000
const SHELF_GAP = 72

/** Groups side by side, each one a few columns wide. */
function inGroups(groups: { text: string; items: Item[] }[]) {
  const places: Place[] = []
  const headings: Heading[] = []
  let left = 0
  for (const { text, items } of groups) {
    const columns = Math.max(1, Math.round(Math.sqrt(items.length)))
    const bottoms = Array.from({ length: columns }, () => HEADING)
    headings.push({ text, x: left, y: 0 })
    for (const item of items) {
      const column = bottoms.indexOf(Math.min(...bottoms))
      const height = Math.round((COLUMN * item.image.height) / item.image.width)
      places.push({
        id: item.id,
        x: left + column * (COLUMN + GAP),
        y: bottoms[column],
        width: COLUMN,
        height,
      })
      bottoms[column] += height + CAPTION + GAP
    }
    left += columns * (COLUMN + GAP) - GAP + GROUP_GAP
  }
  return { places, headings }
}

/** Tallest first, standing on shelves. */
function atTrueSize(items: Item[]) {
  const places: Place[] = []
  let shelf: Place[] = []
  let left = 0
  let top = 0
  const close = () => {
    const tallest = Math.max(0, ...shelf.map((place) => place.height))
    for (const place of shelf) place.y = top + tallest - place.height
    places.push(...shelf)
    top += tallest + CAPTION + SHELF_GAP
    shelf = []
    left = 0
  }
  for (const item of [...items].sort((a, b) => b.height - a.height)) {
    // The photo's shape rarely matches the measurements exactly, so keep the area.
    const ratio = item.image.width / item.image.height
    const width = Math.round(Math.sqrt(item.width * item.height * ratio) * SCALE)
    if (left > 0 && left + width > SHELF) close()
    shelf.push({ id: item.id, x: left, y: 0, width, height: Math.round(width / ratio) })
    left += width + SHELF_GAP
  }
  close()
  return { places, headings: [] }
}

function centered({ places, headings }: Omit<Board, "bounds">): Board {
  if (places.length === 0) {
    return { places, headings, bounds: { x: 0, y: 0, width: 0, height: 0 } }
  }
  const left = Math.min(...places.map((place) => place.x))
  const top = Math.min(...places.map((place) => place.y), ...headings.map((heading) => heading.y))
  const width = Math.max(...places.map((place) => place.x + place.width)) - left
  const height = Math.max(...places.map((place) => place.y + place.height + CAPTION)) - top
  const [dx, dy] = [Math.round(-left - width / 2), Math.round(-top - height / 2)]
  const move = <T extends { x: number; y: number }>(item: T) => ({
    ...item,
    x: item.x + dx,
    y: item.y + dy,
  })
  return {
    places: places.map(move),
    headings: headings.map(move),
    bounds: { x: left + dx, y: top + dy, width, height },
  }
}

export function arrange(
  items: Item[],
  by: Arrangement,
  subjects: readonly { value: string; label: string }[]
): Board {
  if (by === "size") return centered(atTrueSize(items))
  if (by === "subject") {
    const groups = subjects.map(({ value, label }) => ({
      text: label,
      items: items.filter((item) => item.subject === value),
    }))
    return centered(inGroups(groups.filter((group) => group.items.length > 0)))
  }
  const centuries = new Map<number, Item[]>()
  for (const item of [...items].sort((a, b) => a.year - b.year)) {
    const century = Math.floor(item.year / 100) * 100
    centuries.set(century, [...(centuries.get(century) ?? []), item])
  }
  return centered(
    inGroups([...centuries].map(([century, group]) => ({ text: `${century}s`, items: group })))
  )
}

/** The closest place in a direction, favoring the ones straight ahead. */
export function neighbor(places: Place[], from: Place, direction: Direction): Place | null {
  const across = direction === "left" || direction === "right"
  const sign = direction === "left" || direction === "up" ? -1 : 1
  const middle = (place: Place) => ({
    x: place.x + place.width / 2,
    y: place.y + place.height / 2,
  })
  const start = middle(from)
  let best: Place | null = null
  let bestCost = Infinity
  for (const place of places) {
    if (place.id === from.id) continue
    const { x, y } = middle(place)
    const ahead = (across ? x - start.x : y - start.y) * sign
    const aside = Math.abs(across ? y - start.y : x - start.x)
    if (ahead <= 1) continue
    const cost = ahead + aside * 2
    if (cost < bestCost) [best, bestCost] = [place, cost]
  }
  return best
}
