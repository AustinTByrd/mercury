// @mercury 0.3.0
"use client"

import * as React from "react"

import { mediaRing } from "@/lib/theme"
import { cn } from "@/lib/utils"

export type ImageAspect =
  | "auto"
  | "square"
  | "video"
  | "wide"
  | "portrait"
  | "4/3"

export type ImageFit = "cover" | "contain"
export type ImageStatus = "loading" | "loaded" | "error"
export type ImageLowResLoader = (src: string) => string | undefined

const IMAGE_ASPECT: Record<ImageAspect, string> = {
  auto: "",
  square: "aspect-square",
  video: "aspect-video",
  wide: "aspect-[21/9]",
  portrait: "aspect-[3/4]",
  "4/3": "aspect-[4/3]",
}

const IMAGE_FIT: Record<ImageFit, string> = {
  cover: "object-cover",
  contain: "object-contain",
}

type ImageConfigContextValue = {
  lowResLoader?: ImageLowResLoader
}

const ImageConfigContext = React.createContext<ImageConfigContextValue>({})

export interface ImageConfigProviderProps {
  /** Resolves a low-resolution preview URL from the full `src` (e.g. CDN or `/_next/image`). */
  lowResLoader?: ImageLowResLoader
  children: React.ReactNode
}

/** Optional app-level configuration for automatic low-res blur-up URLs. */
export function ImageConfigProvider({
  lowResLoader,
  children,
}: ImageConfigProviderProps) {
  const value = React.useMemo(() => ({ lowResLoader }), [lowResLoader])
  return (
    <ImageConfigContext.Provider value={value}>
      {children}
    </ImageConfigContext.Provider>
  )
}

export function useImageConfig() {
  return React.useContext(ImageConfigContext)
}

function DefaultImageFallbackIcon({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.5}
      viewBox="0 0 24 24"
    >
      <rect height="18" rx="2.5" width="18" x="3" y="3" />
      <circle cx="9" cy="9" r="1.5" />
      <path d="m21 15-4.5-4.5a1.5 1.5 0 0 0-2.12 0L6 19" />
    </svg>
  )
}

function assignRef<T>(ref: React.Ref<T> | undefined, value: T | null) {
  if (!ref) return
  if (typeof ref === "function") {
    ref(value)
  } else {
    ;(ref as React.MutableRefObject<T | null>).current = value
  }
}

/**
 * A cached image can finish before React listens for its load event. Reports
 * one that already has, once for each `src`, so it can show without a fade.
 */
function useCachedImageRef(
  src: React.ComponentProps<"img">["src"],
  forwardedRef: React.Ref<HTMLImageElement> | undefined,
  onCached: (loaded: boolean) => void,
) {
  const checked = React.useRef<{ node: HTMLImageElement; src: typeof src }>(null)
  return React.useCallback(
    (node: HTMLImageElement | null) => {
      assignRef(forwardedRef, node)
      if (!node || !src) return
      if (checked.current?.node === node && checked.current.src === src) return
      checked.current = { node, src }
      if (node.complete) onCached(node.naturalWidth > 0)
    },
    [forwardedRef, onCached, src],
  )
}

export type ImageRenderProps = React.ComponentPropsWithRef<"img">

export interface ImageProps
  extends Omit<React.ComponentPropsWithoutRef<"img">, "placeholder"> {
  /** Low-resolution image URL displayed blurred while the full image loads. */
  lowSrc?: string
  /** Base64 data URI (e.g. Next.js static import or ThumbHash) shown blurred during load. */
  blurDataURL?: string
  /** Per-image override to derive a low-resolution preview URL from `src`. */
  lowResLoader?: ImageLowResLoader
  /** Optional frame aspect ratio to prevent layout shift during lazy loading. */
  aspect?: ImageAspect
  /** How the image fills its frame. Defaults to `"cover"`. */
  fit?: ImageFit
  /** Subtle inset hairline border (8% black in light, 8% white in dark). Disable for transparent cutouts or logos. */
  bordered?: boolean
  /** Blur radius in pixels for the low-res placeholder layer. Defaults to `16`. */
  blurAmount?: number
  /** Mark above-the-fold hero images as high priority (`loading="eager"`, `fetchPriority="high"`). */
  priority?: boolean
  /** Custom fallback rendered if the image fails to load. */
  fallback?: React.ReactNode
  /** Class applied directly to the inner `<img>` element. */
  imgClassName?: string
  /** Fires whenever the image transitions between `loading`, `loaded`, and `error`. */
  onStatusChange?: (status: ImageStatus) => void
  /** Escape hatch to render a custom image element (such as `next/image`). */
  render?:
    | React.ReactElement<Record<string, unknown>>
    | ((props: ImageRenderProps) => React.ReactElement)
}

