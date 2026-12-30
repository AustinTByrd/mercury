import assert from "node:assert/strict"
import { readdirSync, readFileSync } from "node:fs"
import { createRequire } from "node:module"
import { dirname, join } from "node:path"
import { describe, it } from "node:test"
import { fileURLToPath } from "node:url"

import tsParser from "@typescript-eslint/parser"
import { ESLint, RuleTester } from "eslint"
import tailwind from "@tailwindcss/postcss"

import { libFiles, mercury } from "../registry/agent/guardrails/index.mjs"
import { findPhrase, phraseGroups } from "../registry/agent/guardrails/phrases.mjs"
import { rules } from "../registry/agent/guardrails/rules.mjs"

RuleTester.describe = describe
RuleTester.it = it

const root = join(dirname(fileURLToPath(import.meta.url)), "..")
// The shadcn rules read the theme and components of the project the file is in.
const filename = join(root, "app/guardrails-example.tsx")

const [guardrails] = mercury()
const parsing = {
  files: ["**/*.{ts,tsx}"],
  languageOptions: {
    parser: tsParser,
    parserOptions: { ecmaFeatures: { jsx: true } },
  },
  // Here the components resolve to registry/ui instead of components/ui.
  settings: { shadcn: { componentImports: ["^@/components/ui/"] } },
}
const tester = new RuleTester({
  languageOptions: parsing.languageOptions,
  settings: parsing.settings,
})

const ruleFor = (id) => {
  const [namespace, name] = id.split("/")
  return guardrails.plugins[namespace].rules[name]
}
const optionsFor = (id) => [guardrails.rules[id]].flat().slice(1)
const source = (rule, example) => [rule.setup, example].filter(Boolean).join("\n")

