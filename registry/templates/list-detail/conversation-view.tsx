"use client"

import * as React from "react"
import {
  ArchiveBoxIcon,
  ArrowLeftIcon,
  ChevronDownIcon,
  ChevronUpIcon,
  EnvelopeIcon,
  EnvelopeOpenIcon,
  InboxArrowDownIcon,
} from "@heroicons/react/16/solid"

import { Avatar } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"

import { formatTime, ME, type Conversation } from "./data"
import { Reply } from "./reply"

function IconAction({
  label,
  disabled,
  onClick,
  children,
}: {
  label: string
  disabled?: boolean
  onClick?: () => void
  children: React.ReactNode
}) {
  return (
    <Tooltip>
      <TooltipTrigger
        render={
          <Button
            aria-label={label}
            disabled={disabled}
            onClick={onClick}
            size="icon-sm"
            variant="ghost"
          />
        }
      >
        {children}
      </TooltipTrigger>
      <TooltipContent>{label}</TooltipContent>
    </Tooltip>
  )
}

export function ConversationView({
  conversation,
  draft,
  headingRef,
  onBack,
  onPrevious,
  onNext,
  onArchive,
  onToggleUnread,
  onDraft,
  onSend,
}: {
  conversation: Conversation
  draft: string
  headingRef: React.Ref<HTMLHeadingElement>
  onBack: () => void
  /** Missing at the first conversation. */
  onPrevious?: () => void
  /** Missing at the last conversation. */
  onNext?: () => void
  onArchive: () => void
  onToggleUnread: () => void
  onDraft: (value: string) => void
  onSend: (text: string) => Promise<void>
}) {
  const { id, person, company, subject, unread, archived, messages } = conversation
  const scrollRef = React.useRef<HTMLDivElement>(null)
  const shown = React.useRef({ id, count: messages.length })

  // A reply you send scrolls into view. Another conversation starts at its top.
  React.useEffect(() => {
    const sent = shown.current.id === id && messages.length > shown.current.count
    shown.current = { id, count: messages.length }
    if (sent) scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight })
  }, [id, messages.length])

  return (
    <>
      <div className="flex h-12 shrink-0 items-center gap-0.5 border-b border-border px-3">
        <Button aria-label="Back to inbox" className="@2xl/split:hidden" onClick={onBack} size="sm" variant="ghost">
          <ArrowLeftIcon data-icon="inline-start" />
          Inbox
        </Button>
        <div className="flex-1 @2xl/split:hidden" />
        <IconAction label={archived ? "Move to inbox" : "Archive"} onClick={onArchive}>
          {archived ? <InboxArrowDownIcon /> : <ArchiveBoxIcon />}
        </IconAction>
        <IconAction label={unread ? "Mark as read" : "Mark as unread"} onClick={onToggleUnread}>
          {unread ? <EnvelopeOpenIcon /> : <EnvelopeIcon />}
        </IconAction>
        <div className="hidden flex-1 @2xl/split:block" />
        <IconAction disabled={!onPrevious} label="Previous conversation" onClick={onPrevious}>
          <ChevronUpIcon />
        </IconAction>
        <IconAction disabled={!onNext} label="Next conversation" onClick={onNext}>
          <ChevronDownIcon />
        </IconAction>
      </div>
      <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain" key={id} ref={scrollRef}>
        <div className="mx-auto flex w-full max-w-2xl flex-col gap-6 px-4 py-6 sm:px-6">
          <div className="flex flex-col gap-1">
            <h1
              className="font-display text-2xl text-balance outline-none"
              ref={headingRef}
              tabIndex={-1}
            >
              {subject}
            </h1>
            <p className="text-sm text-muted-foreground">
              {person}, {company}
            </p>
          </div>
          <ol className="flex flex-col gap-6">
            {messages.map((message) => (
              <li className="flex gap-3" key={message.id}>
                <Avatar aria-hidden="true" name={message.from ?? ME} size="sm" />
                <div className="flex min-w-0 flex-1 flex-col gap-1">
                  <p className="flex items-baseline gap-2 text-sm">
                    <span className="truncate font-medium">{message.from ?? "You"}</span>
                    <time
                      className="shrink-0 text-xs text-muted-foreground tabular-nums"
                      dateTime={message.date}
                    >
                      {formatTime(message.date)}
                    </time>
                  </p>
                  <p className="text-sm leading-relaxed wrap-anywhere whitespace-pre-line">
                    {message.text}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
      <Reply key={`reply-${id}`} onChange={onDraft} onSend={onSend} person={person} value={draft} />
    </>
  )
}
