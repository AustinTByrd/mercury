import type { Metadata } from "next"

import {
  ImageAspectFallbackDemo,
  ImageBlurUpDemo,
  ImageBorderDemo,
} from "@/app/demos/image-docs"
import { CodeBlock } from "@/components/site/code-block"
import {
  DocsArticle,
  DocsProse,
  DocsSection,
  DocsSubsection,
  DocsTable,
} from "@/components/site/docs-article"
import { getCatalogItem, installCommand } from "@/lib/catalog"

export const metadata: Metadata = {
  title: "Image — Mercury",
  description:
    "Portable image frame with an 8% inset hairline border (--media-border), native lazy loading, and progressive blur-up reveal.",
}

const toc = [
  { id: "overview", title: "Overview" },
  { id: "anatomy", title: "Anatomy" },
  { id: "blur-up", title: "Progressive blur-up" },
  {
    id: "variants",
    title: "Variants",
    items: [
      { id: "border", title: "Inset border" },
      { id: "aspect", title: "Aspect & error state" },
    ],
  },
  { id: "loader", title: "App-wide low-res loader & next/image" },
  { id: "api", title: "API" },
]

const usageSample = `import { Image } from "@/components/ui/image"

<Image
  alt="The School of Athens by Raphael"
  aspect="video"
  className="rounded-xl"
  lowSrc="/paintings/school-of-athens-lqip.webp"
  src="/paintings/school-of-athens.webp"
/>`

const loaderSample = `import NextImage from "next/image"
import { Image, ImageConfigProvider } from "@/components/ui/image"

// Derive tiny previews automatically for every <Image /> in the app:
<ImageConfigProvider
  lowResLoader={(src) =>
    \`/_next/image?url=\${encodeURIComponent(src)}&w=32&q=20\`
  }
>
  {children}
</ImageConfigProvider>

// Or swap the underlying element via render:
<Image
  alt="The School of Athens by Raphael"
  aspect="video"
  className="rounded-xl"
  priority
  render={(props) => (
    <NextImage {...props} fill sizes="(max-width: 768px) 100vw, 720px" />
  )}
  src="/paintings/school-of-athens.webp"
/>`

export default function ImagePage() {
  const item = getCatalogItem("image")
  if (!item) return null

  return (
    <DocsArticle
      install={installCommand(item.slug)}
      lede={item.description}
      title={item.title}
      toc={toc}
    >
      <DocsSection id="anatomy" title="Anatomy">
        <DocsProse>
          <code>Image</code> wraps a native <code>&lt;img&gt;</code> in a framed
          surface with <code>loading=&quot;lazy&quot;</code>,{" "}
          <code>decoding=&quot;async&quot;</code>, and an inset{" "}
          <code>--media-border</code> ring (8% black in light mode, 8% white in
          dark mode) so photos stay crisp against matching backgrounds without
          shifting layout.
        </DocsProse>
        <CodeBlock>{usageSample}</CodeBlock>
      </DocsSection>

      <DocsSection id="blur-up" title="Progressive blur-up">
        <DocsProse>
          Pass <code>lowSrc</code> or <code>blurDataURL</code> to paint a
          blurred, slightly overscaled preview while the full-resolution image
          streams in, then ease into focus over{" "}
          <code>--duration-considered</code> with <code>--ease-standard</code>{" "}
          (ease-out-quint). Without a placeholder, the image reveals softly from
          the muted surface. Already-cached images and{" "}
          <code>prefers-reduced-motion</code> skip the transition.
        </DocsProse>
        <ImageBlurUpDemo />
      </DocsSection>

      <DocsSection id="variants" title="Variants">
        <DocsSubsection id="border" title="Inset border">
          <DocsProse>
            The hairline ring sits inside the frame via an{" "}
            <code>::after</code> shadow so it inherits any corner radius. Set{" "}
            <code>bordered=&#123;false&#125;</code> for transparent PNGs, logos,
            or cutouts.
          </DocsProse>
          <ImageBorderDemo />
        </DocsSubsection>

        <DocsSubsection id="aspect" title="Aspect & error state">
          <DocsProse>
            Set <code>aspect</code> to reserve space before lazy-loaded images
            arrive and prevent layout shift. Broken URLs settle into a muted
            fallback frame instead of a broken-image icon.
          </DocsProse>
          <ImageAspectFallbackDemo />
        </DocsSubsection>
      </DocsSection>

      <DocsSection id="loader" title="App-wide low-res loader & next/image">
        <DocsProse>
          Keep components framework-agnostic while still plugging into a CDN or
          Next.js image optimizer. Wrap your app in{" "}
          <code>ImageConfigProvider</code> for automatic low-res URLs, or pass a
          custom element via <code>render</code>.
        </DocsProse>
        <CodeBlock>{loaderSample}</CodeBlock>
      </DocsSection>

      <DocsSection id="api" title="API">
        <DocsTable
          headers={["Image prop", "Values"]}
          rows={[
            [<code key="p">src</code>, "Full-resolution image URL"],
            [<code key="p">lowSrc</code>, "Low-resolution image URL shown blurred during load"],
            [<code key="p">blurDataURL</code>, "Base64 data URI placeholder (takes precedence over lowSrc)"],
            [<code key="p">lowResLoader</code>, "(src: string) => string | undefined — per-image preview transform"],
            [<code key="p">aspect</code>, "auto (default) · square · 4/3 · video · portrait · wide"],
            [<code key="p">fit</code>, "cover (default) · contain"],
            [<code key="p">bordered</code>, "boolean — 8% inset --media-border ring (default true)"],
            [<code key="p">blurAmount</code>, "Placeholder blur radius in px (default 16)"],
            [<code key="p">priority</code>, "boolean — eager load + fetchPriority=\"high\" for LCP images"],
            [<code key="p">fallback</code>, "Custom node rendered when the image fails to load"],
            [<code key="p">imgClassName</code>, "Class applied directly to the inner <img> element"],
            [<code key="p">render</code>, "Element or render function escape hatch (e.g. next/image)"],
            [<code key="p">onStatusChange</code>, "(status: 'loading' | 'loaded' | 'error') => void"],
          ]}
        />
        <DocsTable
          headers={["Token", "Default"]}
          rows={[
            [<code key="t">--media-border</code>, "rgb(0 0 0 / 0.08) in light · rgb(255 255 255 / 0.08) in dark"],
          ]}
        />
      </DocsSection>
    </DocsArticle>
  )
}