// Extra cases. The first in each rule comes from rules.mjs.
const more = {
  "shadcn/no-arbitrary-values": {
    valid: [
      `<div className="w-[320px] transition-[opacity,transform]" />`,
      `<div className="grid grid-cols-[1fr_auto] -top-[3px] md:max-w-[42rem]" />`,
      `<div className="rounded-[inherit] [--avatar-size:40px]" />`,
      `<div className="pb-[max(1rem,env(safe-area-inset-bottom))]" />`,
    ],
    invalid: [`<p className="text-[13px]" />`, `<p className="mt-[13px]" />`, `<div className="rounded-[10px]" />`],
  },
  "shadcn/no-restyle": {
    valid: [
      `import { Button } from "@/components/ui/button"; <Button className="mt-4 w-full" />`,
      `import { CardContent } from "@/components/ui/card"; <CardContent className="gap-3 p-6" />`,
      `import { CardTitle } from "@/components/ui/card"; <CardTitle className="truncate" />`,
      `import { Image } from "@/components/ui/image"; <Image className="rounded-xl" />`,
    ],
    invalid: [
      `import { Button } from "@/components/ui/button"; <Button className="p-4" />`,
      `import { CardTitle } from "@/components/ui/card"; <CardTitle className="font-bold" />`,
      `import { CardContent } from "@/components/ui/card"; <CardContent className="bg-muted" />`,
    ],
  },
  "mercury/semantic-colors": {
    valid: [
      `<div className="bg-black/40" />`,
      `<a href="#abc">Plans</a>`,
      `<svg><path fill="url(#fade)" stroke="currentColor" /></svg>`,
      `<div style={{ color: "var(--chart-1)" }} />`,
      `const viewport = { themeColor: "#f5f2eb" }`,
      `<div className="shadow-[0_1px_2px_rgb(0_0_0/10%)]" />`,
    ],
    invalid: [
      `<div className="dark:text-[rgb(20_20_20)]" />`,
      `<div className={cn("bg-white", className)} />`,
      `<path fill="#2563eb" />`,
      `<div style={{ backgroundColor: "#fff" }} />`,
      `<div style={{ color: active ? "oklch(0.7 0.1 200)" : undefined }} />`,
    ],
  },
  "mercury/no-emphasis": {
    valid: [
      `<p>Paid by Ada <span className="text-muted-foreground">on Friday</span></p>`,
      `<p>Paid by <span className="text-sm">Ada</span></p>`,
      `<div><span className="text-destructive">Payment failed</span></div>`,
      `<Label>Email <span className="text-destructive">*</span></Label>`,
      `<p>Read the <a className="text-primary" href="/docs">docs</a></p>`,
      `<i className="icon-plus" />`,
      `<p className="not-italic">Ada</p>`,
    ],
    invalid: [
      `<p>Plan it <em>together</em></p>`,
      `<p className="text-lg italic">Plan the week</p>`,
      `<h1 className="bg-clip-text">Plan the week</h1>`,
      `<h1>Plan the <span className={cn("text-chart-2")}>{word}</span></h1>`,
      `<p style={{ fontStyle: "italic" }}>Plan the week</p>`,
    ],
  },
  "mercury/no-bold": {
    valid: [`<p className="font-medium">Ada</p>`, `<p style={{ fontWeight: 500 }}>Ada</p>`],
    invalid: [
      `<p>Total <strong>$204</strong></p>`,
      `<p className="md:font-semibold">Total</p>`,
      `<p style={{ fontWeight: 700 }}>Total</p>`,
    ],
  },
  "mercury/no-all-caps": {
    valid: [`<p className="normal-case">Status</p>`, `<p>API</p>`],
    invalid: [`<p style={{ textTransform: "uppercase" }}>Status</p>`],
  },
  "mercury/no-eyebrow": {
    valid: [
      `<div><p className="text-sm">{date}</p><h1>Release notes</h1></div>`,
      `<div><p className="text-sm">Your trial ends on Friday.</p><h2>Plans</h2></div>`,
      `<div><h2>Plan the week</h2><p className="text-sm">Features</p></div>`,
      `<div><p>Features</p><h4>Plan the week</h4></div>`,
      `<CardHeader><Badge>Synced</Badge><CardTitle>Orders</CardTitle></CardHeader>`,
    ],
    invalid: [
      `<div><Badge>New</Badge><h1>Plan the week</h1></div>`,
      `<CardHeader><span className="tracking-wide">Pricing</span><CardTitle>Plans</CardTitle></CardHeader>`,
      `<Section eyebrow="Features" />`,
    ],
  },
  "mercury/no-boxed-icons": {
    valid: [
      `<Button size="icon"><PlusIcon /></Button>`,
      `<div className="flex size-8 items-center"><PlusIcon /></div>`,
      `<div className="rounded-lg bg-muted p-2"><PlusIcon />Add a row</div>`,
      `<div className="rounded-none border"><PlusIcon /></div>`,
    ],
    invalid: [
      `<div className="size-10 rounded-full border"><feature.icon /></div>`,
      `<span className={cn("rounded-xl bg-primary/10", tone)}>{icon}</span>`,
      `<Elevated className="rounded-xl p-3"><Icon /></Elevated>`,
    ],
  },
  "mercury/no-decorative-pills": {
    valid: [
      `<Badge>Paid</Badge>`,
      `<button className="rounded-full px-3">Filter</button>`,
      `<div className="rounded-full p-1"><Button>Day</Button><Button>Week</Button></div>`,
      `<div className="h-2 rounded-full bg-muted" />`,
      `<span className="size-6 rounded-full bg-muted">{initials}</span>`,
    ],
    invalid: [
      `<div className="rounded-full border px-3 py-1"><SparklesIcon /> New in 2.0</div>`,
      `<span className="rounded-full px-2">{tag}</span>`,
    ],
  },
  "mercury/floating-shadows": {
    valid: [
      `<div className="absolute right-4 shadow-lg" />`,
      `<div className={cn("fixed inset-0", "shadow-lg")} />`,
      `<div className="shadow-none" />`,
    ],
    invalid: [
      `<div className="hover:shadow-md" />`,
      `<div className="shadow-surface-2" />`,
      `<img className="drop-shadow-xl" />`,
    ],
  },
  "mercury/short-motion": {
    valid: [
      `<div className="duration-200" />`,
      `<motion.div transition={{ duration: 0.2 }} />`,
      `<motion.div transition={{ duration: 2, repeat: Infinity }} />`,
      `<div style={{ animation: "spin 1s linear infinite" }} />`,
      `toast("Saved", { duration: 4000 })`,
      `const track = { duration: 214 }`,
    ],
    invalid: [
      `<div className="duration-300" />`,
      `<div className="duration-[0.5s]" />`,
      `<div className="duration-(--duration-considered)" />`,
      `<motion.div transition={{ duration: 0.6 }} />`,
      `const fade = { show: { opacity: 1, transition: { duration: 0.5 } } }`,
      `element.animate(frames, { duration: 600 })`,
      `<div style={{ transition: "opacity 0.4s ease" }} />`,
    ],
  },
  "mercury/fits-mobile": {
    valid: [
      `<div className="w-80" />`,
      `<div className="md:w-[640px]" />`,
      `<div className="w-[640px] max-w-full" />`,
      `<table className="min-w-[640px]" />`,
    ],
    invalid: [`<div className="w-120" />`, `<div className="w-[40rem]" />`],
  },
  "mercury/keyboard-click": {
    valid: [
      `<Card onClick={open} />`,
      `<div onClick={(event) => event.stopPropagation()} />`,
      `<div onClick={open} onKeyDown={onKey} role="button" tabIndex={0} />`,
      `<motion.div onClick={open} />`,
    ],
    invalid: [`<li onClick={() => select(row)}>Ada</li>`, `<tr onClick={open} />`],
  },
  "mercury/icon-set": {
    valid: [
      `import { MotionIcon } from "./icons"`,
      { code: `import { Plus } from "lucide-react"`, options: ["lucide"] },
    ],
    invalid: [
      `import { FaPlus } from "react-icons/fa"`,
      { code: `import { PlusIcon } from "@heroicons/react/16/solid"`, options: ["lucide"] },
    ],
  },
  "mercury/gap-spacing": {
    valid: [`<div className="flex -space-x-2" />`, `const note = "space-y-4"`],
    invalid: [
      `<div className={cn("md:space-x-2", className)} />`,
      "<div className={`space-y-4 ${tone}`} />",
      `cva("space-y-1", { variants: {} })`,
    ],
  },
  "mercury/size-shorthand": {
    valid: [
      `<div className="h-8 w-10" />`,
      `<div className="h-screen w-screen" />`,
      `<div className="w-8 md:h-8" />`,
      `<div className="max-w-8 h-8" />`,
      `const size = "h-8 w-8"`,
    ],
    invalid: [
      {
        code: `<div className={cn("flex md:w-full md:h-full p-2", tone)} />`,
        output: `<div className={cn("flex md:size-full p-2", tone)} />`,
      },
      {
        code: "<div className={`${tone} w-4 h-4`} />",
        output: "<div className={`${tone} size-4`} />",
      },
      {
        code: `<div className="h-[3px] w-[3px]" />`,
        output: `<div className="size-[3px]" />`,
      },
    ],
  },
  "mercury/icon-button-name": {
    valid: [
      `<Button><PlusIcon />New project</Button>`,
      `<Button size="icon" {...props}><PlusIcon /></Button>`,
      `<Button size="icon"><PlusIcon /><span className="sr-only">Add</span></Button>`,
      `<Button size="icon">{label}</Button>`,
      `<Button />`,
      `<TooltipTrigger render={<Button aria-label="Undo" size="icon" />}><UndoIcon /></TooltipTrigger>`,
      `<Close aria-label="Close" render={<Button size="icon" />}><XMarkIcon /></Close>`,
    ],
    invalid: [
      `<Button><PlusIcon /></Button>`,
      `<Button size="icon-sm">{dark ? <SunIcon /> : <MoonIcon />}</Button>`,
      `<ToggleButton size="icon" value="bold"><BoldIcon /></ToggleButton>`,
      `<Close render={<Button size="icon" />}><XMarkIcon /></Close>`,
    ],
  },
  "mercury/no-native-controls": {
    valid: [
      `import { confirm } from "./dialogs"; confirm("Delete this project?")`,
      `function Row({ confirm }) { return <Button onClick={() => confirm()} /> }`,
      `dialog.confirm("Delete this project?")`,
    ],
    invalid: [
      `alert("Saved")`,
      `if (window.confirm("Delete this project?")) remove()`,
    ],
  },
  "mercury/sentence-case": {
    valid: [
      `<Button>Continue with Google</Button>`,
      `<Label>API key</Label>`,
      `<Button>Open GitHub</Button>`,
      `<h2>Press Enter to send</h2>`,
      `<p>Ada Moreau</p>`,
      `<Button>Saved. Undo</Button>`,
      { code: `<h1>Welcome to Acme Cloud</h1>`, options: [["Acme Cloud"]] },
      { code: `<h1>Acme Cloud’s status</h1>`, options: [["Acme Cloud"]] },
      `<p>Mary Anne Smith</p>`,
      `<p>adds a Spinner and</p>`,
      `<Label>8, 16, 24, 32</Label>`,
      `const book = { title: "Jane Eyre", author: "Charlotte Brontë" }`,
      `const person = { name: "Ada Moreau" }`,
    ],
    invalid: [
      `<h2>Team Members</h2>`,
      `<p>Plan Your Whole Week Together</p>`,
      `const nav = [{ title: "Team Members", href: "/team" }]`,
      `<Input label="Email Address" />`,
      `<Button><span>Terms of Service</span></Button>`,
      `<TabsTrigger>TEAM SETTINGS</TabsTrigger>`,
      `<Button>{"Invite People"}</Button>`,
      `<Button aria-label={open ? "Close sidebar" : "Open Sidebar"} />`,
      `<Button>{pending ? "Saving" : "Save Changes"}</Button>`,
    ],
  },
  "mercury/name-the-action": {
    valid: [
      `<Button>Submit expense</Button>`,
      `<p>Here</p>`,
      `<Button>Submit {count}</Button>`,
      `<Button>{pending ? "Sending" : "Send invite"}</Button>`,
    ],
    invalid: [
      `<a href="/docs">Click here</a>`,
      `<DialogClose>OK</DialogClose>`,
      `<Link href="/docs">here</Link>`,
      `<Button aria-label="Submit" size="icon"><ArrowIcon /></Button>`,
    ],
  },
  "mercury/useful-errors": {
    valid: [
      `<ErrorState title="Something went wrong" description="The export timed out. Try a shorter range." />`,
      `toast.error("Something went wrong", { description: "The export timed out." })`,
      `toast.add({ title: "Something went wrong", description: "The export timed out." })`,
      `<p>Something went wrong with invoice 204, so it was not sent.</p>`,
    ],
    invalid: [
      `<p>Oops! We couldn't save that.</p>`,
      `<p>Something went wrong. Please try again later.</p>`,
      `toast.error("Something went wrong")`,
      `<Alert description="An unexpected error occurred." title="Export failed" />`,
      `toast.add({ title: "Something went wrong" })`,
    ],
  },
  "mercury/no-slop": {
    valid: [
      `<Button>Unlock account</Button>`,
      `<p>Unlock your account to continue</p>`,
      `<p>Elevated surfaces lift two steps</p>`,
      `const mode = "seamless"`,
      `<p>This link isn’t valid. It’s expired.</p>`,
      `<p>Not just yet. The export is still running.</p>`,
      `<p>You don’t need a card to start a trial.</p>`,
      `<p>Navigate to Settings, then Members.</p>`,
      `<p>Make sure your address is right.</p>`,
      `<p>Start your trial</p>`,
      `<Button>Stop recording</Button>`,
      `<p>No results. Try another name.</p>`,
    ],
    invalid: [
      `<h1>Unlock your potential</h1>`,
      `<EmptyState description="Import contacts effortlessly" title="No contacts" />`,
      `const features = [{ title: "Reports", description: "Streamline your month" }]`,
      `<p>It’s not just a calendar, it’s a command center.</p>`,
    ],
  },
  "mercury/no-emoji-icons": {
    valid: [
      `<p>Thanks for the help 🎉 see you Monday</p>`,
      `<Button>Copied ✓</Button>`,
      `<Button>Acme™</Button>`,
      `<span>204</span>`,
    ],
    invalid: [
      `<span>🔒</span>`,
      `<h2>Notifications 🔔</h2>`,
      `<Empty icon="📭" title="No messages" />`,
      `<Button>❤️ Save</Button>`,
      `<span>👩‍💻</span>`,
    ],
  },
}

