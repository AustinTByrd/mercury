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
| Pastel labels | `Badge` |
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

`field`, `label`, `spinner`, `separator` — installed by Form and Sidebar. File pickers: `@mercury/file-upload` a la carte.

## Style

- Space on the 4px soft grid (tokenized Tailwind steps). 4px inside components; 8px for page and section. Assign by proximity and nesting: related or nested closer, separate groups farther. Prefer `gap-*` over `space-y-*`; `size-*` when width equals height.
- Semantic color tokens (`bg-background`, `text-muted-foreground`, `bg-hover`). Host palette via theme `cssVars` — do not hardcode Mercury hex.
- Type: Geist for UI/body; `font-display` from `text-xl`; `text-primary` is emphasis, not body; long-form uses `prose`.
- Focus matches hover; ring only with `focusStyle="ring"` on `MercuryProvider`.
- Elevation and radius: `Elevated` + `rounded-*`; do not invent shadows or squircles.

## Do not

- Invent AppShell, Empty, ErrorState, or form state by hand.
- Use Spinner for page loading. A submitting button uses Spinner and stays disabled.
- Default sidebar to `resize="learn"`. Use `none` or `fixed`.
- Hand-roll collapsible sidebar groups. Use `SidebarCollapsible`, `SidebarCollapsibleTrigger`, `SidebarCollapsibleContent`, and `useSidebarSections`.
- Import Lucide. Use Heroicons `16/solid` in controls and `24/outline` on Empty and Error.
- Use Radix `asChild`. Base UI uses `render`.
- Use `text-primary` for body copy. It is emphasis.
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

- Settings: `AppShell` → `Form` → `FormSubmit` → `toast.success`.
- Data table: `AppShell` → `Table` → `Pagination` → row opens `Sheet` or `Dialog`.
- List and detail: `List` → row opens `Sheet`.
- Page states: `Skeleton` (`data`/`sample` or `loading`) → `empty`/`emptyMessage` with `Empty` → `error` with `ErrorState`. Spinner only on pending controls.
