// @mercury 0.2.0
"use client"

import * as React from "react"
import { Button as ButtonPrimitive } from "@base-ui/react/button"
import { cn } from "@/lib/utils"
import { useElevatedLevel } from "@/lib/elevated"
import { SURFACE_BG } from "@/lib/surface-classes"

import {
  buttonVariants,
  type ButtonVariantProps,
} from "./button-variants"

/** Steps above the substrate, so a default button stays lighter than the surface it sits on. */
const DEFAULT_LIFT = 2

const SWAP_DURATION = 220
const SWAP_EASE = "cubic-bezier(0.23, 1, 0.32, 1)"

function contentKey(node: React.ReactNode): string {
  if (node == null || typeof node === "boolean") return ""
  if (typeof node === "string" || typeof node === "number") return String(node)
  if (Array.isArray(node)) return node.map(contentKey).join("")
  if (React.isValidElement(node)) {
    const type = node.type as
      | string
      | { displayName?: string; name?: string; render?: { name?: string } }
    const name =
      typeof type === "string"
        ? type
        : (type.displayName ?? type.name ?? type.render?.name ?? "")
    const { children } = node.props as { children?: React.ReactNode }
    return `<${name}${node.key ?? ""}>${contentKey(children)}</>`
  }
  return ""
}

type SwapLayer = { id: number; key: string; node: React.ReactNode }

function ButtonContent({ children }: { children: React.ReactNode }) {
  const key = contentKey(children)
  const [layers, setLayers] = React.useState<SwapLayer[]>(() => [
    { id: 0, key, node: children },
  ])
  const rendered = React.useRef(children)
  const current = layers[layers.length - 1]
  if (current.key !== key) {
    const outgoing = rendered.current
    setLayers((previous) => {
      const last = previous[previous.length - 1]
      return [
        ...previous.slice(0, -1),
        { ...last, node: outgoing },
        { id: last.id + 1, key, node: children },
      ]
    })
  }

  React.useEffect(() => {
    rendered.current = children
  })

  const ref = React.useRef<HTMLSpanElement>(null)
  const width = React.useRef<number | null>(null)

  React.useLayoutEffect(() => {
    const wrapper = ref.current
    const layer = wrapper?.lastElementChild as HTMLElement | null
    if (!wrapper || !layer) return
    const from = width.current
    const to = parseFloat(getComputedStyle(layer).width)
    width.current = to
    if (from === null || Math.abs(from - to) < 0.5) return
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return

    wrapper.style.transition = "none"
    wrapper.style.width = `${from}px`
    void wrapper.offsetWidth
    wrapper.style.transition = `width ${SWAP_DURATION}ms ${SWAP_EASE}`
    wrapper.style.width = `${to}px`
    const timeout = window.setTimeout(() => {
      wrapper.style.removeProperty("width")
      wrapper.style.removeProperty("transition")
    }, SWAP_DURATION)
    return () => window.clearTimeout(timeout)
  }, [current.id])

  React.useEffect(() => {
    if (layers.length < 2) return
    const timeout = window.setTimeout(
      () => setLayers((previous) => previous.slice(-1)),
      SWAP_DURATION + 40,
    )
    return () => window.clearTimeout(timeout)
  }, [layers.length])

  return (
    <span
      className="relative inline-flex items-center justify-center gap-[inherit]"
      data-slot="button-content"
      data-swapping={layers.length > 1 ? "" : undefined}
      ref={ref}
    >
      {layers.map((layer, index) => {
        const exiting = index < layers.length - 1
        return (
          <span
            aria-hidden={exiting || undefined}
            data-exiting={exiting ? "" : undefined}
            className={cn(
              "inline-flex items-center justify-center gap-[inherit] whitespace-nowrap transition-[opacity,translate,filter] duration-220 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:duration-150 motion-reduce:ease-linear",
              layer.id > 0 &&
                "starting:opacity-0 motion-safe:starting:-translate-y-[120%] motion-safe:starting:blur-[5px]",
              exiting &&
                "pointer-events-none absolute inset-x-0 top-0 h-full opacity-0 motion-safe:translate-y-[120%] motion-safe:blur-[5px]",
            )}
            key={layer.id}
          >
            {exiting ? layer.node : children}
          </span>
        )
      })}
    </span>
  )
}

function Button({
  className,
  variant = "default",
  size = "default",
  pill = false,
  sound,
  children,
  ref: forwardedRef,
  ...props
}: ButtonPrimitive.Props &
  ButtonVariantProps & {
    /** Set `false` to keep this button silent when `@mercury/sound` is enabled. */
    sound?: false
  }) {
  const level = useElevatedLevel(DEFAULT_LIFT)
  const silent =
    sound === false ||
    (props as Record<string, unknown>)["data-sound"] === "off"
  const subtle =
    variant === "outlined" || variant === "ghost" || variant === "link"

  return (
    <ButtonPrimitive
      ref={forwardedRef}
      data-slot="button"
      data-ruido={silent ? undefined : "tap"}
      data-ruido-emphasis={silent ? undefined : subtle ? "subtle" : "normal"}
      className={cn(
        buttonVariants({ variant, size, pill }),
        variant === "default" && SURFACE_BG[level],
        "has-data-swapping:overflow-hidden",
        className,
      )}
      {...props}
    >
      {children == null ? children : <ButtonContent>{children}</ButtonContent>}
    </ButtonPrimitive>
  )
}

export { Button, buttonVariants }
export type { ButtonVariantProps }