import type { Metadata } from "next"
import Link from "next/link"

import {
  LightboxAlbumDemo,
  LightboxGalleryDemo,
  LightboxSingleDemo,
} from "@/app/demos/lightbox-docs"
import { CodeBlock } from "@/components/site/code-block"
import {
  DocsArticle,
  DocsProse,
  DocsSection,
  DocsSubsection,
  DocsTable,
} from "@/components/site/docs-article"
import { PlaygroundFigure, PlaygroundStage } from "@/components/site/playground"
import { getCatalogItem, installCommand } from "@/lib/catalog"

export const metadata: Metadata = {
  title: "Lightbox — Mercury",
  description:
    "ramka lightbox on Mercury tokens: a morph from the thumbnail, swipe, pinch to zoom, pull to dismiss, and Button controls, plus a gallery that builds the whole viewer from an array of images.",
}

const toc = [
  { id: "overview", title: "Overview" },
  {
    id: "gallery",
    title: "Gallery",
    items: [
      { id: "album", title: "Album and overflow" },
      { id: "single", title: "Single image" },
    ],
  },
  { id: "gestures", title: "Gestures and keys" },
  {
    id: "anatomy",
    title: "Anatomy",
    items: [
      { id: "composition", title: "Composition" },
    ],
  },
  { id: "accessibility", title: "Accessibility" },
  { id: "api", title: "API" },
]

const usageSample = `import {
  Lightbox,
  LightboxGallery,
  LightboxTrigger,
  type LightboxGalleryItem,
} from "@/components/ui/lightbox"

const paintings: LightboxGalleryItem[] = [
  {
    src: "/paintings/school-of-athens.webp",
    thumb: "/paintings/school-of-athens-thumb.webp",
    alt: "The School of Athens by Raphael",
    width: 1400,
    height: 1086,
  },
  // …
]

<Lightbox>
  {paintings.map((painting, index) => (
    <LightboxTrigger className="aspect-square" index={index} key={painting.src}>
      {({ imageRef }) => <img ref={imageRef} src={painting.thumb} alt={painting.alt} />}
    </LightboxTrigger>
  ))}
  <LightboxGallery aria-label="Renaissance oil paintings" items={paintings} />
</Lightbox>`

const albumSample = `<Lightbox morphTo="closest">
  {paintings.slice(0, 4).map((painting, index) => (
    <LightboxTrigger
      crossfade={index === 3 ? "both" : undefined}
      index={index}
      key={painting.src}
    >
      {({ imageRef }) => (
        <>
          <img ref={imageRef} src={painting.thumb} alt={painting.alt} />
          {index === 3 ? <span>+{paintings.length - 4}</span> : null}
        </>
      )}
    </LightboxTrigger>
  ))}
  <LightboxGallery aria-label="Renaissance album" items={paintings} />
</Lightbox>`

const compositionSample = `import {
  Lightbox,
  LightboxCaption,
  LightboxContent,
  LightboxItem,
  LightboxMedia,
  LightboxSlide,
  LightboxSlides,
  LightboxTrigger,
  LightboxZoom,
} from "@/components/ui/lightbox"

<Lightbox>
  <LightboxTrigger index={0}>…</LightboxTrigger>
  <LightboxContent aria-label="Floor plan" showZoomControls>
    <LightboxSlides aria-label="Plans" aria-roledescription="carousel">
      <LightboxSlide>
        <LightboxItem index={0} caption="Ground floor">
          <LightboxZoom maxZoom={8}>
            <LightboxMedia width={2400} height={1600}>
              <img src="/plan.png" alt="Ground floor plan" width={2400} height={1600} />
            </LightboxMedia>
          </LightboxZoom>
        </LightboxItem>
      </LightboxSlide>
    </LightboxSlides>
    <LightboxCaption className="absolute inset-x-0 bottom-4 text-center" />
  </LightboxContent>
</Lightbox>`

const handleSample = `const lightbox = createLightboxHandle()

<Button onClick={() => lightbox.open(0)}>View all paintings</Button>

<Lightbox handle={lightbox}>
  <LightboxGallery aria-label="Renaissance oil paintings" items={paintings} />
</Lightbox>`

