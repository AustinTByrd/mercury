export const OWNER_REPO = "AustinTByrd/mercury"

export const categories = [
  "System",
  "Components",
  "Blocks",
  "Data display",
  "Templates",
] as const

export type CatalogCategory = (typeof categories)[number]

export type CatalogItem = {
  slug: string
  title: string
  description: string
  category: CatalogCategory
  /** Registry item to install when the docs slug is a page, not a package. */
  registry?: string
  /** Omit from the docs sidebar (the page and llms.txt entry still exist). Use while a page has no real content. */
  hideFromNav?: boolean
}

export type DocsNavItem = {
  title: string
  url: string
  items?: { title: string; url: string; external?: boolean }[]
}

export type TocItem = {
  id: string
  title: string
  items?: TocItem[]
}

/** Registry items that have a dedicated docs page instead of `/component/[slug]`. */
export const dedicatedSlugs = new Set([
  "elevated",
  "motion",
  "fluid-hover",
  "scroll-fade",
  "sound",
  "guardrails",
  "accordion",
  "alert",
  "combobox",
  "pagination",
  "progress",
  "faq",
  "list",
  "button",
  "toggle-button",
  "checkbox",
  "checkbox-group",
  "switch",
  "radio-group",
  "select",
  "input",
  "textarea",
  "table",
  "app-shell",
  "skeleton",
  "empty",
  "error",
  "form",
  "highlight",
  "tooltip",
  "toast",
  "feedback-pop",
  "lightbox",
  "menu",
  "popover",
  "slider",
  "tabs",
  "bar-chart",
  "line-chart",
  "badge",
  "avatar",
  "image",
  "card",
  "date-picker",
  "file-upload",
  "data-foundations",
  "sheet",
  "dialog",
  "drawer",
  "sidebar",
  "pane",
  "data-table",
  "settings",
  "list-detail",
  "canvas",
  "canvas-shell",
  "image-canvas",
  "canvas-workspace",
])

