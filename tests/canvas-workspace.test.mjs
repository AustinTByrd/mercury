import assert from "node:assert/strict"
import { describe, it } from "node:test"

import { arrange, neighbor } from "../registry/templates/canvas-workspace/arrange.ts"

const SUBJECTS = [
  { value: "a", label: "First" },
  { value: "b", label: "Second" },
  { value: "c", label: "Unused" },
]
const items = Array.from({ length: 30 }, (_, i) => ({
  id: `item-${i}`,
  year: 1450 + ((i * 97) % 470),
  subject: i % 3 ? "a" : "b",
  height: 30 + ((i * 53) % 400),
  width: 30 + ((i * 31) % 700),
  image: { width: 1000, height: 500 + ((i * 371) % 1000) },
}))

const overlaps = (a, b) =>
  a.x < b.x + b.width && b.x < a.x + a.width && a.y < b.y + b.height && b.y < a.y + a.height

describe("canvas workspace board", () => {
  for (const by of ["year", "subject", "size"]) {
    it(`places everything once, without overlaps, by ${by}`, () => {
      const { places, bounds } = arrange(items, by, SUBJECTS)
      assert.equal(new Set(places.map((place) => place.id)).size, items.length)
      places.forEach((a, i) => {
        for (const b of places.slice(i + 1)) assert.ok(!overlaps(a, b), `${a.id} and ${b.id}`)
        assert.ok(a.x >= bounds.x && a.x + a.width <= bounds.x + bounds.width)
        assert.ok(a.y >= bounds.y && a.y + a.height <= bounds.y + bounds.height)
      })
      assert.ok(Math.abs(bounds.x + bounds.width / 2) <= 1)
      assert.ok(Math.abs(bounds.y + bounds.height / 2) <= 1)
    })

    it(`reaches everything with the arrow keys by ${by}`, () => {
      const { places } = arrange(items, by, SUBJECTS)
      const seen = new Set([places[0].id])
      const queue = [places[0]]
      while (queue.length > 0) {
        const from = queue.pop()
        for (const direction of ["up", "down", "left", "right"]) {
          const next = neighbor(places, from, direction)
          if (!next || seen.has(next.id)) continue
          seen.add(next.id)
          queue.push(next)
        }
      }
      assert.equal(seen.size, items.length)
    })
  }

  it("leaves out empty groups and keeps centuries in order", () => {
    assert.deepEqual(
      arrange(items, "subject", SUBJECTS).headings.map((heading) => heading.text),
      ["First", "Second"]
    )
    const centuries = arrange(items, "year", SUBJECTS).headings.map((heading) => heading.text)
    assert.deepEqual(centuries, [...centuries].sort())
  })

  it("keeps real sizes in proportion", () => {
    const { places } = arrange(items, "size", SUBJECTS)
    for (const place of places) {
      const item = items.find(({ id }) => id === place.id)
      const ratio = (place.width * place.height) / (item.width * item.height)
      assert.ok(Math.abs(ratio - 4) < 0.15, `${place.id} is ${ratio}`)
    }
  })

  it("handles an empty board", () => {
    for (const by of ["year", "subject", "size"]) {
      assert.deepEqual(arrange([], by, SUBJECTS).places, [])
    }
  })
})
