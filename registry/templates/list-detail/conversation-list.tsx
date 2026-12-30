"use client"

import * as React from "react"

import { cn } from "@/lib/utils"

import { formatDay, type Conversation } from "./data"

export function focusRow(id: string) {
  const row = document.querySelector<HTMLElement>(`[data-conversation="${CSS.escape(id)}"]`)
  // Scrolls only when the row is out of view, so the list keeps its place.
  row?.focus({ preventScroll: true })
  row?.scrollIntoView({ block: "nearest" })
}

export function ConversationList({
  conversations,
  drafts,
  openId,
  openOnMove,
  onOpen,
  onEnter,
  onArchive,
  onToggleUnread,
}: {
  conversations: Conversation[]
  drafts: Record<string, string>
  openId: string | null
  /** Arrow keys open as they go, when the conversation is beside the list. */
  openOnMove: boolean
  onOpen: (id: string) => void
  /** Enter on the open row. */
  onEnter: () => void
  onArchive: (id: string) => void
  onToggleUnread: (id: string) => void
}) {
  const [focusedId, setFocusedId] = React.useState<string | null>(null)
  const has = (id: string | null) => conversations.some((item) => item.id === id)
  // One row is in the tab order. The arrow keys reach the rest.
  const tabId = has(focusedId) ? focusedId : has(openId) ? openId : conversations[0]?.id

  const onKeyDown = (event: React.KeyboardEvent<HTMLUListElement>) => {
    if (event.metaKey || event.ctrlKey || event.altKey) return
    const index = conversations.findIndex((item) => item.id === tabId)
    const last = conversations.length - 1
    const target = {
      ArrowDown: Math.min(last, index + 1),
      ArrowUp: Math.max(0, index - 1),
      Home: 0,
      End: last,
    }[event.key]

    if (target !== undefined) {
      event.preventDefault()
      const next = conversations[target]
      const row = event.currentTarget.querySelector<HTMLElement>(
        `[data-conversation="${CSS.escape(next.id)}"]`
      )
      row?.focus({ preventScroll: true })
      row?.scrollIntoView({ block: "nearest" })
      if (openOnMove) onOpen(next.id)
    } else if (tabId && event.key === "e") {
      onArchive(tabId)
    } else if (tabId && event.key === "u") {
      onToggleUnread(tabId)
    }
  }

  return (
    <ul
      aria-label="Conversations"
      className="flex flex-col gap-px p-1.5"
      onKeyDown={onKeyDown}
    >
      {conversations.map((conversation) => {
        const { id, person, subject, unread, messages } = conversation
        const latest = messages[messages.length - 1]
        const draft = drafts[id]?.trim()
        const open = id === openId
        return (
          <li key={id}>
            <a
              aria-current={open || undefined}
              className={cn(
                "grid grid-cols-[0.5rem_minmax(0,1fr)_auto] gap-x-2.5 rounded-sm px-2.5 py-2.5 text-sm outline-none select-none focus-visible:bg-hover-light in-data-[focus-style=ring]:focus-visible:ring-2 in-data-[focus-style=ring]:focus-visible:ring-ring",
                open ? "bg-hover focus-visible:bg-hover" : "hover:bg-hover-light"
              )}
              data-conversation={id}
              href={`#${id}`}
              onClick={(event) => {
                // Leave opening in a new tab to the browser.
                if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
                event.preventDefault()
                if (open && event.detail === 0) onEnter()
                else onOpen(id)
              }}
              onFocus={() => setFocusedId(id)}
              tabIndex={id === tabId ? 0 : -1}
            >
              <span className="flex h-5 items-center">
                {unread ? (
                  <span className="size-2 rounded-full bg-foreground">
                    <span className="sr-only">Unread</span>
                  </span>
                ) : null}
              </span>
              <span className={cn("truncate", unread && "font-medium")}>{person}</span>
              <time
                className="text-xs leading-5 text-muted-foreground tabular-nums"
                dateTime={latest.date}
              >
                {formatDay(latest.date)}
              </time>
              <span className={cn("col-span-2 col-start-2 truncate", unread && "font-medium")}>
                {subject}
              </span>
              <span className="col-span-2 col-start-2 truncate text-muted-foreground">
                {draft ? `Draft: ${draft}` : `${latest.from ? "" : "You: "}${latest.text}`}
              </span>
            </a>
          </li>
        )
      })}
    </ul>
  )
}
