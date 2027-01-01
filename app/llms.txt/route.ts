import { catalog, docsUrl, initCommand, OWNER_REPO, registrySlug } from "@/lib/catalog"
import { GUARDRAILS_MARKDOWN_PATH } from "@/lib/guardrails-docs"

function llmsTxt() {
  return [
    "# Mercury",
    "",
    "> Personal shadcn registry on Base UI for agentic coding. System foundations first: provider, surfaces, and tokens.",
    "",
    "## Install",
    "",
    `Starter: ${initCommand()}`,
    `Existing app: npx shadcn@latest add https://mercury-ui-rust.vercel.app/r/setup.json --overwrite`,
    `Add item: npx shadcn@latest add ${OWNER_REPO}/ITEM or @mercury/ITEM`,
    "Bare names (button, field) mean official shadcn. Prefer @mercury/<item>.",
    "Starter mounts ToastProvider. Faq, highlight, and lightbox stay a la carte.",
    "base init is tokens, provider, and agent. Prefer starter or setup for an app.",
    "",
    "## Reach for this",
    "",
    "- Providers / isMobile / surfaces → MercuryProvider + useMercury()",
    "- App frame → AppShell",
    "- Page loading → Skeleton (not Spinner)",
    "- Empty page → Empty (EmptyState only for onboarding takeovers)",
    "- Failed page → ErrorState",
    "- Inline banner → Alert (not ErrorState)",
    "- Progress bar → Progress",
    "- Detail beside a list, table, or canvas → Pane (push, float, or cover). A bottom sheet on a phone",
    "- Editing a value where it sits → EditableText / EditableSelect (table-edit)",
    "- A whole data table screen → the data-table template",
    "- A whole settings screen → the settings template",
    "- An inbox, or any list beside what is open → the list-detail template",
    "- A board or map of things to drag around and zoom → Canvas (CanvasPlane)",
    "- Floating controls in the corners of a full screen canvas → CanvasShell (CanvasCorner, CanvasButton, CanvasSwitcher, CanvasZoom, CanvasFullscreen)",
    "- A whole canvas app, with views, search, filters, and a pane → the canvas-workspace template",
    "- An endless wall of images → the image-canvas template",
    "- Forms → useMercuryForm + Form / FormInput / FormTextarea / FormField / FormSubmit",
    "- Searchable select → Combobox",
    "- Date field → DatePicker",
    "- Table paging → Pagination",
    "- Images → Image (8% inset --media-border, lazy load, lowSrc/blurDataURL blur-up; bordered={false} for transparent cutouts)",
    "- Cards → Card / CardGrid + CardOverlay / CardControls / CardLink (CardStack / bento / metric = advanced)",
    "- Toasts → toast() (provider already in starter)",
    "- Elevation → Elevated; menus offset 2, dialogs offset 4",
    "- Motion → @/lib/motion",
    "- Sound → @/lib/sound (a la carte; SoundProvider defaults off)",
    "- Theme bridges → AustinTByrd/mercury/theme",
    `- Checking your work → npm run lint. Fix every error; each message names the Mercury fix. Needs ...mercury() last in eslint.config.mjs: the starter has it, setup does not, and without it lint checks no Mercury rules. Every rule with examples: [Guardrails rules](${GUARDRAILS_MARKDOWN_PATH})`,
    "",
    "## Overlays",
    "",
    "Dialog = modal. Sheet = side detail. Drawer = swipe/mobile. Popover = anchored. Menu = actions. Select = one option. Combobox = searchable select.",
    "",
    "## Style",
    "",
    "- Space on the 4px soft grid (tokenized Tailwind steps). 4px inside components; 8px for page and section. Assign by proximity and nesting: related or nested closer, separate groups farther. Prefer gap-* over space-y-*; size-* when width equals height.",
    "- Semantic color tokens (bg-background, text-muted-foreground, bg-hover). Host palette via theme cssVars — do not hardcode Mercury hex.",
    "- Type: Geist for UI/body; font-display from text-xl; text-primary is for links and controls, never for a word in a sentence; long-form uses prose.",
    "- Focus matches hover; ring only with focusStyle=\"ring\" on MercuryProvider.",
    "- Elevation and radius: Elevated + rounded-*; do not invent shadows or squircles.",
    "- Shadows only on things that float: menus, dialogs, toasts, panels in Elevated",
    "- Motion under 300ms: duration-(--duration-standard) is 240ms",
    "- Never: italics, bold, or color on words for emphasis; all caps; eyebrow labels; icons in rounded boxes; decorative pills; hex values",
    "- Check every changed page at 390px, in dark mode, and with the keyboard only",
    "",
    "## Do not",
    "",
    "- Invent AppShell / Empty / ErrorState / form state by hand",
    "- Use Spinner for page loading",
    "- Import Lucide; use Heroicons 16/solid in controls, 24/outline for Empty/Error",
    "- Use Radix asChild; Base UI uses render",
    "- Rely on this repo's globals.css; tokens ship via cssVars (theme, motion, elevated)",
    "- Hand-roll collapsible sidebar groups; use SidebarCollapsible + SidebarCollapsibleTrigger + SidebarCollapsibleContent (SidebarMenuSub inside) and useSidebarSections",
    "- Default sidebar resize=\"learn\"; use none or fixed",
    "- Pull faq / highlight / lightbox / sound into CRUD apps by default",
    "- Enable sound without a user mute toggle, or fire cues on hover, continuous drags, or every text keystroke",
    "- Turn on ProseJustify for UI chrome; it is opt-in long-form typesetting",
    "",
    "## Copy",
    "",
    "- Sentence case everywhere. Names keep their capitals",
    "- Buttons and links name the action (Send invite), not Submit, OK, or Click here",
    "- Errors say what failed and what to do next",
    "- No stock AI phrases (seamless, unlock, streamline, not just X but Y, the best part?) and no emoji as icons",
    "",
    "## Upstream shadcn (not @mercury/*)",
    "",
    "field, label, separator — pulled by Form/Sidebar. File pickers: @mercury/file-upload a la carte.",
    "",
    "## Recipes",
    "",
    `- Settings: start from the template, npx shadcn@latest add ${OWNER_REPO}/settings, then replace components/settings/data.ts. By hand: AppShell → Form + Select/Switch → FormSubmit → toast.success`,
    `- Data table: start from the template, npx shadcn@latest add ${OWNER_REPO}/data-table, then replace components/customers/data.ts. By hand: AppShell → PaneLayout → DataTable (scrollX, getRowId, openRowId) + Pane for the row`,
    `- List + detail: when the detail is the main thing, start from the template, npx shadcn@latest add ${OWNER_REPO}/list-detail, then replace components/inbox/data.ts. When the list is, PaneLayout → List + Pane on select`,
    `- Canvas app: start from the template, npx shadcn@latest add ${OWNER_REPO}/canvas-workspace, then replace components/workspace/data.ts and components/image-canvas/data.ts. By hand: CanvasShell → Canvas → CanvasCorner for the controls + Pane (float) on select`,
    "- Page states: Skeleton (data/sample or loading) → empty/emptyMessage with Empty → error with ErrorState. Spinner only on pending controls.",
    "",
    "## Documentation",
    "",
    "- [Introduction](/)",
    "- [Design guidelines](/guidelines)",
    "- [Registry index](/r/registry.json)",
    "- [AGENTS.md](/r/agent.json) — install agent pack for project conventions",
    "",
    "## Foundations",
    "",
    "- [Color](/foundations/color)",
    "- [Typography](/foundations/typography)",
    "- [Breakpoints](/foundations/breakpoints)",
    "- [Space](/foundations/space)",
    "- [Shape](/foundations/shape)",
    "",
    "## System",
    "",
    ...catalog
      .filter((item) => item.category === "System")
      .map(
        (item) =>
          `- [${item.title}](/component/${item.slug}): ${item.description} [Install](/r/${item.slug}.json) — npx shadcn@latest add ${OWNER_REPO}/${item.slug}`
      ),
    "",
    "## Components",
    "",
    ...catalog
      .filter((item) => item.category === "Components")
      .map(
        (item) =>
          `- [${item.title}](/component/${item.slug}): ${item.description} [Install](/r/${registrySlug(item.slug)}.json) — npx shadcn@latest add ${OWNER_REPO}/${registrySlug(item.slug)}`
      ),
    "",
    "## Blocks",
    "",
    ...catalog
      .filter((item) => item.category === "Blocks")
      .map(
        (item) =>
          `- [${item.title}](/component/${item.slug}): ${item.description} [Install](/r/${registrySlug(item.slug)}.json) — npx shadcn@latest add ${OWNER_REPO}/${registrySlug(item.slug)}`
      ),
    "",
    "## Data display",
    "",
    ...catalog
      .filter((item) => item.category === "Data display")
      .map(
        (item) =>
          `- [${item.title}](/component/${item.slug}): ${item.description} [Install](/r/${registrySlug(item.slug)}.json) — npx shadcn@latest add ${OWNER_REPO}/${registrySlug(item.slug)}`
      ),
    "",
    "## Templates",
    "",
    "Whole screens. Each installs its page, its parts, and sample data to replace.",
    "",
    ...catalog
      .filter((item) => item.category === "Templates")
      .map(
        (item) =>
          `- [${item.title}](${docsUrl(item)}): ${item.description} [Install](/r/${registrySlug(item.slug)}.json) — npx shadcn@latest add ${OWNER_REPO}/${registrySlug(item.slug)}`
      ),
    "",
  ].join("\n")
}

function escapeHtml(text: string) {
  return text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
}

export function GET(request: Request) {
  const text = llmsTxt()
  const accept = request.headers.get("accept") ?? ""
  const wantsHtml = accept.includes("text/html")

  if (!wantsHtml) {
    return new Response(text, {
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
      },
    })
  }

  const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="color-scheme" content="light dark" />
  <title>llms.txt — Mercury</title>
  <style>
    html { color-scheme: light dark; }
    body {
      margin: 0;
      background: Canvas;
      color: CanvasText;
      font: 14px/1.6 ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;
    }
    pre {
      margin: 0;
      padding: 2rem;
      white-space: pre-wrap;
    }
  </style>
</head>
<body>
  <pre>${escapeHtml(text)}</pre>
</body>
</html>
`
  return new Response(html, {
    headers: {
      "Content-Type": "text/html; charset=utf-8",
    },
  })
}
