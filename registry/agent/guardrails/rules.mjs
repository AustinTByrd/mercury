// @mercury 0.3.0
// The rule list. The ESLint config, the tests, and the docs page all read it.
// Stock phrases are in ./phrases.mjs.

/**
 * @typedef {object} GuardrailRule
 * @property {string} id ESLint rule id.
 * @property {"design" | "convention" | "copy"} group
 * @property {"error" | "warn"} severity
 * @property {string} title Starts with Always or Never.
 * @property {string} reason Why it holds on every page.
 * @property {string} message What the linter prints. Names the fix.
 * @property {string} bad
 * @property {string} good
 * @property {string} [setup] Imports the examples need.
 */

/**
 * What a linter cannot see. Look at every changed page in a browser.
 * @type {{ title: string, how: string }[]}
 */
export const browserChecks = [
  {
    title: "Always check 390px",
    how: "Set the viewport to 390px wide. Nothing scrolls sideways, gets cut off, or overlaps, and every control is easy to tap.",
  },
  {
    title: "Always check dark mode",
    how: "Switch the theme. Text stays readable, borders and icons stay visible, and no surface keeps its light color.",
  },
  {
    title: "Always check the keyboard",
    how: "Put the mouse down. Tab reaches every control in reading order, focus is always visible, Enter and Space work, and Escape closes what opened.",
  },
]