export const catalog: CatalogItem[] = [
  {
    slug: "fluid-hover",
    title: "Fluid Hover",
    description:
      "One highlight that glides between items instead of blinking.",
    category: "System",
  },
  {
    slug: "scroll-fade",
    title: "Scroll Fade",
    description:
      "Mask only the overflow edge that still has content behind it.",
    category: "System",
  },
  {
    slug: "motion",
    title: "Motion",
    description:
      "Import durations, easing, and the height spring instead of inventing a second curve.",
    category: "System",
  },
  {
    slug: "elevated",
    title: "Surfaces",
    description:
      "Overlays read their substrate and lift. Surface-1 is the canvas; elevation starts at 2.",
    category: "System",
  },
  {
    slug: "sound",
    title: "Sound",
    description:
      "Optional Web Audio cues synthesized live via ruido. A la carte and off by default in consumer apps.",
    category: "System",
  },
  {
    slug: "guardrails",
    title: "Guardrails",
    description:
      "Lint rules that catch an agent’s mistakes and name the Mercury fix.",
    category: "System",
  },
  {
    slug: "theme",
    title: "Theme",
    description:
      "Hover washes and Tailwind bridges derived from the host theme.",
    category: "System",
    hideFromNav: true,
  },
  {
    slug: "accordion",
    title: "Accordion",
    description:
      "Find-in-page opens a matching answer. Single or multi-expand.",
    category: "Components",
  },
  {
    slug: "alert",
    title: "Alert",
    description: "An inline banner. Not a full-page Error state.",
    category: "Components",
  },
  {
    slug: "button",
    title: "Button",
    description:
      "An elevated default. Primary is the one action a view is about.",
    category: "Components",
  },
  {
    slug: "canvas",
    title: "Canvas",
    description:
      "A surface you drag, scroll, and pinch in every direction.",
    category: "Components",
  },
  {
    slug: "canvas-shell",
    title: "Canvas shell",
    description:
      "Floating controls for the corners of a full screen canvas, with room for a pane.",
    category: "Components",
  },
  {
    slug: "checkbox",
    title: "Checkbox",
    description:
      "A hairline square that fills with foreground and a surface-colored check.",
    category: "Components",
  },
  {
    slug: "checkbox-group",
    title: "Checkbox group",
    description:
      "Contiguous selections merge into one Fluid Hover background.",
    category: "Components",
  },
  {
    slug: "date-picker",
    title: "Date picker",
    description: "A popover day field, plus Calendar for a custom layout.",
    category: "Components",
  },
  {
    slug: "combobox",
    title: "Combobox",
    description: "A searchable select that lifts two surface steps.",
    category: "Components",
  },
  {
    slug: "dialog",
    title: "Dialog",
    description: "A modal that lifts four surface steps.",
    category: "Components",
  },
  {
    slug: "drawer",
    title: "Drawer",
    description: "A swipe panel on the same surface ladder as Dialog.",
    category: "Components",
  },
  {
    slug: "highlight",
    title: "Highlight",
    description:
      "Inline SVG marks — marker, brush, underline, circle — that wrap with the text.",
    category: "Components",
  },
  {
    slug: "input",
    title: "Input",
    description:
      "A bordered or filled field at control height, with start and end slots.",
    category: "Components",
  },
  {
    slug: "list",
    title: "List",
    description: "Link rows with one Fluid Hover fill that glides between them.",
    category: "Components",
  },
  {
    slug: "menu",
    title: "Menu",
    description:
      "Actions that lift two surface steps, including radio, checkbox, and submenus.",
    category: "Components",
  },
  {
    slug: "pagination",
    title: "Pagination",
    description: "Previous, next, and page links on ghost buttons.",
    category: "Components",
  },
  {
    slug: "pane",
    title: "Pane",
    description:
      "Detail that pushes the content, floats over it, or covers it.",
    category: "Components",
  },
  {
    slug: "popover",
    title: "Popover",
    description:
      "An anchored panel that lifts two surface steps, including hover-or-click source chips.",
    category: "Components",
  },
  {
    slug: "progress",
    title: "Progress",
    description: "A determinate bar with a label and a formatted value.",
    category: "Components",
  },
  {
    slug: "radio-group",
    title: "Radio group",
    description:
      "One option at a time, with the same Fluid Hover rows as Checkbox group.",
    category: "Components",
  },
  {
    slug: "select",
    title: "Select",
    description:
      "One option, no search. The menu lifts two steps so it stays visible in a dialog.",
    category: "Components",
  },
  {
    slug: "sheet",
    title: "Sheet",
    description:
      "Side detail that lifts four steps, inset 8px, with an optional drag handle.",
    category: "Components",
  },
  {
    slug: "sidebar",
    title: "Sidebar",
    description:
      "Becomes a sheet below breakpoints.md. Default resize to none.",
    category: "Components",
  },
  {
    slug: "skeleton",
    title: "Skeleton",
    description:
      "Page loading measured from the loaded view, so nothing moves when data lands.",
    category: "Components",
  },
  {
    slug: "slider",
    title: "Slider",
    description:
      "A pip scrubber by default. The compact step adds track fill, range, and a value.",
    category: "Components",
  },
  {
    slug: "switch",
    title: "Switch",
    description:
      "A thumb that stretches, springs across the track, and flips past the midpoint.",
    category: "Components",
  },
  {
    slug: "table",
    title: "Table",
    description:
      "Cells split and snap as the container widens, or scroll past a frozen column.",
    category: "Components",
  },
  {
    slug: "tabs",
    title: "Tabs",
    description:
      "A raised selection pill that glides, with manual keyboard activation.",
    category: "Components",
  },
  {
    slug: "textarea",
    title: "Textarea",
    description: "Grows with the text between rows and maxRows.",
    category: "Components",
  },
  {
    slug: "toggle-button",
    title: "Toggle button",
    description: "Raised when off, flat on a muted fill when selected.",
    category: "Components",
  },
  {
    slug: "tooltip",
    title: "Tooltip",
    description:
      "A read-only label that lifts two surface steps. Never put a control inside it.",
    category: "Components",
  },
  {
    slug: "toast",
    title: "Toast",
    description:
      "A deck that fans out on hover and announces itself to screen readers.",
    category: "Components",
  },
  {
    slug: "feedback-pop",
    title: "Feedback pop",
    description:
      "Bare text or icon at the click — rise floats away; bounce springs in and out.",
    category: "Components",
  },
  {
    slug: "avatar",
    title: "Avatar",
    description:
      "Image or initials on quiet Data Foundations tints, and a stack whose gaps are a real CSS mask.",
    category: "Components",
  },
  {
    slug: "image",
    title: "Image",
    description:
      "Subtle 8% inset border, lazy loading, and progressive blur-up reveal.",
    category: "Components",
  },
  {
    slug: "app-shell",
    title: "App Shell",
    description: "Sidebar, top bar, scrolling main, and a one-row footer.",
    category: "Blocks",
  },
  {
    slug: "card",
    title: "Card",
    description:
      "Card and CardGrid for everyday layouts. Stack, bento, split, and metric are advanced.",
    category: "Blocks",
  },
  {
    slug: "empty",
    title: "Empty",
    description:
      "A static empty view. EmptyState is only an onboarding or fix-flow takeover.",
    category: "Blocks",
  },
  {
    slug: "error",
    title: "Error",
    description: "A failed view: icon, title, one sentence, and actions.",
    category: "Blocks",
  },
  {
    slug: "faq",
    title: "FAQ",
    description: "Questions on Accordion. A la carte, not in the starter.",
    category: "Blocks",
  },
  {
    slug: "file-upload",
    title: "File upload",
    description: "A styled file input with optional drag-and-drop.",
    category: "Blocks",
  },
  {
    slug: "form",
    title: "Form",
    description:
      "Zod field errors, a root error, and a submit button that spins while pending.",
    category: "Blocks",
  },
  {
    slug: "lightbox",
    title: "Lightbox",
    description: "A gallery that morphs from the thumbnail. A la carte.",
    category: "Blocks",
  },
  {
    slug: "data-foundations",
    title: "Data Foundations",
    description:
      "Six pastels ordered so neighboring series stay apart under color-vision deficiency.",
    category: "Data display",
    registry: "chart-palette",
  },
  {
    slug: "badge",
    title: "Badge",
    description: "Soft pastel pills, or a muted default when color is omitted.",
    category: "Data display",
  },
  {
    slug: "bar-chart",
    title: "Bar chart",
    description:
      "One bar per category on a hairline grid, with a value tag on hover.",
    category: "Data display",
    registry: "data-display",
  },
  {
    slug: "line-chart",
    title: "Line chart",
    description:
      "A monochrome line on the same grid as the bar chart, with a value tag on hover.",
    category: "Data display",
    registry: "data-display",
  },
  {
    slug: "data-table",
    title: "Data table",
    description:
      "Search, filters, saved views, inline edit, bulk actions, and a row that opens in a pane.",
    category: "Templates",
  },
  {
    slug: "settings",
    title: "Settings",
    description:
      "Section nav, a save bar, a warning before leaving, and a delete that asks for the name.",
    category: "Templates",
  },
  {
    slug: "list-detail",
    title: "List and detail",
    description:
      "An inbox beside the open conversation. On a phone it is one column, and Back keeps your place.",
    category: "Templates",
  },
  {
    slug: "image-canvas",
    title: "Image canvas",
    description:
      "Images that repeat in every direction. Drag to look around, and press one to open it.",
    category: "Templates",
  },
  {
    slug: "canvas-workspace",
    title: "Canvas workspace",
    description:
      "A board, a gallery, and a page of writing, with controls in the corners and a pane that slides over.",
    category: "Templates",
  },
]

