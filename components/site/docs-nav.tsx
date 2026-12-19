"use client"

import * as React from "react"
import Image from "next/image"
import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import mercuryMark from "@/public/mercury-mark.webp"
import mercuryMarksSprite from "@/public/mercury-marks-sprite.webp"
import {
  ArrowRightIcon,
  ArrowUpRightIcon,
  MagnifyingGlassIcon,
  MoonIcon,
  SunIcon,
} from "@heroicons/react/16/solid"
import { useTheme } from "@/lib/theme-mode"

import { getDocsNav } from "@/lib/catalog"
import { useKitSettings } from "@/components/site/kit-settings-provider"
import { Button } from "@/components/ui/button"
import { Highlight } from "@/components/ui/highlight"
import {
  SidebarCollapsible,
  SidebarCollapsibleContent,
  SidebarCollapsibleTrigger,
  SidebarInput,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  useSidebarSections,
} from "@/components/ui/sidebar"
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import {
  FluidHoverHighlight,
  fluidHoverTargetHasFill,
  useFluidHover,
} from "@/lib/fluid-hover"
import { useHold } from "@/lib/sound"

const CONTACT_EMAIL = "austinbyrd10@gmail.com"

const MERCURY_MARK_PLACEHOLDER =
  "data:image/webp;base64,UklGRnIBAABXRUJQVlA4WAoAAAAQAAAADwAAFAAAQUxQSLgAAAARf6CgbRsWD0H/IiKODcOPFSQE3Nq2lkX3owItwMmd3GlAU4fYJXWIndwl99gpYDRHK5j55Wsiov9q27Zh3CY7+UObcuhtSoU4NK5nqlG3vfV1OZ2n41z78/V6/Xz3Q6MnwzA/DUXyThEXBm4Mw1zNCNCYaxD4YJh3QQrL/p/59QsgHzyZq5lAmLgzCw1Ai3M1aNBnEBYfzM5MIGv+MVcXofHa0llweW6oAWhTVa8YgFCnVxJQiQgAVlA4IJQAAAAwBACdASoQABUAPsFOoUqnpCMhsAgA8BgJQBWAMXDYHf7vz29OMn45RAAA/o09zFg5JWC5dycSuWx5TC0r60RfiYb95Fe70h1xvKV2fXhAt3dvBnWV5zInedfjxDYYkYOkEeTfFzt5EEtmcj4XSC9n/pMZRkGP2md/AZwdeD73/8/8vt60ClAZGhP/E79wggAqQAAA" as const

const MARK_FRAMES = 19
const MARK_COLS = 5
const MARK_ROWS = 4
const MARK_WIDTH = 62
const MARK_HEIGHT = 80
const MARK_CYCLE_MS = 250

let mercurySpriteReady = false
let mercurySpritePromise: Promise<void> | null = null

function preloadMercurySprite(): Promise<void> {
  if (mercurySpriteReady) return Promise.resolve()
  if (!mercurySpritePromise) {
    mercurySpritePromise = new Promise<void>((resolve) => {
      const img = new window.Image()
      img.decoding = "async"
      img.src = mercuryMarksSprite.src
      const done = () => {
        mercurySpriteReady = true
        resolve()
      }
      if (typeof img.decode === "function") {
        img.decode().then(done, done)
      } else {
        img.onload = done
        img.onerror = done
      }
    })
  }
  return mercurySpritePromise
}

function matchesQuery(text: string, query: string) {
  return text.toLowerCase().includes(query.toLowerCase())
}

/** Wrap each case-insensitive query hit in the Highlight mark. */
function highlightMatches(text: string, query: string) {
  const needle = query.trim()
  if (!needle) return text

  const lower = text.toLowerCase()
  const needleLower = needle.toLowerCase()
  const parts: React.ReactNode[] = []
  let start = 0
  let index = lower.indexOf(needleLower)
  let key = 0

  while (index !== -1) {
    if (index > start) parts.push(text.slice(start, index))
    const end = index + needle.length
    parts.push(
      <Highlight animate color="sand" key={key} variant="marker">
        {text.slice(index, end)}
      </Highlight>,
    )
    key += 1
    start = end
    index = lower.indexOf(needleLower, start)
  }

  if (start < text.length) parts.push(text.slice(start))
  return parts
}

function DocsThemeToggle() {
  const { resolvedTheme } = useTheme()
  const { update } = useKitSettings()
  const [mounted, setMounted] = React.useState(false)

  React.useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return <div className="size-7" />
  }

  const isDark = resolvedTheme === "dark"

  return (
    <Button
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      onClick={() => update("theme", isDark ? "light" : "dark")}
      size="icon-sm"
      variant="ghost"
    >
      {isDark ? <SunIcon /> : <MoonIcon />}
    </Button>
  )
}

