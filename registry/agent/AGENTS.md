# Mercury

```bash
npx shadcn@latest create -n my-app -t next https://mercury-ui-rust.vercel.app/r/starter.json
npx shadcn@latest add https://mercury-ui-rust.vercel.app/r/setup.json --overwrite
npx shadcn@latest search AustinTByrd/mercury
npx shadcn@latest add @mercury/<item>
```

Bare names like `button` mean official shadcn. Mercury items use `AustinTByrd/mercury/<item>` or `@mercury/<item>`.

## Reach for this

| Need | Use |
| --- | --- |
| App providers, isMobile, surfaces | `MercuryProvider` + `useMercury()` |
| App frame | `AppShell` |
| Page loading | `Skeleton` (not Spinner) |
| Empty view | `Empty`. `EmptyState` only for onboarding or fix-flow |
| Failed page | `ErrorState` |
| Detail beside a list, table, or canvas | `Pane` (push, float, or cover; a bottom sheet on a phone) |
| Editing a value where it sits | `EditableText`, `EditableSelect` from `table-edit` |
| A whole data table screen | The `data-table` template |
| A whole settings screen | The `settings` template |
| An inbox, or any list beside what is open | The `list-detail` template |
| A board or map of things to drag around and zoom | `Canvas`, with `CanvasPlane` |
| Floating controls in the corners of a full screen canvas | `CanvasShell`, with `CanvasCorner`, `CanvasButton`, `CanvasSwitcher`, `CanvasZoom`, `CanvasFullscreen` |
| A whole canvas app, with views, search, filters, and a pane | The `canvas-workspace` template |
| An endless wall of images | The `image-canvas` template |
| Inline banner | `Alert` |
| Determinate progress | `Progress` |
| Forms | `useMercuryForm`, `Form`, `FormInput`, `FormTextarea`, `FormField`, `FormSubmit` |
| Searchable select | `Combobox` |
| Date field | `DatePicker` |
| Table paging | `Pagination` |
| Elevation | `Elevated` (`offset={2}` menus, `offset={4}` dialogs) |
| Smooth corners | Built into Elevated and overlays. Custom: `useCornerRef` from `@/lib/smooth-corners` |
| Motion | `@/lib/motion` |
| Hover that glides | `useFluidHover` from `@/lib/fluid-hover` |
| Overflow edge | `ScrollFade` or `scroll-fade-y` / `scroll-fade-x` |
| Theme bridges | `AustinTByrd/mercury/theme` (`bg-hover`) |
| Link rows | `List` |
| Disclosure | `Accordion` |
| FAQ | `Faq` (a la carte) |
| Type | `text-xs` through `text-5xl`. `font-display` from `text-xl`. Long-form uses `prose`. TeX justify is opt-in `ProseJustify` from `@/lib/prose-justify` |
| Viewport | `breakpoints` from `@/lib/breakpoints`. Mobile split is `breakpoints.md` |
| Charts | `BarChart`, `LineChart` from `@/components/ui/data-display` |
| Status or category | `Badge`. Never as decoration |
| Inline marks | `Highlight` (a la carte) |
| Avatars | `Avatar`, `AvatarStack` |
| Images | `Image` (`--media-border` inset ring, lazy load, `lowSrc`/`blurDataURL` blur-up; `bordered={false}` for transparent cutouts) |
| Cards | `Card`, `CardGrid`, `CardOverlay`, `CardControls` (hover on pointer, always visible on touch), `CardLink`. Stack, bento, split, and metric are advanced |
| Toasts | `toast()` (provider is already mounted) |
| Click pops | `feedbackPop()` (a la carte; mount `FeedbackPopHost`) |
| Interaction sound | `SoundProvider` + `useSound` from `@/lib/sound` (a la carte; defaults off) |

### Overlays

Dialog = modal. Sheet = side detail. Drawer = swipe or mobile. Popover = anchored and interactive. Tooltip = read-only label. Menu = actions. Select = one option. Combobox = searchable select.

### Upstream shadcn (not `@mercury/*`)

`field`, `label`, `separator` — installed by Form and Sidebar. File pickers: `@mercury/file-upload` a la carte.

## Style

- Space on the 4px soft grid (tokenized Tailwind steps). 4px inside components; 8px for page and section. Assign by proximity and nesting: related or nested closer, separate groups farther. Prefer `gap-*` over `space-y-*`; `size-*` when width equals height.
- Semantic color tokens (`bg-background`, `text-muted-foreground`, `bg-hover`). Host palette via theme `cssVars` — do not hardcode Mercury hex.
- Type: Geist for UI/body; `font-display` from `text-xl`; `text-primary` is for links and controls, never for a word in a sentence; long-form uses `prose`.
- Focus matches hover; ring only with `focusStyle="ring"` on `MercuryProvider`.
- Elevation and radius: `Elevated` + `rounded-*`; do not invent shadows or squircles.
- Shadows only on things that float: menus, dialogs, toasts, and panels in `Elevated`. Separate flat content with space or a border.
- Motion under 300ms: `duration-(--duration-standard)` (240ms) or shorter. `--duration-considered` is for Mercury's own components.
- Wide content shrinks: `w-full max-w-*`, not a fixed width.

### Never

