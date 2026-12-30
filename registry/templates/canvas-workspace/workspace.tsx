"use client"

import * as React from "react"
import { CheckIcon, LinkIcon } from "@heroicons/react/16/solid"

import { ImageWall } from "@/components/image-canvas/image-wall"
import {
  CanvasButton,
  CanvasCorner,
  CanvasFullscreen,
  CanvasShell,
  CanvasSwitcher,
  CanvasZoom,
} from "@/components/ui/canvas-shell"

import { Board, type SubjectFilter } from "./board"
import { COLLECTIONS, WORKS, type Work } from "./data"
import { Nav } from "./nav"
import { Search } from "./search"
import { Story } from "./story"
import { useCopyLink } from "./use-copy-link"
import { useLocation, VIEWS, type View } from "./use-location"
import { WorkPane } from "./work-pane"

/** How wide the pane opens. */
const PANE_SIZE = 480

function CopyLink() {
  const { copied, copy } = useCopyLink()
  return (
    <CanvasButton
      icon={copied ? <CheckIcon /> : <LinkIcon />}
      label={copied ? "Link copied" : "Copy link"}
      onClick={copy}
      showLabel="never"
    />
  )
}

/** Three views of the same paintings, with a pane that opens over any of them. */
export function Workspace({ works = WORKS }: { works?: Work[] }) {
  const { view, workId, setView, open, close } = useLocation()
  const [collectionId, setCollectionId] = React.useState("all")
  const [subject, setSubject] = React.useState<SubjectFilter>("all")
  const [located, setLocated] = React.useState(0)
  const [notes, setNotes] = React.useState<Record<string, string>>({})
  // A view stays as you left it once it has been opened.
  const [visited, setVisited] = React.useState<View[]>([view])
  if (!visited.includes(view)) setVisited([...visited, view])

  const id = React.useId()
  const paneRef = React.useRef<HTMLDivElement>(null)
  const focusPane = React.useRef(false)
  const work = works.find((item) => item.id === workId) ?? null

  const collection = React.useMemo(() => {
    const { includes } = COLLECTIONS.find((item) => item.id === collectionId) ?? COLLECTIONS[0]
    return works.filter(includes)
  }, [collectionId, works])
  const images = React.useMemo(() => collection.map((item) => item.image), [collection])

  // Opening with the keyboard moves into the pane. A press leaves focus where it is.
  React.useEffect(() => {
    if (workId && focusPane.current) paneRef.current?.focus()
    focusPane.current = false
  }, [workId])

  const openWork = React.useCallback(
    (next: string, byKeyboard = false) => {
      focusPane.current = byKeyboard
      open(next)
    },
    [open]
  )

  const showOnBoard = (next: string) => {
    if (!collection.some((item) => item.id === next)) setCollectionId("all")
    setSubject("all")
    setLocated((count) => count + 1)
    open(next, "board")
  }

  const panels: Record<View, React.ReactNode> = {
    board: (
      <>
        <h1 className="sr-only">Board</h1>
        <Board
          located={located}
          onOpen={openWork}
          onSubjectChange={setSubject}
          openId={work?.id ?? null}
          paneSize={PANE_SIZE}
          subject={subject}
          works={collection}
        />
      </>
    ),
    gallery: (
      <>
        <h1 className="sr-only">Gallery</h1>
        <ImageWall images={images} key={collectionId} label="Gallery">
          <CanvasCorner at="bottom-right" className="max-md:hidden">
            <CanvasZoom />
            <CanvasFullscreen />
          </CanvasCorner>
        </ImageWall>
      </>
    ),
    story: <Story onOpen={openWork} shifted={work != null} works={works} />,
  }

  return (
    <CanvasShell
      onKeyDown={(event) => {
        // Escape closes the pane from the canvas too. Menus and dialogs handle their own.
        if (event.key !== "Escape" || event.defaultPrevented || !work) return
        if (event.currentTarget.contains(event.target as Node)) close()
      }}
      paneOpen={work != null}
      style={{ "--pane-room": `${PANE_SIZE + 24}px` } as React.CSSProperties}
    >
      <CanvasCorner at="top-left">
        <Nav collectionId={collectionId} onCollectionChange={setCollectionId} />
      </CanvasCorner>
      <CanvasCorner at="top-right">
        <Search
          onPick={(next) => (view === "board" ? showOnBoard(next) : openWork(next))}
          paneRef={paneRef}
          works={works}
        />
        <CopyLink />
      </CanvasCorner>

      {VIEWS.map(({ value }, index) =>
        visited.includes(value) ? (
          <React.Activity key={value} mode={value === view ? "visible" : "hidden"}>
            <div
              aria-labelledby={`${id}-tab-${index}`}
              className="absolute inset-0 transition-opacity duration-(--duration-standard) ease-(--ease-standard) motion-reduce:transition-none starting:opacity-0"
              id={`${id}-panel-${index}`}
              role="tabpanel"
            >
              {panels[value]}
            </div>
          </React.Activity>
        ) : null
      )}

      <CanvasCorner at="bottom-left">
        <CanvasSwitcher
          idPrefix={id}
          label="Views"
          onValueChange={setView}
          value={view}
          views={VIEWS}
        />
      </CanvasCorner>

      <WorkPane
        note={work ? (notes[work.id] ?? "") : ""}
        onClose={close}
        onNoteChange={(note) => {
          if (work) setNotes((all) => ({ ...all, [work.id]: note }))
        }}
        onOpen={openWork}
        onShowOnBoard={() => {
          if (work) showOnBoard(work.id)
        }}
        ref={paneRef}
        size={PANE_SIZE}
        work={work}
        works={works}
      />
    </CanvasShell>
  )
}
