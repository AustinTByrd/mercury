import assert from "node:assert/strict"
import { readFileSync } from "node:fs"
import { test } from "node:test"

const { items } = JSON.parse(
  readFileSync(new URL("../registry/base/registry.json", import.meta.url), "utf8")
)

for (const name of ["base", "starter", "setup"]) {
  const item = items.find((entry) => entry.name === name)

  test(`${name} uses the font variables its layout defines`, () => {
    // shadcn's font item writes `--font-sans: var(--font-sans)`, which points
    // at itself unless the layout names its font variable `--font-sans`.
    assert.ok(!item.registryDependencies.includes("font-geist"))
    assert.match(item.cssVars.theme["font-sans"], /^var\(--font-geist-sans, /)
    assert.match(item.cssVars.theme["font-mono"], /^var\(--font-geist-mono, /)
  })
}

test("setup only supplies a default, so an app keeps its own font", () => {
  const setup = items.find((entry) => entry.name === "setup")
  assert.match(
    setup.css["@layer base"][":root"]["--font-sans"],
    /^var\(--font-geist-sans, /
  )
})