export const Image = React.forwardRef<HTMLImageElement, ImageProps>(
  (
    {
      src,
      alt = "",
      lowSrc,
      blurDataURL,
      lowResLoader: lowResLoaderProp,
      aspect = "auto",
      fit = "cover",
      bordered = true,
      blurAmount = 16,
      priority = false,
      fallback,
      className,
      imgClassName,
      loading,
      decoding,
      fetchPriority,
      onLoad,
      onError,
      onStatusChange,
      render,
      ...imgProps
    },
    forwardedRef,
  ) => {
    const config = useImageConfig()
    const lowResLoader = lowResLoaderProp ?? config.lowResLoader

    const [prevSrc, setPrevSrc] = React.useState(src)
    const [status, setStatus] = React.useState<ImageStatus>(
      src ? "loading" : "error",
    )
    const [wasCached, setWasCached] = React.useState(false)
    const [placeholderMounted, setPlaceholderMounted] = React.useState(true)

    if (prevSrc !== src) {
      setPrevSrc(src)
      setStatus(src ? "loading" : "error")
      setWasCached(false)
      setPlaceholderMounted(true)
    }

    const onStatusChangeRef = React.useRef(onStatusChange)
    React.useLayoutEffect(() => {
      onStatusChangeRef.current = onStatusChange
    }, [onStatusChange])

    React.useEffect(() => {
      onStatusChangeRef.current?.(status)
    }, [status])

    const handleCached = React.useCallback((loaded: boolean) => {
      setStatus(loaded ? "loaded" : "error")
      if (!loaded) return
      setWasCached(true)
      setPlaceholderMounted(false)
    }, [])
    const setImgRef = useCachedImageRef(src, forwardedRef, handleCached)

    React.useEffect(() => {
      if (status !== "loaded" || !placeholderMounted) return
      const timer = window.setTimeout(() => setPlaceholderMounted(false), 560)
      return () => window.clearTimeout(timer)
    }, [status, placeholderMounted])

    const resolvedLowSrc = React.useMemo(() => {
      if (blurDataURL) return blurDataURL
      if (lowSrc) return lowSrc
      if (typeof src === "string" && src.length > 0 && lowResLoader) {
        const derived = lowResLoader(src)
        return derived && derived !== src ? derived : undefined
      }
      return undefined
    }, [blurDataURL, lowSrc, lowResLoader, src])

    const hasPlaceholder = Boolean(resolvedLowSrc) && resolvedLowSrc !== src
    const isLoaded = status === "loaded"
    const isError = status === "error"

    const handleLoad = React.useCallback(
      (event: React.SyntheticEvent<HTMLImageElement>) => {
        setStatus("loaded")
        onLoad?.(event)
      },
      [onLoad],
    )

    const handleError = React.useCallback(
      (event: React.SyntheticEvent<HTMLImageElement>) => {
        setStatus("error")
        onError?.(event)
      },
      [onError],
    )

    const resolvedLoading = loading ?? (priority ? "eager" : "lazy")
    const resolvedDecoding = decoding ?? (priority ? "sync" : "async")
    const resolvedFetchPriority = fetchPriority ?? (priority ? "high" : undefined)

    const fullImgClassName = cn(
      "relative block size-full",
      IMAGE_FIT[fit],
      !wasCached &&
        "transition-[opacity,filter,transform,scale] duration-(--duration-considered) ease-(--ease-standard) motion-reduce:transition-none",
      isLoaded
        ? "scale-100 opacity-100 blur-none"
        : hasPlaceholder
          ? blurAmount > 0
            ? "scale-[1.02] opacity-0 blur-[8px] motion-reduce:scale-100 motion-reduce:blur-none"
            : "opacity-0"
          : "scale-[1.01] opacity-0 blur-[8px] motion-reduce:scale-100 motion-reduce:blur-none",
      imgClassName,
    )

    const resolvedImgProps: ImageRenderProps = {
      ...imgProps,
      alt,
      className: fullImgClassName,
      decoding: resolvedDecoding,
      fetchPriority: resolvedFetchPriority,
      loading: resolvedLoading,
      onError: handleError,
      onLoad: handleLoad,
      ref: setImgRef,
      src,
    }

    const renderFullImage = () => {
      if (!src || isError) return null

      if (typeof render === "function") {
        return render(resolvedImgProps)
      }

      if (React.isValidElement(render)) {
        const existingProps = render.props as {
          className?: string
          onLoad?: React.ReactEventHandler<HTMLImageElement>
          onError?: React.ReactEventHandler<HTMLImageElement>
        }
        return React.cloneElement(render, {
          ...resolvedImgProps,
          ...existingProps,
          className: cn(resolvedImgProps.className, existingProps.className),
          onLoad: (event: React.SyntheticEvent<HTMLImageElement>) => {
            handleLoad(event)
            existingProps.onLoad?.(event)
          },
          onError: (event: React.SyntheticEvent<HTMLImageElement>) => {
            handleError(event)
            existingProps.onError?.(event)
          },
        })
      }

      return <img data-slot="image-img" {...resolvedImgProps} />
    }

    return (
      <span
        className={cn(
          "relative block overflow-hidden",
          !wasCached &&
            "transition-colors duration-(--duration-considered) ease-(--ease-standard) motion-reduce:transition-none",
          !isLoaded && "bg-muted",
          IMAGE_ASPECT[aspect],
          bordered && mediaRing,
          className,
        )}
        data-bordered={bordered || undefined}
        data-slot="image"
        data-state={status}
      >
        {hasPlaceholder && placeholderMounted && !isError ? (
          <img
            alt=""
            aria-hidden="true"
            className={cn(
              "pointer-events-none absolute inset-0 size-full scale-[1.04] select-none transition-opacity delay-(--duration-standard) duration-(--duration-standard) ease-(--ease-standard) motion-reduce:transition-none",
              IMAGE_FIT[fit],
              isLoaded ? "opacity-0" : "opacity-100",
            )}
            data-slot="image-placeholder"
            decoding="async"
            onTransitionEnd={(event) => {
              if (isLoaded && event.propertyName === "opacity") {
                setPlaceholderMounted(false)
              }
            }}
            src={resolvedLowSrc}
            style={{
              filter: blurAmount > 0 ? `blur(${blurAmount}px)` : undefined,
            }}
          />
        ) : null}

        {renderFullImage()}

        {isError ? (
          <span
            aria-label={alt || "Image unavailable"}
            className="flex size-full min-h-24 items-center justify-center bg-muted text-muted-foreground"
            data-slot="image-fallback"
            role="img"
          >
            {fallback ?? <DefaultImageFallbackIcon className="size-6 opacity-60" />}
          </span>
        ) : null}
      </span>
    )
  },
)
Image.displayName = "Image"