export default function LightboxPage() {
  const item = getCatalogItem("lightbox")
  if (!item) return null

  return (
    <DocsArticle install={installCommand(item.slug)} lede={item.description} title={item.title} toc={toc}>
      <DocsSection id="gallery" title="Gallery">
        <DocsProse>
          One trigger per thumbnail. Pass <code>width</code> and{" "}
          <code>height</code> so the morph has a shape before the file arrives.
        </DocsProse>
        <PlaygroundFigure code={usageSample}>
          <PlaygroundStage>
            <LightboxGalleryDemo />
          </PlaygroundStage>
        </PlaygroundFigure>
        <DocsSubsection id="album" title="Album and overflow">
          <DocsProse>
            <code>crossfade=&quot;both&quot;</code> on the count tile.{" "}
            <code>morphTo=&quot;closest&quot;</code> closes onto the nearest tile.
          </DocsProse>
          <PlaygroundFigure code={albumSample}>
            <PlaygroundStage>
              <LightboxAlbumDemo />
            </PlaygroundStage>
          </PlaygroundFigure>
        </DocsSubsection>

        <DocsSubsection id="single" title="Single image">
          <DocsProse>
            A gallery of one drops the arrows, counter, and thumbnails and keeps
            zoom and the caption. Use it for a screenshot or figure in an
            article.
          </DocsProse>
          <PlaygroundFigure>
            <PlaygroundStage>
              <LightboxSingleDemo />
            </PlaygroundStage>
          </PlaygroundFigure>
        </DocsSubsection>
      </DocsSection>

      <DocsSection id="gestures" title="Gestures and keys">
        <DocsTable
          headers={["Action", "Touch", "Pointer and keyboard"]}
          rows={[
            ["Next or previous", "Swipe", "Arrow keys, the side buttons, or a thumbnail"],
            ["Zoom", "Pinch or double-tap", "Ctrl + scroll, + and −, or the toolbar"],
            ["Pan while zoomed", "Drag", "Drag or arrow keys"],
            ["Close", "Pull down", "Escape, the close button, or a trackpad swipe down"],
          ]}
        />
        <DocsProse>
          The footer hides while zoomed. On a narrow viewport, swipe and pinch
          replace the buttons.
        </DocsProse>
      </DocsSection>

      <DocsSection id="anatomy" title="Anatomy">
        <DocsSubsection id="composition" title="Composition">
          <DocsProse>
            <code>LightboxGallery</code> is the photo set.{" "}
            <code>LightboxContent</code> is the viewer. Controls are{" "}
            <Link href="/component/button">Buttons</Link>, one surface step up.
          </DocsProse>
          <CodeBlock>{compositionSample}</CodeBlock>
          <DocsProse>
            Open the lightbox from anywhere with a handle. Without a trigger to
            morph from, it fades in.
          </DocsProse>
          <CodeBlock>{handleSample}</CodeBlock>
        </DocsSubsection>
      </DocsSection>

      <DocsSection id="accessibility" title="Accessibility">
        <DocsProse>
          Name it. <code>alt</code> is required. The caption is extra. Reduced
          motion fades instead of morphing.
        </DocsProse>
      </DocsSection>

      <DocsSection id="api" title="API">
        <DocsProse>
          <code>LightboxGallery</code> accepts every ramka <code>Content</code>{" "}
          prop, plus:
        </DocsProse>
        <DocsTable
          headers={["Prop", "Values", "Default"]}
          rows={[
            [
              <code key="p">items</code>,
              "{ src, alt, width, height, thumb?, caption?, id? }[]",
              "—",
            ],
            [<code key="p">showThumbnails</code>, "boolean", <code key="d">true</code>],
            [<code key="p">preload</code>, "number", <code key="d">1</code>],
            [<code key="p">showZoomControls</code>, "boolean", <code key="d">true</code>],
            [<code key="p">showCloseButton</code>, "boolean", <code key="d">true</code>],
            [<code key="p">pullToClose</code>, "boolean", <code key="d">true</code>],
            [
              <code key="p">container</code>,
              "HTMLElement · ref · null",
              <code key="d">body</code>,
            ],
            [<code key="p">keepMounted</code>, "boolean", <code key="d">false</code>],
          ]}
        />
        <DocsProse>
          <code>LightboxTrigger</code> takes <code>index</code>,{" "}
          <code>crossfade</code>, and a render function with{" "}
          <code>imageRef</code> and <code>morphRef</code>.{" "}
          <code>createLightboxHandle</code> returns <code>open</code>,{" "}
          <code>close</code>, and <code>goTo</code>. The full part reference
          is in the{" "}
          <a href="https://ramka.dev/docs" rel="noreferrer" target="_blank">
            ramka docs
          </a>
          .
        </DocsProse>
      </DocsSection>
    </DocsArticle>
  )
}
