export type Rect = { x: number; y: number; width: number; height: number }

/** One place on the canvas. The same image has many. */
export type Tile = Rect & {
  key: string
  column: number
  /** Position in the column, counting from the first image. It can be negative. */
  row: number
  /** Which image it shows. */
  image: number
}

export type Direction = "up" | "down" | "left" | "right"

export type Layout = {
  tileAt: (column: number, row: number) => Tile
  tilesIn: (rect: Rect) => Tile[]
  neighbor: (tile: Tile, direction: Direction) => Tile
  /** The copy of an image closest to a point. */
  nearest: (image: number, point: { x: number; y: number }) => Tile
}

const mod = (value: number, by: number) => ((value % by) + by) % by

function commonDivisor(a: number, b: number): number {
  return b === 0 ? a : commonDivisor(b, a % b)
}

/**
 * How many images further along each column starts than the one before. Close to
 * the square root keeps copies far apart in both directions, and sharing no
 * factor with the count means every image gets a turn in every row.
 */
function strideFor(count: number) {
  let stride = Math.max(1, Math.round(Math.sqrt(count)))
  while (commonDivisor(stride, count) !== 1) stride += 1
  return stride
}

/**
 * Columns that repeat forever. All the images stacked make one strip, and every
 * column is that strip starting from a different image, so nothing is stored
 * and any part of the canvas can be worked out from its position.
 */
export function createLayout(
  images: readonly { width: number; height: number }[],
  { columnWidth = 280, gap = 16 }: { columnWidth?: number; gap?: number } = {}
): Layout {
  const count = images.length
  const heights = images.map((image) => Math.round((columnWidth * image.height) / image.width))
  const tops = [0]
  for (const height of heights) tops.push(tops[tops.length - 1] + height + gap)
  const lap = tops[count]
  const pitch = columnWidth + gap
  const stride = strideFor(count)

  /** Where an image starts on the strip, for any whole number. */
  const stripTop = (index: number) => Math.floor(index / count) * lap + tops[mod(index, count)]

  /** The last image that starts at or above a height on the strip. */
  const stripIndex = (y: number) => {
    const laps = Math.floor(y / lap)
    const rest = y - laps * lap
    let index = 0
    while (index + 1 < count && tops[index + 1] <= rest) index += 1
    return laps * count + index
  }

  // The uneven part stops the tops of the columns from lining up.
  const columnShift = (column: number) =>
    stripTop(column * stride) + Math.round(mod(column * 0.618, 1) * 240) + heights[0] / 2

  const tileAt = (column: number, row: number): Tile => {
    const index = column * stride + row
    const image = mod(index, count)
    return {
      key: `${column}:${row}`,
      column,
      row,
      image,
      x: column * pitch - columnWidth / 2,
      y: stripTop(index) - columnShift(column),
      width: columnWidth,
      height: heights[image],
    }
  }

  const rowAt = (column: number, y: number) =>
    stripIndex(y + columnShift(column)) - column * stride

  const closestInColumn = (column: number, y: number) => {
    const row = rowAt(column, y)
    const [above, below] = [tileAt(column, row), tileAt(column, row + 1)]
    const distance = (tile: Tile) => Math.abs(tile.y + tile.height / 2 - y)
    return distance(above) <= distance(below) ? above : below
  }

  return {
    tileAt,
    tilesIn: (rect) => {
      const tiles: Tile[] = []
      const first = Math.floor((rect.x + columnWidth / 2) / pitch)
      const last = Math.floor((rect.x + rect.width + columnWidth / 2) / pitch)
      for (let column = first; column <= last; column += 1) {
        for (let row = rowAt(column, rect.y); ; row += 1) {
          const tile = tileAt(column, row)
          if (tile.y > rect.y + rect.height) break
          tiles.push(tile)
        }
      }
      return tiles
    },
    neighbor: (tile, direction) => {
      if (direction === "up") return tileAt(tile.column, tile.row - 1)
      if (direction === "down") return tileAt(tile.column, tile.row + 1)
      const column = tile.column + (direction === "left" ? -1 : 1)
      return closestInColumn(column, tile.y + tile.height / 2)
    },
    nearest: (image, point) => {
      const middle = Math.round(point.x / pitch)
      const reach = Math.ceil(count / 2)
      let best = tileAt(middle, 0)
      let bestDistance = Infinity
      for (let column = middle - reach; column <= middle + reach; column += 1) {
        const first = mod(image - column * stride, count)
        const top = tileAt(column, first)
        const laps = Math.round((point.y - top.y - top.height / 2) / lap)
        const tile = tileAt(column, first + laps * count)
        const distance = Math.hypot(
          tile.x + tile.width / 2 - point.x,
          tile.y + tile.height / 2 - point.y
        )
        if (distance < bestDistance) [best, bestDistance] = [tile, distance]
      }
      return best
    },
  }
}
