"use client"

import {
  ArchiveBoxIcon,
  DocumentDuplicateIcon,
  PencilSquareIcon,
  ShareIcon,
  TrashIcon,
} from "@heroicons/react/16/solid"

import { PlaygroundFigure, PlaygroundStage } from "@/components/site/playground"
import { List, ListItem } from "@/components/ui/list"
import { FluidHoverHighlight, useFluidHover } from "@/lib/fluid-hover"

const FLUID_HOVER_CODE = `import { FluidHoverHighlight, useFluidHover } from "@/lib/fluid-hover"

function Actions() {
  const hover = useFluidHover<HTMLDivElement>({ nearest: true })

  return (
    <div ref={hover.ref} className="relative isolate flex flex-col gap-1 p-1" {...hover.handlers}>
      <FluidHoverHighlight hover={hover} />
      {actions.map((action) => (
        <button
          data-fluid-hover-item=""
          className="h-8 rounded-md px-2 text-muted-foreground data-fluid-hover-active:text-foreground"
          key={action}
        >
          {action}
        </button>
      ))}
    </div>
  )
}`

const LIST_CODE = `import Link from "next/link"
import { List, ListItem } from "@/components/ui/list"

<List label="Open roles">
  {roles.map((role) => (
    <ListItem href={role.url} key={role.url} meta={role.team} target="_blank">
      {role.title}
    </ListItem>
  ))}
</List>

// An internal route keeps Next Link prefetching:
<ListItem meta="Legal" render={<Link href="/careers/counsel" />}>
  Commercial Counsel
</ListItem>`

const actions = [
  { label: "Edit", icon: PencilSquareIcon },
  { label: "Duplicate", icon: DocumentDuplicateIcon },
  { label: "Share", icon: ShareIcon },
  { label: "Archive", icon: ArchiveBoxIcon },
  { label: "Delete", icon: TrashIcon },
]

export function FluidHoverDemo() {
  const hover = useFluidHover<HTMLDivElement>({ nearest: true })

  return (
    <PlaygroundFigure code={FLUID_HOVER_CODE}>
      <PlaygroundStage>
        <div
          className="relative isolate flex w-56 flex-col gap-1 p-1"
          ref={hover.ref}
          {...hover.handlers}
        >
          <FluidHoverHighlight hover={hover} />
          {actions.map(({ label, icon: Icon }) => (
            <button
              className="flex h-8 items-center gap-2 rounded-md px-2 text-left text-sm font-medium text-muted-foreground outline-none data-fluid-hover-active:text-foreground [&_svg]:size-4"
              data-fluid-hover-item=""
              key={label}
              type="button"
            >
              <Icon />
              {label}
            </button>
          ))}
        </div>
      </PlaygroundStage>
    </PlaygroundFigure>
  )
}

const roles = [
  { title: "Compute Partnerships Manager", team: "Engineering" },
  { title: "Customer Support Engineer", team: "Engineering" },
  { title: "HPC/GPU Cluster Architect", team: "Engineering" },
  { title: "Principal/Staff HPC Network Engineer", team: "Engineering" },
  { title: "Staff Design Engineer", team: "Engineering" },
  { title: "Commercial Counsel", team: "Legal" },
]

export function ListDemo() {
  return (
    <PlaygroundFigure code={LIST_CODE}>
      <PlaygroundStage className="block px-6 py-8">
        <List label="Open roles">
          {roles.map((role) => (
            <ListItem
              href="#"
              key={role.title}
              meta={role.team}
              onClick={(event) => event.preventDefault()}
            >
              {role.title}
            </ListItem>
          ))}
        </List>
      </PlaygroundStage>
    </PlaygroundFigure>
  )
}
