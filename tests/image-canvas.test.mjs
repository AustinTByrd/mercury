import assert from "node:assert/strict"
import { describe, it } from "node:test"

import { createLayout } from "../registry/templates/image-canvas/layout.ts"

const sizes = (count) =>
  Array.from({ length: count }, (_, i) => ({ width: 1000, height: 600 + ((i * 371) % 900) }))
const screen = (x, y) => ({ x, y, width: 1600, height: 1000 })

describe("image canvas layout", () => {
  for (const count of [1, 2, 3, 7, 24, 100]) {
    it(`fills the view anywhere with ${count} images`, () => {
      const layout = createLayout(sizes(count))
      for (const [x, y] of [[0, 0], [-800, -500], [98765, -43210], [-1e6, 1e6]]) {
        const rect = screen(x, y)
        const tiles = layout.tilesIn(rect)
        assert.equal(new Set(tiles.map((tile) => tile.key)).size, tiles.length)
        const columns = Map.groupBy(tiles, (tile) => tile.column)
        assert.ok(columns.size >= 5)
        for (const column of columns.values()) {
          assert.ok(column[0].y <= rect.y, "starts above the view")
          const last = column.at(-1)
          assert.ok(last.y + last.height + 16 >= rect.y + rect.height, "ends below the view")
          column.slice(1).forEach((tile, i) => {
            assert.equal(Math.round(tile.y - column[i].y - column[i].height), 16)
          })
        }
      }
    })
  }

  it("keeps copies of an image off the same screen", () => {
    const layout = createLayout(sizes(24))
    for (let i = 0; i < 200; i += 1) {
      const tiles = layout.tilesIn({ x: i * 777, y: i * -913, width: 1000, height: 600 })
      assert.equal(new Set(tiles.map((tile) => tile.image)).size, tiles.length)
    }
  })

  it("comes back when you go somewhere and return", () => {
    const layout = createLayout(sizes(24))
    const start = layout.tileAt(-3, -40)
    assert.equal(layout.neighbor(layout.neighbor(start, "down"), "up").key, start.key)
    assert.equal(layout.neighbor(start, "right").column, -2)
  })

  it("finds the nearest copy of every image", () => {
    const layout = createLayout(sizes(24))
    const point = { x: 12345, y: -6789 }
    const around = layout.tilesIn({ x: point.x - 3000, y: point.y - 3000, width: 6000, height: 6000 })
    const distance = (tile) =>
      Math.hypot(tile.x + tile.width / 2 - point.x, tile.y + tile.height / 2 - point.y)
    for (let image = 0; image < 24; image += 1) {
      const tile = layout.nearest(image, point)
      assert.equal(tile.image, image)
      const best = Math.min(...around.filter((t) => t.image === image).map(distance))
      assert.ok(distance(tile) <= best + 0.001)
    }
  })
})