/** @type {GuardrailRule[]} */
export const rules = [
  {
    id: "shadcn/no-raw-colors",
    group: "design",
    severity: "error",
    title: "Always use theme colors",
    reason:
      "A palette color stays put when the theme changes. A token follows light, dark, and your accent.",
    message:
      'Use a theme color instead of "{{className}}", such as {{suggestions|foreground, muted-foreground, primary, or destructive}}. Tokens are in {{file}}.',
    bad: `<p className="text-blue-500">Synced today</p>`,
    good: `<p className="text-muted-foreground">Synced today</p>`,
  },
  {
    id: "mercury/semantic-colors",
    group: "design",
    severity: "error",
    title: "Always use semantic tokens, never hex",
    reason:
      "A hex value looks right in one theme and breaks in the other. So do white and black.",
    message:
      'Use a semantic token instead of "{{color}}", such as background, foreground, muted-foreground, or primary. A fixed color does not follow dark mode. Over a photo, keep it and disable this line with that reason.',
    bad: `<div className="bg-[#f5f2eb]">{rows}</div>`,
    good: `<div className="bg-background">{rows}</div>`,
  },
  {
    id: "shadcn/no-arbitrary-values",
    group: "design",
    severity: "error",
    title: "Always use the type, space, and radius scales",
    reason:
      "13px next to 12px reads as a mistake. The scale keeps the same few distances on every page.",
    message:
      'Use a scale step instead of "{{className}}", such as {{suggestions|text-sm, p-3, or rounded-lg}}.',
    bad: `<ul className="flex flex-col gap-[5px]">{members}</ul>`,
    good: `<ul className="flex flex-col gap-3">{members}</ul>`,
  },
  {
    id: "shadcn/no-restyle",
    group: "design",
    severity: "error",
    title: "Never restyle a component from the outside",
    reason:
      "A one-off class forks the component on that page, and the next change to the component misses it.",
    message:
      '<{{component}}> owns its {{category}}, so "{{className}}" is not allowed. Use a variant ({{variants|none defined}}) or its size prop. Classes that place it, such as margin and width, are fine.',
    setup: `import { Button } from "@/components/ui/button"`,
    bad: `<Button className="bg-destructive">Delete</Button>`,
    good: `<Button variant="destructive">Delete</Button>`,
  },
  {
    id: "mercury/no-emphasis",
    group: "design",
    severity: "error",
    title: "Never style words for emphasis",
    reason:
      "Italic or colored words ask to be read first. When every sentence has one, none of them are.",
    message:
      "Drop {{what}}. Let the wording and the order carry the weight.",
    bad: `<p>Plan the week <span className="text-primary">together</span></p>`,
    good: `<p>Plan the week together</p>`,
  },
  {
    id: "mercury/no-bold",
    group: "design",
    severity: "error",
    title: "Never use bold",
    reason:
      "Size and position already say what comes first. Bold on top of them makes the page shout.",
    message:
      "Drop {{what}}. Use size and order to show what matters, or font-medium for a title or label.",
    bad: `<h2 className="text-xl font-bold">Team members</h2>`,
    good: `<h2 className="text-xl font-medium">Team members</h2>`,
  },
  {
    id: "mercury/no-all-caps",
    group: "design",
    severity: "error",
    title: "Never set text in all caps",
    reason:
      "Capitals take away the word shapes people read by, and turn short labels into decoration.",
    message:
      "Drop {{what}} and write the label in sentence case.",
    bad: `<th className="text-xs uppercase">Status</th>`,
    good: `<th className="text-xs">Status</th>`,
  },
  {
    id: "mercury/no-eyebrow",
    group: "design",
    severity: "error",
    title: "Never put an eyebrow label above a heading",
    reason:
      "The small label repeats what the heading is about to say, and pushes the heading down.",
    message:
      'Remove "{{text}}" from above the heading. If the heading is unclear without it, rewrite the heading.',
    bad: `<div><p className="text-sm">Features</p><h2>Plan the week</h2></div>`,
    good: `<div><h2>Plan the week</h2></div>`,
  },
  {
    id: "mercury/no-boxed-icons",
    group: "design",
    severity: "warn",
    title: "Never put an icon in a rounded box for decoration",
    reason:
      "The tile adds weight without meaning, and a row of them is the most familiar sign of a generated page.",
    message:
      "Drop the box around this icon and set the icon on its own. If the icon says nothing the text does not, drop it too.",
    bad: `<div className="rounded-lg bg-muted p-2"><CalendarIcon /></div>`,
    good: `<CalendarIcon className="size-5" />`,
  },
  {
    id: "mercury/no-decorative-pills",
    group: "design",
    severity: "warn",
    title: "Never use a pill as decoration",
    reason:
      "A pill means status, a category, or a choice. As decoration it looks like a button that does nothing.",
    message:
      "Use plain text here. If it is a real status or category, use Badge.",
    bad: `<span className="rounded-full bg-muted px-3 py-1">Built for teams</span>`,
    good: `<p>Built for teams</p>`,
  },
  {
    id: "mercury/floating-shadows",
    group: "design",
    severity: "error",
    title: "Always keep shadows for things that float",
    reason:
      "A shadow says one thing sits above another. On a flat section it says something untrue.",
    message:
      'Remove "{{className}}". Menus, dialogs, and toasts bring their own shadow. Separate flat content with space or a border, and wrap a custom floating panel in Elevated.',
    bad: `<section className="rounded-xl p-6 shadow-lg">{rows}</section>`,
    good: `<section className="rounded-xl border p-6">{rows}</section>`,
  },
  {
    id: "mercury/short-motion",
    group: "design",
    severity: "error",
    title: "Always keep motion under 300ms",
    reason:
      "Past 300ms people are waiting for the interface. The motion tokens stay under it.",
    message:
      "{{found}} is too slow. Keep motion under 300ms, such as duration-(--duration-standard) at 240ms.",
    bad: `<div className="transition-opacity duration-500" />`,
    good: `<div className="transition-opacity duration-(--duration-standard)" />`,
  },
  {
    id: "mercury/fits-mobile",
    group: "design",
    severity: "error",
    title: "Always let wide content shrink",
    reason:
      "A phone is 390px wide. A fixed width past that makes the whole page scroll sideways.",
    message:
      '"{{className}}" is wider than a 390px phone. Use "{{replacement}}".',
    bad: `<div className="w-[640px]">{chart}</div>`,
    good: `<div className="w-full max-w-[640px]">{chart}</div>`,
  },
  {
    id: "shadcn/no-unknown-classes",
    group: "design",
    severity: "warn",
    title: "Never use a class Tailwind cannot generate",
    reason: "It looks right in the code and does nothing on the page.",
    message:
      'Tailwind generates no CSS for "{{className}}". Use {{suggestions|a class it knows}} or remove it.',
    bad: `<div className="flex flex-cols">{rows}</div>`,
    good: `<div className="flex flex-col">{rows}</div>`,
  },
  {
    id: "mercury/icon-set",
    group: "convention",
    severity: "error",
    title: "Always use one icon set",
    reason:
      "Two sets draw the same arrow with different strokes. Stay with the one the components use.",
    message:
      'Import icons from {{allowed}}, not "{{source}}". The components already use that set.',
    bad: `import { Plus } from "lucide-react"`,
    good: `import { PlusIcon } from "@heroicons/react/16/solid"`,
  },
  {
    id: "mercury/render-prop",
    group: "convention",
    severity: "error",
    title: "Always use render, never asChild",
    reason:
      "Mercury is built on Base UI, which has no asChild. The trigger ends up as a button inside a button.",
    message:
      "Base UI has no asChild. Pass the element to render instead: render={<Button />}.",
    bad: `<DialogTrigger asChild><Button>Edit</Button></DialogTrigger>`,
    good: `<DialogTrigger render={<Button />}>Edit</DialogTrigger>`,
  },
  {
    id: "mercury/motion-import",
    group: "convention",
    severity: "error",
    title: "Always import from motion/react",
    reason:
      "framer-motion is the old name of the same library. With both installed, an app can ship it twice.",
    message: 'Import from "motion/react". framer-motion is its old name.',
    bad: `import { motion } from "framer-motion"`,
    good: `import { motion } from "motion/react"`,
  },
  {
    id: "mercury/gap-spacing",
    group: "convention",
    severity: "error",
    title: "Always space siblings with gap",
    reason:
      "One gap on the parent covers every item, including wrapped rows and hidden children.",
    message:
      'Use gap on a flex or grid parent instead of "{{className}}", for example "flex flex-col gap-4".',
    bad: `<div className="space-y-4">{rows}</div>`,
    good: `<div className="flex flex-col gap-4">{rows}</div>`,
  },
  {
    id: "mercury/size-shorthand",
    group: "convention",
    severity: "error",
    title: "Always use size when width and height match",
    reason: "One class cannot drift out of square. Two can.",
    message: 'Use "{{replacement}}" instead of "{{first}} {{second}}".',
    bad: `<span className="h-8 w-8 rounded-full" />`,
    good: `<span className="size-8 rounded-full" />`,
  },
  {
    id: "mercury/icon-button-name",
    group: "convention",
    severity: "error",
    title: "Always name an icon-only button",
    reason: "Without a name, a screen reader says “button” and nothing else.",
    message:
      'Add an aria-label that names the action, for example aria-label="New project".',
    bad: `<Button size="icon"><PlusIcon /></Button>`,
    good: `<Button aria-label="New project" size="icon"><PlusIcon /></Button>`,
  },
  {
    id: "mercury/keyboard-click",
    group: "convention",
    severity: "error",
    title: "Always make clickable things buttons or links",
    reason:
      "A div with onClick works with a mouse and nothing else. Tab skips it and Enter does nothing.",
    message:
      "<{{element}}> with onClick cannot be reached by keyboard. Use Button, or a link if it goes somewhere.",
    bad: `<div onClick={open}>Edit project</div>`,
    good: `<button onClick={open}>Edit project</button>`,
  },
  {
    id: "mercury/no-native-controls",
    group: "convention",
    severity: "error",
    title: "Never use the browser’s select, alert, or confirm",
    reason:
      "The browser draws them with its own colors, corners, and type, and alert and confirm freeze the page.",
    message: "Use {{replacement}} instead of the browser’s {{control}}.",
    bad: `<select name="role">{roles}</select>`,
    good: `<Select name="role">{roles}</Select>`,
  },
  {
    id: "mercury/sentence-case",
    group: "copy",
    severity: "warn",
    title: "Always write labels in sentence case",
    reason:
      "Size and weight already show what comes first. Title Case makes every label shout equally.",
    message:
      'Write "{{text}}" in sentence case: "{{suggestion}}". If it is a name, add it to mercury({ names: [...] }).',
    bad: `<Button>Save Changes</Button>`,
    good: `<Button>Save changes</Button>`,
  },
  {
    id: "mercury/name-the-action",
    group: "copy",
    severity: "warn",
    title: "Always name the action",
    reason:
      "People scan buttons and links without the text around them. The label has to say what happens.",
    message:
      '"{{text}}" does not say what happens. Use a verb and its object, for example "Send invite".',
    bad: `<Button>Submit</Button>`,
    good: `<Button>Send invite</Button>`,
  },
  {
    id: "mercury/useful-errors",
    group: "copy",
    severity: "warn",
    title: "Always say what failed and what to do",
    reason: "“Something went wrong” leaves people with nothing to try.",
    message:
      '"{{text}}" does not help anyone recover. Say what failed and the next step, for example "Orders didn’t load. Check your connection and try again."',
    bad: `<ErrorState title="Something went wrong" />`,
    good: `<ErrorState title="Orders didn’t load" description="Check your connection and try again." />`,
  },
  {
    id: "mercury/no-slop",
    group: "copy",
    severity: "warn",
    title: "Never use stock AI phrases",
    reason:
      "They fit any product, so they say nothing about yours. People have learned to skip them.",
    message:
      '"{{phrase}}" is a stock AI phrase. {{fix}}',
    bad: `<p>Seamless billing for your team</p>`,
    good: `<p>One invoice for your whole team</p>`,
  },
  {
    id: "mercury/no-emoji-icons",
    group: "copy",
    severity: "warn",
    title: "Never use an emoji as an icon",
    reason:
      "An emoji looks different on every device and ignores your colors.",
    message:
      'Replace "{{emoji}}" with an icon from the set the components use, or drop it.',
    bad: `<Button>🚀 Deploy</Button>`,
    good: `<Button><RocketLaunchIcon />Deploy</Button>`,
  },
]