for (const rule of rules) {
  const implementation = ruleFor(rule.id)
  const options = optionsFor(rule.id)
  const fixable = rule.id.startsWith("mercury/") && implementation.meta.fixable
  const cases = more[rule.id] ?? {}
  const toCase = (entry) => ({
    filename,
    options,
    ...(typeof entry === "string" ? { code: entry } : entry),
  })

  tester.run(rule.id, implementation, {
    valid: [source(rule, rule.good), ...(cases.valid ?? [])].map(toCase),
    invalid: [
      // A fixable rule has to turn its bad example into its good one.
      {
        code: source(rule, rule.bad),
        ...(fixable ? { output: source(rule, rule.good) } : {}),
      },
      ...(cases.invalid ?? []),
    ].map((entry) => ({ errors: 1, ...toCase(entry) })),
  })
}

describe("the whole config", () => {
  const eslint = new ESLint({
    cwd: root,
    overrideConfigFile: true,
    overrideConfig: [parsing, ...mercury()],
  })
  const lint = async (code) => {
    const [result] = await eslint.lintText(code, { filePath: filename })
    return result.messages
  }

  for (const rule of rules) {
    it(`${rule.id}: only the bad example is reported`, async () => {
      const bad = await lint(source(rule, rule.bad))
      const good = await lint(source(rule, rule.good))
      assert.deepEqual(good, [])
      assert.deepEqual([...new Set(bad.map((message) => message.ruleId))], [rule.id])
      assert.equal(bad[0].severity, rule.severity === "error" ? 2 : 1)
      assert.doesNotMatch(bad[0].message, /\{\{/, "a placeholder was left unfilled")
    })
  }

  it("passes the pages the starter ships", async () => {
    for (const [file, path] of [
      ["starter-page.tsx", "app/page.tsx"],
      ["starter-layout.tsx", "app/layout.tsx"],
      ["starter-providers.tsx", "components/providers.tsx"],
    ]) {
      const code = readFileSync(join(root, "registry/base", file), "utf8")
      const [result] = await eslint.lintText(code, { filePath: join(root, path) })
      assert.deepEqual(result.messages, [], file)
    }
  })

  it("lets component source style itself and keep its icons", async () => {
    const [result] = await eslint.lintText(
      `import { Loader2Icon } from "lucide-react"; <div className="rounded-[2px] p-[13px]" />`,
      { filePath: join(root, "components/ui/example.tsx") },
    )
    assert.deepEqual(result.messages, [])
  })
})

describe("the phrase list", () => {
  for (const { title, phrases } of phraseGroups) {
    it(`${title}: every example is caught by its own pattern`, () => {
      for (const [example, pattern] of phrases) assert.match(example, pattern)
    })
  }

  it("reports the words as written, with curly apostrophes", () => {
    assert.equal(findPhrase("Here’s the thing: it is late")?.phrase, "Here’s the thing")
  })
})

describe("the rule list", () => {
  it("covers every rule the plugin defines", () => {
    const listed = rules
      .filter((rule) => rule.id.startsWith("mercury/"))
      .map((rule) => rule.id.slice("mercury/".length))
    assert.deepEqual(
      listed.toSorted(),
      Object.keys(guardrails.plugins.mercury.rules).toSorted(),
    )
  })

  it("starts every title with Always or Never", () => {
    for (const rule of rules) assert.match(rule.title, /^(Always|Never) /)
  })

  it("exempts every file in registry/lib", () => {
    const files = readdirSync(join(root, "registry/lib")).filter((file) =>
      /\.tsx?$/.test(file),
    )
    assert.deepEqual(libFiles.toSorted(), files.toSorted())
  })
})

describe("the installed files", () => {
  // Tailwind scans every file in an app, these included, and reads class names
  // out of comments and strings. One it cannot turn into valid CSS stops the build.
  it("give Tailwind only classes that compile", async () => {
    const fromTailwind = createRequire(import.meta.resolve("@tailwindcss/postcss"))
    const { transform } = createRequire(
      fromTailwind.resolve("@tailwindcss/node"),
    )("lightningcss")

    const postcss = fromTailwind("postcss")

    const { css } = await postcss([tailwind({ optimize: false })]).process(
      `@import "tailwindcss" source(none);
       @source "../registry/agent/guardrails";`,
      { from: join(root, "app/guardrails-example.css") },
    )
    assert.match(css, /\.gap-/, "the files were not scanned")
    assert.doesNotThrow(() =>
      transform({ filename: "guardrails.css", code: Buffer.from(css) }),
    )
  })
})
