// @mercury 0.3.0
import * as React from "react"
import { ChevronLeftIcon, ChevronRightIcon, EllipsisHorizontalIcon } from "@heroicons/react/16/solid"
import { cn } from "@/lib/utils"
import { buttonVariants } from "@/components/ui/button-variants"

function Pagination({
  className,
  ...props
}: React.ComponentProps<"nav">) {
  return (
    <nav
      role="navigation"
      aria-label="pagination"
      data-slot="pagination"
      className={cn("mx-auto flex w-full justify-center", className)}
      {...props}
    />
  )
}

function PaginationContent({
  className,
  ...props
}: React.ComponentProps<"ul">) {
  return (
    <ul
      data-slot="pagination-content"
      className={cn("flex flex-row items-center gap-1", className)}
      {...props}
    />
  )
}

function PaginationItem({
  className,
  ...props
}: React.ComponentProps<"li">) {
  return (
    <li data-slot="pagination-item" className={cn(className)} {...props} />
  )
}

type PaginationLinkProps = {
  isActive?: boolean
} & Pick<React.ComponentProps<"a">, "href"> &
  React.ComponentProps<"button">

function PaginationLink({
  className,
  isActive,
  children,
  href,
  ...props
}: PaginationLinkProps) {
  const shared = cn(
    buttonVariants({ variant: isActive ? "outlined" : "ghost", size: "icon-sm" }),
    isActive && "pointer-events-none border-foreground/20",
    className,
  )

  if (href != null) {
    return (
      <a
        data-slot="pagination-link"
        data-active={isActive}
        data-ruido={isActive ? undefined : "select"}
        data-ruido-emphasis={isActive ? undefined : "subtle"}
        aria-current={isActive ? "page" : undefined}
        className={shared}
        href={href}
      >
        {children}
      </a>
    )
  }

  return (
    <button
      type="button"
      data-slot="pagination-link"
      data-active={isActive}
      data-ruido={isActive ? undefined : "select"}
      data-ruido-emphasis={isActive ? undefined : "subtle"}
      aria-current={isActive ? "page" : undefined}
      className={shared}
      {...props}
    >
      {children}
    </button>
  )
}

function PaginationPrevious({
  className,
  ...props
}: React.ComponentProps<typeof PaginationLink>) {
  return (
    <PaginationLink
      aria-label="Go to previous page"
      className={cn("gap-1 pl-2.5!", className)}
      {...props}
    >
      <ChevronLeftIcon className="size-4" />
      <span className="sr-only">Previous</span>
    </PaginationLink>
  )
}

function PaginationNext({
  className,
  ...props
}: React.ComponentProps<typeof PaginationLink>) {
  return (
    <PaginationLink
      aria-label="Go to next page"
      className={cn("gap-1 pr-2.5!", className)}
      {...props}
    >
      <span className="sr-only">Next</span>
      <ChevronRightIcon className="size-4" />
    </PaginationLink>
  )
}

function PaginationEllipsis({
  className,
  ...props
}: React.ComponentProps<"span">) {
  return (
    <span
      aria-hidden
      data-slot="pagination-ellipsis"
      className={cn(
        "flex size-7 items-center justify-center text-muted-foreground",
        className,
      )}
      {...props}
    >
      <EllipsisHorizontalIcon className="size-4" />
      <span className="sr-only">More pages</span>
    </span>
  )
}

export {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
}