/** Templates are whole screens, so they live outside /component. */
export function docsUrl(item: CatalogItem) {
  return item.category === "Templates" ? `/templates/${item.slug}` : `/component/${item.slug}`
}

function navItemsFor(category: CatalogCategory) {
  return catalog
    .filter((item) => item.category === category && !item.hideFromNav)
    .map((item) => ({
      title: item.title,
      url: docsUrl(item),
    }))
}

export function getDocsNav(): DocsNavItem[] {
  const firstUrl = (category: CatalogCategory) =>
    navItemsFor(category)[0]?.url ?? "/"

  return [
    {
      title: "Overview",
      url: "/",
      items: [
        { title: "Introduction", url: "/" },
        { title: "Showcase", url: "/showcase" },
        { title: "Design guidelines", url: "/guidelines" },
      ],
    },
    {
      title: "Foundations",
      url: "/foundations/color",
      items: [
        { title: "Color", url: "/foundations/color" },
        { title: "Typography", url: "/foundations/typography" },
        { title: "Breakpoints", url: "/foundations/breakpoints" },
        { title: "Space", url: "/foundations/space" },
        { title: "Shape", url: "/foundations/shape" },
      ],
    },
    {
      title: "System",
      url: firstUrl("System"),
      items: navItemsFor("System"),
    },
    {
      title: "Components",
      url: firstUrl("Components"),
      items: navItemsFor("Components"),
    },
    {
      title: "Blocks",
      url: firstUrl("Blocks"),
      items: navItemsFor("Blocks"),
    },
    {
      title: "Data display",
      url: firstUrl("Data display"),
      items: navItemsFor("Data display"),
    },
    {
      title: "Templates",
      url: firstUrl("Templates"),
      items: navItemsFor("Templates"),
    },
  ]
}

export function getCatalogItem(slug: string) {
  return catalog.find((item) => item.slug === slug)
}

export function registrySlug(slug: string) {
  return getCatalogItem(slug)?.registry ?? slug
}

export function installCommand(slug: string) {
  return `npx shadcn@latest add ${OWNER_REPO}/${registrySlug(slug)}`
}

export function initCommand() {
  return `npx shadcn@latest create -n my-app -t next https://mercury-ui-rust.vercel.app/r/starter.json`
}