function DocsMarkLink({ onNavigate }: { onNavigate: () => void }) {
  const [frame, setFrame] = React.useState(0)
  const [useSprite, setUseSprite] = React.useState(false)
  const hoveringRef = React.useRef(false)
  const intervalRef = React.useRef<number | null>(null)
  const hold = useHold("loading")

  const stopCycling = React.useCallback(() => {
    hoveringRef.current = false
    hold.release()
    if (intervalRef.current !== null) {
      window.clearInterval(intervalRef.current)
      intervalRef.current = null
    }
  }, [hold])

  const startCycling = React.useCallback(() => {
    if (hoveringRef.current) return
    hoveringRef.current = true
    hold.start()

    const begin = () => {
      if (!hoveringRef.current || intervalRef.current !== null) return
      setUseSprite(true)
      setFrame((prev) => (prev + 1) % MARK_FRAMES)
      intervalRef.current = window.setInterval(() => {
        setFrame((prev) => (prev + 1) % MARK_FRAMES)
      }, MARK_CYCLE_MS)
    }

    if (mercurySpriteReady) {
      begin()
    } else {
      void preloadMercurySprite().then(begin)
    }
  }, [hold])

  React.useEffect(() => {
    const onVisibility = () => {
      if (document.hidden) stopCycling()
    }
    window.addEventListener("blur", stopCycling)
    document.addEventListener("visibilitychange", onVisibility)
    return () => {
      window.removeEventListener("blur", stopCycling)
      document.removeEventListener("visibilitychange", onVisibility)
      stopCycling()
    }
  }, [stopCycling])

  const col = frame % MARK_COLS
  const row = Math.floor(frame / MARK_COLS)

  return (
    <Link
      aria-label="Mercury home"
      className="inline-flex items-center rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
      href="/"
      onClick={onNavigate}
      onPointerCancel={stopCycling}
      onPointerEnter={(event) => {
        if (event.pointerType !== "touch") startCycling()
      }}
      onPointerLeave={stopCycling}
    >
      <span
        aria-hidden="true"
        className="relative block h-20 w-[62px] shrink-0 overflow-hidden select-none"
      >
        {useSprite ? (
          <Image
            alt=""
            className="pointer-events-none block max-w-none will-change-transform"
            decoding="sync"
            draggable={false}
            height={MARK_HEIGHT * MARK_ROWS}
            loading="eager"
            src={mercuryMarksSprite}
            style={{
              width: MARK_WIDTH * MARK_COLS,
              height: MARK_HEIGHT * MARK_ROWS,
              transform: `translate3d(-${col * MARK_WIDTH}px, -${row * MARK_HEIGHT}px, 0)`,
            }}
            unoptimized
            width={MARK_WIDTH * MARK_COLS}
          />
        ) : (
          <Image
            alt=""
            className="pointer-events-none block h-20 w-[62px]"
            decoding="sync"
            draggable={false}
            height={MARK_HEIGHT}
            placeholder={MERCURY_MARK_PLACEHOLDER}
            preload
            src={mercuryMark}
            unoptimized
            width={MARK_WIDTH}
          />
        )}
      </span>
    </Link>
  )
}

function ExpandAllIcon() {
  return (
    <svg
      aria-hidden="true"
      className="size-4"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.5"
      viewBox="0 0 16 16"
    >
      <path d="M5.5 6 8 3.5 10.5 6" />
      <path d="M5.5 10 8 12.5 10.5 10" />
    </svg>
  )
}

function CollapseAllIcon() {
  return (
    <svg
      aria-hidden="true"
      className="size-4"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.5"
      viewBox="0 0 16 16"
    >
      <path d="M5.5 3.5 8 6l2.5-2.5" />
      <path d="M5.5 12.5 8 10l2.5 2.5" />
    </svg>
  )
}

function ToolButton({
  label,
  shortcut,
  onClick,
  children,
}: {
  label: string
  shortcut?: string
  onClick: () => void
  children: React.ReactNode
}) {
  return (
    <Tooltip>
      <TooltipTrigger
        render={
          <Button
            aria-label={label}
            onClick={onClick}
            size="icon-xs"
            variant="ghost"
          />
        }
      >
        {children}
      </TooltipTrigger>
      <TooltipContent size="sm">
        {label}
        {shortcut ? <kbd data-slot="kbd">{shortcut}</kbd> : null}
      </TooltipContent>
    </Tooltip>
  )
}

function isEditableHotkeyTarget(target: EventTarget | null) {
  if (!(target instanceof HTMLElement)) return false
  if (target.isContentEditable) return true
  const tag = target.tagName
  return tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT"
}