- Italics, bold, or a color on words for emphasis. No gradient text.
- All caps, or an eyebrow label above a heading.
- An icon in a rounded box, unless the box is a control. An icon that says nothing the text does not.
- A pill as decoration.
- Hex values, `bg-white`, or `text-black`.

## Copy

- Sentence case everywhere: headings, labels, buttons, menus, toasts. "Save changes", not "Save Changes". Names keep their capitals.
- Buttons and links name the action with a verb and its object: "Send invite", not "Submit", "OK", or "Click here".
- Errors say what failed and what to do next: "Orders didn't load. Check your connection and try again."
- Say what the product does. No stock AI phrases: "seamless", "effortless", "unlock", "elevate", "supercharge", "streamline", "it's not just X, it's Y", "the best part?", "let's dive in", "in today's fast-paced world". The full list is in `guardrails/phrases.mjs`.
- Icons come from the icon set, never from emoji.

## Check your work

Before the first lint run, check that Guardrails is on: `eslint.config.mjs` has to spread `...mercury()` last. The starter does. `setup` does not, and without it lint passes and checks none of the Mercury rules. If it is missing, add it:

```js
import { mercury } from "./guardrails/index.mjs"
// Last in the config array. If the app uses Lucide: mercury({ icons: "lucide" })
...mercury()
```

- No `guardrails/` folder: `npx shadcn@latest add @mercury/guardrails`.
- No lint script: add `"lint": "eslint"` to `package.json`.
- An `.eslintrc` file or another linter: ask before changing it.

After changing UI, run the lint script (`npm run lint`) and fix every error. Read the warnings and fix the ones that are right. Each message names the Mercury fix. In an app that had pages before Mercury, fix the files you changed and report the rest.

Every rule, with a wrong and a right example, is in `guardrails/rules.mjs`. Read it before writing a new page.

Lint cannot see the page. Open every page you changed in a browser and check three things:

1. 390px wide: nothing scrolls sideways, gets cut off, or overlaps, and every control is easy to tap.
2. Dark mode: text stays readable, borders and icons stay visible, and no surface keeps its light color.
3. Keyboard only: Tab reaches every control in reading order, focus is always visible, Enter and Space work, and Escape closes what opened.

If you have no browser, say which of the three you did not check.

Disable a rule only with a reason on the same line: `// eslint-disable-next-line shadcn/no-raw-colors -- Partner brand color`. Do not edit `guardrails/` or files in `components/ui` to silence a rule.

## Do not

- Invent AppShell, Empty, ErrorState, or form state by hand.
- Use Spinner for page loading. A submitting button uses Spinner and stays disabled.
- Default sidebar to `resize="learn"`. Use `none` or `fixed`.
- Hand-roll collapsible sidebar groups. Use `SidebarCollapsible`, `SidebarCollapsibleTrigger`, `SidebarCollapsibleContent`, and `useSidebarSections`.
- Import Lucide. Use Heroicons `16/solid` in controls and `24/outline` on Empty and Error.
- Use Radix `asChild`. Base UI uses `render`.
- Use `text-primary` for body copy or to stress a word. It is for links and controls.
- Rely on a host `globals.css`. Tokens ship on `cssVars` (`theme`, `motion`, `elevated`).
- Hardcode `bg-popover` on an overlay. It already lifts from its substrate.
- Reinvent squircles. Pill and circle stay `rounded-full`; other controls use CSS `rounded-*`.
- Pull Faq, Highlight, Lightbox, Feedback pop, or Sound into a CRUD app by default.
- Turn on `@mercury/sound` without a persistent user mute toggle, or fire cues on hover, per streamed token, or continuous scrubber drags. Keep `Input`/`Textarea` silent unless the user explicitly wants keystroke audio.
- Use `feedbackPop()` for status a person must hear. That is `toast()`.
- Turn on `ProseJustify` for UI chrome. It is long-form only; `prose` stays ragged.
- Paint a gradient over a scroller. Use `ScrollFade`.
- Edit a file stamped `// @mercury x.y.z` without comparing `npx shadcn@latest view AustinTByrd/mercury/changelog` and re-adding what is behind.

## Recipes

- Settings: start from the template, `npx shadcn@latest add AustinTByrd/mercury/settings`, then replace `components/settings/data.ts`. By hand: `AppShell` → `Form` → `FormSubmit` → `toast.success`.
- Data table: start from the template, `npx shadcn@latest add AustinTByrd/mercury/data-table`, then replace `components/customers/data.ts`. By hand: `AppShell` → `PaneLayout` → `DataTable` (`scrollX`, `getRowId`, `openRowId`) with a `Pane` for the row.
- List and detail: when the detail is the main thing, start from the template, `npx shadcn@latest add AustinTByrd/mercury/list-detail`, then replace `components/inbox/data.ts`. When the list is, `PaneLayout` → `List`, with a `Pane` for the row.
- Canvas app: start from the template, `npx shadcn@latest add AustinTByrd/mercury/canvas-workspace`, then replace `components/workspace/data.ts` and `components/image-canvas/data.ts`. By hand: `CanvasShell` → `Canvas` → `CanvasCorner` for the controls, with a floating `Pane` for what is open.
- Page states: `Skeleton` (`data`/`sample` or `loading`) → `empty`/`emptyMessage` with `Empty` → `error` with `ErrorState`. Spinner only on pending controls.
