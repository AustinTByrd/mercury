"use client"

import * as React from "react"
import { InboxIcon, MagnifyingGlassIcon } from "@heroicons/react/16/solid"

import { AppShell } from "@/components/ui/app-shell"
import { Button } from "@/components/ui/button"
import { Empty } from "@/components/ui/empty"
import { Input } from "@/components/ui/input"
import {
  SidebarGroup,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar"
import { Tabs, TabsItem } from "@/components/ui/tabs"
import { toast } from "@/components/ui/toast"
import { cn } from "@/lib/utils"

import { ConversationList, focusRow } from "./conversation-list"
import { ConversationView } from "./conversation-view"
import { sampleConversations, sendReply, type Conversation } from "./data"
import { useOpen } from "./use-open"

/** Matches the @2xl container query below. */
const SPLIT_WIDTH = 672

const VIEWS = ["Inbox", "Unread", "Archived"]

const EMPTY = [
  { title: "Your inbox is empty", description: "New messages show up here." },
  { title: "Nothing unread", description: "New messages show up here." },
  { title: "Nothing archived", description: "Archive a conversation to move it here." },
]

function matches(item: Conversation, search: string) {
  const query = search.trim().toLowerCase()
  const text = [item.person, item.company, item.subject, ...item.messages.map(({ text }) => text)]
  return query === "" || text.join(" ").toLowerCase().includes(query)
}

function Nav() {
  return (
    <SidebarGroup>
      <SidebarGroupContent>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton isActive tooltip="Inbox">
              <InboxIcon />
              <span>Inbox</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarGroupContent>
    </SidebarGroup>
  )
}

/** True when the list and the conversation take turns instead of sharing. */
function useOneColumn(ref: React.RefObject<HTMLElement | null>) {
  const [one, setOne] = React.useState(false)
  React.useLayoutEffect(() => {
    const el = ref.current
    if (!el) return
    const measure = () => setOne(el.clientWidth < SPLIT_WIDTH)
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(el)
    return () => observer.disconnect()
  }, [ref])
  return one
}

export function Inbox({ initial = sampleConversations }: { initial?: Conversation[] }) {
  const splitRef = React.useRef<HTMLDivElement>(null)
  const headingRef = React.useRef<HTMLHeadingElement>(null)
  const oneColumn = useOneColumn(splitRef)
  const { id: openId, open, close } = useOpen()
  const [list, setList] = React.useState(initial)
  const [drafts, setDrafts] = React.useState<Record<string, string>>({})
  const [view, setView] = React.useState(0)
  const [search, setSearch] = React.useState("")
  // Read here while Unread is showing, so they stay until you leave the view.
  const [readHere, setReadHere] = React.useState<string[]>([])
  const [seenId, setSeenId] = React.useState<string | null>(null)

  const update = (id: string, change: Partial<Conversation>) =>
    setList((current) => current.map((item) => (item.id === id ? { ...item, ...change } : item)))

  // Opening reads it, whether by a click, the arrow keys, or a link.
  if (openId !== seenId) {
    setSeenId(openId)
    if (list.some((item) => item.id === openId && item.unread)) {
      setList(list.map((item) => (item.id === openId ? { ...item, unread: false } : item)))
      setReadHere([...readHere, openId as string])
    }
  }

  const visible = list.filter((item) => {
    if (item.archived !== (view === 2) || !matches(item, search)) return false
    return view !== 1 || item.unread || readHere.includes(item.id)
  })
  const unreadCount = list.filter((item) => item.unread && !item.archived).length
  const current = list.find((item) => item.id === openId) ?? null
  const index = visible.findIndex((item) => item.id === openId)
  const step = (offset: number) => {
    const next = index < 0 ? undefined : visible[index + offset]
    return next ? () => open(next.id) : undefined
  }

  // In one column, focus follows the screen: into the conversation, then back
  // to the row it came from.
  const previous = React.useRef<string | null>(null)
  // The row to land on when the one it came from has left the list.
  const landing = React.useRef<string | null>(null)
  React.useEffect(() => {
    const from = landing.current ?? previous.current
    const opened = previous.current === null
    previous.current = openId
    landing.current = null
    // Reaching the first or last one disables the button that had focus.
    const active = document.activeElement
    if (openId && !opened && (active === document.body || active?.matches(":disabled"))) {
      headingRef.current?.focus({ preventScroll: true })
    }
    if (!oneColumn) return
    if (openId && opened) headingRef.current?.focus({ preventScroll: true })
    else if (!openId && from) focusRow(from)
  }, [oneColumn, openId])

  const toggleArchived = (id: string) => {
    const item = list.find((entry) => entry.id === id)
    if (!item) return
    const at = visible.findIndex((entry) => entry.id === id)
    const next = visible[at + 1] ?? visible[at - 1]
    const inList = document.activeElement?.closest("[data-conversation]")
    if (id === openId) {
      if (next && !oneColumn) {
        open(next.id)
      } else {
        landing.current = next?.id ?? null
        close()
      }
    }
    if (inList && next) focusRow(next.id)
    update(id, { archived: !item.archived })
    toast(item.archived ? "Moved to inbox" : "Conversation archived", {
      action: { label: "Undo", onClick: () => update(id, { archived: item.archived }) },
    })
  }

  const toggleUnread = (id: string) => {
    const item = list.find((entry) => entry.id === id)
    if (!item) return
    update(id, { unread: !item.unread })
    if (item.unread) setReadHere((ids) => [...ids, id])
    else if (oneColumn && id === openId) close()
  }

  const setDraft = (id: string, value: string) =>
    setDrafts((all) => ({ ...all, [id]: value }))

  return (
    <AppShell
      brand={<span className="text-sm font-medium">Northwind</span>}
      nav={<Nav />}
      title="Inbox"
    >
      <div
        className="@container/split relative flex min-h-0 flex-1 overflow-hidden"
        ref={splitRef}
      >
        <div
          className="flex w-full shrink-0 flex-col border-border @2xl/split:w-80 @2xl/split:border-r @5xl/split:w-96"
          inert={oneColumn && current != null}
        >
          <div className="flex shrink-0 flex-col gap-2 border-b border-border px-3 py-2">
            <Tabs
              aria-label="Views"
              onSelect={(next) => {
                setView(next)
                setReadHere([])
              }}
              selectedIndex={view}
              size="sm"
            >
              {VIEWS.map((label, position) => (
                <TabsItem
                  index={position}
                  key={label}
                  label={position === 1 && unreadCount > 0 ? `${label} (${unreadCount})` : label}
                />
              ))}
            </Tabs>
            <Input
              aria-label="Search conversations"
              onChange={(event) => setSearch(event.currentTarget.value)}
              placeholder="Search conversations"
              size="sm"
              start={<MagnifyingGlassIcon />}
              type="search"
              value={search}
              variant="filled"
            />
          </div>
          <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain" data-slot="inbox-scroll">
            {visible.length > 0 ? (
              <ConversationList
                conversations={visible}
                drafts={drafts}
                onArchive={toggleArchived}
                onEnter={() => headingRef.current?.focus({ preventScroll: true })}
                onOpen={open}
                onToggleUnread={toggleUnread}
                openId={openId}
                openOnMove={!oneColumn}
              />
            ) : search ? (
              <Empty
                actions={<Button onClick={() => setSearch("")}>Clear search</Button>}
                description="Try a name, a company, or a word from the message."
                title="No conversations match"
              />
            ) : (
              <Empty {...EMPTY[view]} />
            )}
          </div>
        </div>
        <section
          aria-label="Conversation"
          className={cn(
            "absolute inset-0 z-10 flex min-w-0 flex-col bg-background @2xl/split:static @2xl/split:flex-1",
            "@max-2xl/split:motion-safe:transition-[translate,opacity] @max-2xl/split:motion-safe:duration-(--duration-standard) @max-2xl/split:motion-safe:ease-(--ease-enter) @max-2xl/split:motion-safe:starting:translate-x-8 @max-2xl/split:motion-safe:starting:opacity-0",
            !current && "@max-2xl/split:hidden"
          )}
          onKeyDown={(event) => {
            // Tooltips and menus opened from here bubble through React.
            if (event.key !== "Escape" || !event.currentTarget.contains(event.target as Node)) return
            if (oneColumn) close()
            else if (openId) focusRow(openId)
          }}
        >
          {current ? (
            <ConversationView
              conversation={current}
              draft={drafts[current.id] ?? ""}
              headingRef={headingRef}
              onArchive={() => toggleArchived(current.id)}
              onBack={close}
              onDraft={(value) => setDraft(current.id, value)}
              onNext={step(1)}
              onPrevious={step(-1)}
              onSend={async (text) => {
                const { id } = current
                const message = await sendReply(id, text)
                setList((all) =>
                  all.map((item) =>
                    item.id === id ? { ...item, messages: [...item.messages, message] } : item
                  )
                )
                setDraft(id, "")
              }}
              onToggleUnread={() => toggleUnread(current.id)}
            />
          ) : (
            <div className="flex flex-1 items-center justify-center">
              <Empty
                description="Pick one from the list, or use the arrow keys."
                title="No conversation open"
              />
            </div>
          )}
        </section>
      </div>
    </AppShell>
  )
}
