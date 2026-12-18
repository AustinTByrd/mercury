"use client"

import {
  Lightbox,
  LightboxGallery,
  type LightboxGalleryItem,
  LightboxTrigger,
} from "@/components/ui/lightbox"
import { DOCS_PAINTINGS } from "@/lib/docs-paintings"
import { cn } from "@/lib/utils"

const PAINTINGS: LightboxGalleryItem[] = DOCS_PAINTINGS.map((p) => ({
  id: p.id,
  src: p.src,
  thumb: p.thumb,
  alt: p.alt,
  caption: p.caption,
  width: p.width,
  height: p.height,
}))

export function LightboxGalleryDemo() {
  return (
    <Lightbox>
      <div className="grid w-full max-w-md grid-cols-3 gap-2">
        {PAINTINGS.map((painting, index) => (
          <LightboxTrigger className="aspect-square" index={index} key={painting.id}>
            {({ imageRef }) => (
              <img
                alt={painting.alt}
                decoding="async"
                height={painting.height}
                loading="lazy"
                ref={imageRef}
                src={painting.thumb}
                width={painting.width}
              />
            )}
          </LightboxTrigger>
        ))}
      </div>
      <LightboxGallery aria-label="Renaissance oil paintings" items={PAINTINGS} />
    </Lightbox>
  )
}

const TILE_CORNERS = ["rounded-tl-lg", "rounded-tr-lg", "rounded-bl-lg", "rounded-br-lg"]

export function LightboxAlbumDemo() {
  const extra = PAINTINGS.length - 4

  return (
    <Lightbox morphTo="closest">
      <div className="grid aspect-[3/2] w-full max-w-md grid-cols-2 grid-rows-2 gap-0.5">
        {PAINTINGS.slice(0, 4).map((painting, index) => {
          const overflow = index === 3 && extra > 0
          return (
            <LightboxTrigger
              className={cn("min-h-0 rounded-none", TILE_CORNERS[index])}
              crossfade={overflow ? "both" : undefined}
              index={index}
              key={painting.id}
            >
              {({ imageRef }) => (
                <>
                  <img
                    alt={painting.alt}
                    className="absolute inset-0"
                    decoding="async"
                    height={painting.height}
                    loading="lazy"
                    ref={imageRef}
                    src={painting.thumb}
                    width={painting.width}
                  />
                  {overflow ? (
                    <span className="absolute inset-0 flex items-center justify-center bg-black/50 text-xl font-medium text-white">
                      +{extra}
                    </span>
                  ) : null}
                </>
              )}
            </LightboxTrigger>
          )
        })}
      </div>
      <LightboxGallery aria-label="Renaissance album" items={PAINTINGS} />
    </Lightbox>
  )
}

export function LightboxSingleDemo() {
  const painting = PAINTINGS[1]

  return (
    <figure className="flex w-full max-w-md flex-col gap-2">
      <Lightbox>
        <LightboxTrigger className="aspect-[3/2] w-full" index={0}>
          {({ imageRef }) => (
            <img
              alt={painting.alt}
              decoding="async"
              height={painting.height}
              loading="lazy"
              ref={imageRef}
              src={painting.thumb}
              width={painting.width}
            />
          )}
        </LightboxTrigger>
        <LightboxGallery aria-label={painting.alt} items={[painting]} />
      </Lightbox>
      <figcaption className="text-xs text-muted-foreground">
        The Birth of Venus — Sandro Botticelli, c. 1484–1486. Click to open.
      </figcaption>
    </figure>
  )
}
