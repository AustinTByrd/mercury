"use client"

import * as React from "react"
import { CheckIcon, LinkIcon, ViewfinderCircleIcon } from "@heroicons/react/16/solid"

import { Button } from "@/components/ui/button"
import { Image } from "@/components/ui/image"
import { Lightbox, LightboxGallery, LightboxTrigger } from "@/components/ui/lightbox"
import { Pane, PaneBody, PaneHeader, PaneTabs } from "@/components/ui/pane"
import { Tabs, TabsItem, TabsPanel } from "@/components/ui/tabs"
import { Textarea } from "@/components/ui/textarea"

import { formatSize, sameTime, subjectLabel, type Work } from "./data"
import { useCopyLink } from "./use-copy-link"

const TABS = ["About", "Details", "Notes"]

function Thumb({ work, className }: { work: Work; className?: string }) {
  return (
    <Image
      alt=""
      className={className}
      fit="cover"
      height={work.image.height}
      lowSrc={work.image.lowSrc}
      src={work.image.thumb}
      width={work.image.width}
    />
  )
}

function About({
  work,
  works,
  onOpen,
}: {
  work: Work
  works: Work[]
  onOpen: (id: string) => void
}) {
  const alike = works.filter((other) => other.subject === work.subject && other.id !== work.id)
  return (
    <PaneBody>
      <Lightbox>
        <LightboxTrigger className="w-full rounded-lg" index={0}>
          {({ imageRef }) => (
            <Image
              alt={work.image.alt}
              className="max-h-96 w-full rounded-lg"
              fit="cover"
              height={work.image.height}
              lowSrc={work.image.lowSrc}
              ref={imageRef}
              src={work.image.src}
              style={{ aspectRatio: work.image.width / work.image.height }}
              width={work.image.width}
            />
          )}
        </LightboxTrigger>
        <LightboxGallery aria-label={work.title} items={[work.image]} />
      </Lightbox>
      <p className="text-base">{work.about}</p>
      <section className="flex flex-col gap-3">
        <h3 className="font-display text-xl">Around the same time</h3>
        <ul className="-mx-5 flex snap-x scroll-px-5 gap-3 overflow-x-auto px-5 py-1">
          {sameTime(work, works).map((other) => (
            <li className="w-32 shrink-0 snap-start" key={other.id}>
              <button
                className="flex w-full cursor-pointer flex-col gap-2 rounded-lg text-left outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
                onClick={() => onOpen(other.id)}
                type="button"
              >
                <Thumb className="h-32 w-full rounded-lg" work={other} />
                <span className="flex w-full flex-col text-sm">
                  <span className="truncate">{other.title}</span>
                  <span className="truncate text-muted-foreground">{other.date}</span>
                </span>
              </button>
            </li>
          ))}
        </ul>
      </section>
      {alike.length > 0 ? (
        <section className="flex flex-col gap-3">
          <h3 className="font-display text-xl">More {subjectLabel(work.subject).toLowerCase()}</h3>
          <ul className="-mx-2 flex flex-col">
            {alike.map((other) => (
              <li key={other.id}>
                <button
                  className="flex w-full cursor-pointer items-center gap-3 rounded-lg p-2 text-left outline-none hover:bg-hover focus-visible:outline-2 focus-visible:outline-foreground"
                  onClick={() => onOpen(other.id)}
                  type="button"
                >
                  <Thumb className="size-12 shrink-0 rounded-sm" work={other} />
                  <span className="flex min-w-0 flex-col text-sm">
                    <span className="truncate">{other.title}</span>
                    <span className="truncate text-muted-foreground">
                      {other.artist}, {other.date}
                    </span>
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </section>
      ) : null}
    </PaneBody>
  )
}

function Details({ work }: { work: Work }) {
  const rows = [
    ["Artist", work.artist],
    ["Date", work.date[0].toUpperCase() + work.date.slice(1)],
    ["Subject", subjectLabel(work.subject)],
    ["Made with", work.medium],
    ["Size", formatSize(work)],
    ["Where it is", work.place],
  ]
  return (
    <PaneBody>
      <dl className="flex flex-col divide-y divide-border">
        {rows.map(([label, value]) => (
          <div className="grid grid-cols-[7rem_minmax(0,1fr)] gap-4 py-3 text-sm" key={label}>
            <dt className="text-muted-foreground">{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
    </PaneBody>
  )
}

export function WorkPane({
  work,
  works,
  note,
  size,
  onNoteChange,
  onOpen,
  onShowOnBoard,
  onClose,
  ref,
}: {
  work: Work | null
  works: Work[]
  note: string
  size: number
  onNoteChange: (note: string) => void
  onOpen: (id: string) => void
  onShowOnBoard: () => void
  onClose: () => void
  ref?: React.Ref<HTMLDivElement>
}) {
  const id = React.useId()
  const [tab, setTab] = React.useState(0)
  const { copied, copy } = useCopyLink()

  return (
    <Pane
      defaultSize={size}
      label={work?.title ?? "Painting"}
      mode="float"
      onOpenChange={(open) => {
        if (!open) onClose()
      }}
      open={work != null}
      ref={ref}
    >
      {work ? (
        // A new painting starts at the top.
        <React.Fragment key={work.id}>
          <PaneHeader
            description={`${work.artist}, ${work.date}`}
            media={<Thumb className="size-12 rounded-lg" work={work} />}
            title={work.title}
          >
            <Button className="flex-1" onClick={onShowOnBoard} pill size="lg" variant="primary">
              <ViewfinderCircleIcon data-icon="inline-start" />
              Show on board
            </Button>
            <Button className="flex-1" onClick={copy} pill size="lg">
              {copied ? (
                <CheckIcon data-icon="inline-start" />
              ) : (
                <LinkIcon data-icon="inline-start" />
              )}
              {copied ? "Link copied" : "Copy link"}
            </Button>
          </PaneHeader>
          <PaneTabs value={tab}>
            <Tabs aria-label="Painting" idPrefix={id} onSelect={setTab} selectedIndex={tab}>
              {TABS.map((label, index) => (
                <TabsItem index={index} key={label} label={label} />
              ))}
            </Tabs>
          </PaneTabs>
          <TabsPanel idPrefix={id} index={0} selectedIndex={tab}>
            <About onOpen={onOpen} work={work} works={works} />
          </TabsPanel>
          <TabsPanel idPrefix={id} index={1} selectedIndex={tab}>
            <Details work={work} />
          </TabsPanel>
          <TabsPanel idPrefix={id} index={2} selectedIndex={tab}>
            <PaneBody>
              <Textarea
                aria-label={`Notes on ${work.title}`}
                onChange={(event) => onNoteChange(event.target.value)}
                placeholder="What do you notice?"
                rows={8}
                value={note}
              />
            </PaneBody>
          </TabsPanel>
        </React.Fragment>
      ) : null}
    </Pane>
  )
}
