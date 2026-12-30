"use client"

import * as React from "react"
import { MagnifyingGlassIcon } from "@heroicons/react/16/solid"

import { CanvasButton } from "@/components/ui/canvas-shell"
import {
  Combobox,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
} from "@/components/ui/combobox"
import { Dialog, DialogContent, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Image } from "@/components/ui/image"

import type { Work } from "./data"

const isApple = () => /Mac|iPhone|iPad/.test(navigator.platform)
const never = () => () => {}

/** The search button and its dialog. Command or Control with K opens it from anywhere. */
export function Search({
  works,
  onPick,
  paneRef,
}: {
  works: Work[]
  onPick: (id: string) => void
  /** Focus goes here after a pick, and back to the button otherwise. */
  paneRef: React.RefObject<HTMLDivElement | null>
}) {
  const [open, setOpen] = React.useState(false)
  const picked = React.useRef(false)
  const apple = React.useSyncExternalStore(never, isApple, () => true)

  React.useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key.toLowerCase() !== "k" || !(event.metaKey || event.ctrlKey)) return
      event.preventDefault()
      picked.current = false
      setOpen((value) => !value)
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [])

  return (
    <Dialog
      onOpenChange={(next) => {
        if (next) picked.current = false
        setOpen(next)
      }}
      open={open}
    >
      <DialogTrigger
        render={
          <CanvasButton
            end={
              <kbd className="pl-1 font-sans text-xs text-muted-foreground">
                {apple ? "⌘K" : "Ctrl K"}
              </kbd>
            }
            icon={<MagnifyingGlassIcon />}
            label="Search"
            showLabel="wide"
          />
        }
      />
      <DialogContent
        className="gap-0 overflow-hidden p-0"
        finalFocus={() => (picked.current && paneRef.current) || true}
        showCloseButton={false}
      >
        <DialogTitle className="sr-only">Search paintings</DialogTitle>
        <Combobox
          autoHighlight
          inline
          items={works}
          itemToStringLabel={(work: Work) => `${work.title} ${work.artist} ${work.date}`}
          onValueChange={(work: Work | null) => {
            if (!work) return
            picked.current = true
            setOpen(false)
            onPick(work.id)
          }}
          open
          value={null}
        >
          <div className="flex h-12 items-center gap-1 border-b border-border px-4">
            <MagnifyingGlassIcon aria-hidden="true" className="size-4 text-muted-foreground" />
            <ComboboxInput
              aria-label="Search paintings"
              placeholder="Search by title, artist, or year"
            />
          </div>
          <div className="h-80 overflow-y-auto overscroll-contain p-2">
            <ComboboxEmpty>No paintings match.</ComboboxEmpty>
            <ComboboxList aria-label="Paintings">
              {(work: Work) => (
                <ComboboxItem key={work.id} value={work}>
                  <Image
                    alt=""
                    className="size-10 shrink-0 rounded-sm"
                    fit="cover"
                    height={40}
                    src={work.image.thumb}
                    width={40}
                  />
                  <span className="flex min-w-0 flex-col justify-center">
                    <span className="truncate">{work.title}</span>
                    <span className="truncate text-xs text-muted-foreground">
                      {work.artist}, {work.date}
                    </span>
                  </span>
                </ComboboxItem>
              )}
            </ComboboxList>
          </div>
        </Combobox>
      </DialogContent>
    </Dialog>
  )
}