export function DocsNav({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname()
  const router = useRouter()
  const nav = React.useMemo(() => getDocsNav(), [])
  const ids = React.useMemo(() => nav.map((group) => group.title), [nav])
  const activeGroup = React.useMemo(
    () =>
      nav.find((group) => group.items?.some((item) => item.url === pathname))
        ?.title,
    [nav, pathname],
  )
  const sections = useSidebarSections(ids, activeGroup ? [activeGroup] : [])
  const [searchOpen, setSearchOpen] = React.useState(false)
  const [query, setQuery] = React.useState("")
  const searchRef = React.useRef<HTMLInputElement>(null)
  const trimmedQuery = query.trim()

  const visibleNav = React.useMemo(() => {
    if (!trimmedQuery) return nav

    return nav
      .map((group) => {
        const groupMatches = matchesQuery(group.title, trimmedQuery)
        const items = group.items?.filter(
          (item) =>
            groupMatches || matchesQuery(item.title, trimmedQuery),
        )
        if (!items?.length) return null
        return { ...group, items }
      })
      .filter((group): group is NonNullable<typeof group> => group != null)
  }, [nav, trimmedQuery])

  const firstMatch = React.useMemo(() => {
    if (!trimmedQuery) return null
    for (const group of visibleNav) {
      const item = group.items?.[0]
      if (item) return item
    }
    return null
  }, [trimmedQuery, visibleNav])

  const firstMatchId = firstMatch
    ? `docs-nav-result-${firstMatch.url.replace(/[^\w]+/g, "-")}`
    : null

  // Open the section of the page you land on.
  const [seenPath, setSeenPath] = React.useState(pathname)
  if (seenPath !== pathname) {
    setSeenPath(pathname)
    if (activeGroup) sections.setOpen(activeGroup, true)
  }

  const openSearch = React.useCallback(() => {
    setSearchOpen(true)
  }, [])

  const closeSearch = React.useCallback(() => {
    setSearchOpen(false)
    setQuery("")
  }, [])

  const handleNavigate = React.useCallback(() => {
    closeSearch()
    onNavigate?.()
  }, [closeSearch, onNavigate])

  const openFirstMatch = React.useCallback(() => {
    if (!firstMatch) return false
    if (firstMatch.external) {
      window.open(firstMatch.url, "_blank", "noreferrer")
      handleNavigate()
      return true
    }
    router.push(firstMatch.url)
    handleNavigate()
    return true
  }, [firstMatch, handleNavigate, router])

  React.useEffect(() => {
    if (!searchOpen) return
    // Defer past the Search button's click focus so the field takes the caret.
    const timer = window.setTimeout(() => {
      searchRef.current?.focus()
    }, 0)
    return () => window.clearTimeout(timer)
  }, [searchOpen])

  // Keep matching sections open while filtering so hits stay visible.
  const setSectionOpen = sections.setOpen
  React.useEffect(() => {
    if (!trimmedQuery) return
    for (const group of visibleNav) {
      setSectionOpen(group.title, true)
    }
  }, [setSectionOpen, trimmedQuery, visibleNav])

  React.useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "k" && (event.metaKey || event.ctrlKey)) {
        event.preventDefault()
        setSearchOpen((open) => {
          if (open) {
            setQuery("")
            return false
          }
          return true
        })
        return
      }

      if (
        event.key.toLowerCase() === "f" &&
        !event.metaKey &&
        !event.ctrlKey &&
        !event.altKey &&
        !isEditableHotkeyTarget(event.target)
      ) {
        event.preventDefault()
        openSearch()
      }
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [openSearch])

  const hover = useFluidHover<HTMLDivElement>({
    nearest: true,
    gapClick: false,
  })

  return (
    <nav
      className="flex flex-col gap-5"
      onPointerEnter={(event) => {
        if (event.pointerType !== "touch") void preloadMercurySprite()
      }}
    >
      <div className="flex items-start justify-between gap-2 px-2">
        <DocsMarkLink onNavigate={handleNavigate} />
        <DocsThemeToggle />
      </div>

      <p className="px-2 text-base text-pretty text-muted-foreground lg:text-sm">
        A component library made for AI agents—so they can build with taste,
        and ship sooner.
      </p>

      <div className="px-2">
        <Button
          className="self-start"
          nativeButton={false}
          render={<a href={`mailto:${CONTACT_EMAIL}`} />}
          size="sm"
          variant="outlined"
        >
          Contact
          <ArrowRightIcon data-icon="inline-end" />
        </Button>
      </div>

      <div className="flex items-center gap-0.5 px-1">
        <ToolButton label="Expand all" onClick={sections.expandAll}>
          <ExpandAllIcon />
        </ToolButton>
        <ToolButton label="Collapse all" onClick={sections.collapseAll}>
          <CollapseAllIcon />
        </ToolButton>
        <ToolButton
          label={searchOpen ? "Close search" : "Search"}
          onClick={() => (searchOpen ? closeSearch() : openSearch())}
          shortcut="F"
        >
          <MagnifyingGlassIcon className="size-4" />
        </ToolButton>
      </div>

      {searchOpen ? (
        <div className="-mt-2 px-2">
          <SidebarInput
            aria-activedescendant={firstMatchId ?? undefined}
            aria-autocomplete="list"
            aria-controls={trimmedQuery ? "docs-nav-results" : undefined}
            aria-expanded={Boolean(trimmedQuery)}
            aria-label="Search pages"
            onChange={(event) => setQuery(event.currentTarget.value)}
            onKeyDown={(event) => {
              if (
                event.key === "Tab" &&
                !event.shiftKey &&
                firstMatchId
              ) {
                const target = document.getElementById(firstMatchId)
                if (target instanceof HTMLElement) {
                  event.preventDefault()
                  target.focus()
                  return
                }
              }
              if (event.key === "Enter") {
                if (!openFirstMatch()) return
                event.preventDefault()
                return
              }
              if (event.key !== "Escape") return
              event.preventDefault()
              if (query) setQuery("")
              else closeSearch()
            }}
            placeholder="Search pages"
            ref={searchRef}
            role="combobox"
            size="sm"
            start={<MagnifyingGlassIcon />}
            type="search"
            value={query}
          />
        </div>
      ) : null}

      <div
        className="relative isolate -mt-2"
        ref={hover.ref}
        {...hover.handlers}
      >
        <FluidHoverHighlight
          hover={hover}
          onFill={fluidHoverTargetHasFill(hover.ref.current)}
        />
        {trimmedQuery && visibleNav.length === 0 ? (
          <p className="px-2 py-1.5 text-base text-muted-foreground lg:text-sm">
            No matches
          </p>
        ) : (
          <ul
            className="flex flex-col gap-0.5"
            id={trimmedQuery ? "docs-nav-results" : undefined}
            role={trimmedQuery ? "listbox" : undefined}
          >
            {visibleNav.map((group) => (
              <SidebarCollapsible
                key={group.title}
                render={<li />}
                {...sections.getProps(group.title)}
              >
                <SidebarCollapsibleTrigger
                  className="relative z-10 h-10 text-base lg:h-8 lg:text-sm"
                  tabIndex={trimmedQuery ? -1 : undefined}
                >
                  {trimmedQuery
                    ? highlightMatches(group.title, trimmedQuery)
                    : group.title}
                </SidebarCollapsibleTrigger>
                <SidebarCollapsibleContent>
                  <SidebarMenuSub>
                    {group.items?.map((item) => {
                      const isActive = pathname === item.url
                      const isSearchTarget = firstMatch?.url === item.url
                      const resultId = trimmedQuery
                        ? `docs-nav-result-${item.url.replace(/[^\w]+/g, "-")}`
                        : undefined

                      return (
                        <SidebarMenuSubItem key={item.url}>
                          <SidebarMenuSubButton
                            aria-current={isActive ? "page" : undefined}
                            aria-selected={
                              trimmedQuery ? isSearchTarget : undefined
                            }
                            className="relative z-10 h-9 justify-between text-foreground/80 data-[size=md]:text-base lg:h-7 lg:data-[size=md]:text-sm"
                            id={resultId}
                            isActive={
                              trimmedQuery ? isSearchTarget : isActive
                            }
                            onClick={handleNavigate}
                            render={
                              <Link
                                href={item.url}
                                rel={item.external ? "noreferrer" : undefined}
                                role={trimmedQuery ? "option" : undefined}
                                target={item.external ? "_blank" : undefined}
                              />
                            }
                          >
                            <span className="min-w-0 truncate">
                              {trimmedQuery
                                ? highlightMatches(item.title, trimmedQuery)
                                : item.title}
                            </span>
                            {item.external ? (
                              <ArrowUpRightIcon className="size-4 shrink-0 opacity-50 lg:size-3.5" />
                            ) : null}
                          </SidebarMenuSubButton>
                        </SidebarMenuSubItem>
                      )
                    })}
                  </SidebarMenuSub>
                </SidebarCollapsibleContent>
              </SidebarCollapsible>
            ))}
          </ul>
        )}
      </div>

      <div className="flex flex-col gap-3 px-2">
        <a
          className="text-base font-medium text-muted-foreground hover:text-foreground lg:text-sm"
          href="/llms.txt"
          onClick={onNavigate}
          rel="noreferrer"
          target="_blank"
        >
          llms.txt
        </a>
        <a
          className="text-base font-medium text-muted-foreground hover:text-foreground lg:text-sm"
          href="https://github.com/AustinTByrd/mercury"
          onClick={onNavigate}
          rel="noreferrer"
          target="_blank"
        >
          GitHub
        </a>
      </div>
    </nav>
  )
}
