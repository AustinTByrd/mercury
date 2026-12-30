"use client"

import * as React from "react"

import { CanvasCorner, CanvasFullscreen } from "@/components/ui/canvas-shell"
import { Image } from "@/components/ui/image"

import type { Work } from "./data"

type StoryContextValue = {
  works: Work[]
  onOpen: (id: string, byKeyboard: boolean) => void
}

const StoryContext = React.createContext<StoryContextValue>({ works: [], onOpen: () => {} })

/** A painting's name in the text. Opens it beside the story. */
function Mention({ id, children }: { id: string; children: React.ReactNode }) {
  const { onOpen } = React.useContext(StoryContext)
  return (
    <button
      className="cursor-pointer rounded-xs text-left underline decoration-muted-foreground/50 underline-offset-4 outline-none hover:decoration-current focus-visible:outline-2 focus-visible:outline-foreground"
      onClick={(event) => onOpen(id, event.detail === 0)}
      type="button"
    >
      {children}
    </button>
  )
}

function Figure({ id }: { id: string }) {
  const { works, onOpen } = React.useContext(StoryContext)
  const work = works.find((item) => item.id === id)
  if (!work) return null
  return (
    <figure className="my-6 flex flex-col gap-3">
      <button
        aria-label={`Open ${work.title}`}
        className="cursor-pointer rounded-lg outline-none focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-foreground"
        onClick={(event) => onOpen(id, event.detail === 0)}
        type="button"
      >
        <Image
          alt={work.image.alt}
          className="w-full rounded-lg"
          height={work.image.height}
          lowSrc={work.image.lowSrc}
          src={work.image.src}
          style={{ aspectRatio: work.image.width / work.image.height }}
          width={work.image.width}
        />
      </button>
      <figcaption className="text-sm text-muted-foreground">
        {work.title}, {work.artist}, {work.date}
      </figcaption>
    </figure>
  )
}

function Heading({ children }: { children: React.ReactNode }) {
  return <h2 className="mt-8 font-display text-2xl">{children}</h2>
}

/** Replace the words with your own. Give a `Mention` or `Figure` the id of a painting. */
function Article() {
  return (
    <>
      <h1 className="pb-4 text-center font-display text-4xl text-balance md:text-5xl">
        How landscape painting moved outdoors
      </h1>
      <p>
        For most of its history, a painting of the countryside was made in a room. Painters
        went out with a pen, came home with drawings, and built the view again on a panel or a
        canvas. What they built was often a place nobody could visit.
      </p>
      <Heading>The farming year</Heading>
      <p>
        In 1565 Pieter Bruegel painted a set of large panels for a merchant in Antwerp, each
        one showing a different part of the year. <Mention id="the-harvesters">The Harvesters</Mention>{" "}
        is late summer. <Mention id="hunters-in-the-snow">The Hunters in the Snow</Mention> is
        the middle of winter. There are no saints or kings in them. The people are small, and
        most of the space goes to the weather.
      </p>
      <Figure id="the-harvesters" />
      <p>
        Look at the peaks behind the hunters. Flanders is flat. Bruegel had crossed the Alps
        about ten years earlier, and he brought the mountains home in his drawings.
      </p>
      <Heading>Moving the cathedral</Heading>
      <p>
        El Greco knew Toledo well enough to paint it from memory, and he changed it anyway. In{" "}
        <Mention id="view-of-toledo">View of Toledo</Mention> the cathedral stands on the wrong
        side of the royal palace. The hill is steeper than the real one, and the sky belongs to
        no particular afternoon.
      </p>
      <Figure id="view-of-toledo" />
      <Heading>Bigger and bigger</Heading>
      <p>
        Thomas Cole sketched the bend in the Connecticut River from the top of Mount Holyoke,
        then painted <Mention id="the-oxbow">The Oxbow</Mention> in New York. He put himself in
        it, working at an easel among the rocks, which is not how it was made.
      </p>
      <Figure id="the-oxbow" />
      <p>
        His student Frederic Church went farther. For{" "}
        <Mention id="heart-of-the-andes">Heart of the Andes</Mention> he made two trips to South
        America and combined his sketches into one valley, three meters wide. People lined up to
        see it.
      </p>
      <Heading>Paint in a tube</Heading>
      <p>
        Until the 1840s, ready-made oil paint came in a pig&apos;s bladder tied shut with string.
        You made a hole to get the paint out, and after that it leaked or dried. In 1841 an
        American painter named John Goffe Rand patented a small metal tube that could be squeezed
        and closed again.
      </p>
      <p>
        A painter could now put a full set of colors in a bag and get on a train. Renoir&apos;s
        son remembered him saying that without paint in tubes there would have been no
        Impressionism.
      </p>
      <Heading>In the field</Heading>
      <p>
        In the summer of 1889 Vincent van Gogh was a patient at the asylum in Saint-Rémy, in the
        south of France. On good days he could work outside the walls. He painted{" "}
        <Mention id="wheat-field-with-cypresses">Wheat Field with Cypresses</Mention> in the
        wind, with paint so thick that you can follow the brush. That September he painted the
        same view again indoors, and it came out calmer.
      </p>
      <Figure id="wheat-field-with-cypresses" />
      <p>
        Bruegel and Van Gogh both painted yellow wheat, 324 years apart. Van Gogh was standing in
        it.
      </p>
    </>
  )
}

/** A page of writing. It moves over when the pane opens, so both can be read. */
export function Story({ works, onOpen, shifted }: StoryContextValue & { shifted: boolean }) {
  const context = React.useMemo(() => ({ works, onOpen }), [onOpen, works])
  return (
    <StoryContext value={context}>
      <div
        className="size-full overflow-y-auto overscroll-contain outline-none transition-[padding] duration-(--duration-standard) ease-(--ease-standard) motion-reduce:transition-none data-shifted:lg:pr-(--pane-room)"
        data-shifted={shifted ? "" : undefined}
      >
        <article className="mx-auto flex max-w-2xl flex-col gap-5 px-5 pt-28 pb-40 text-lg text-pretty lg:pt-32">
          <Article />
        </article>
      </div>
      <CanvasCorner at="bottom-right">
        <CanvasFullscreen />
      </CanvasCorner>
    </StoryContext>
  )
}
