"use client"

import {
  AdjustmentsHorizontalIcon,
  FunnelIcon,
  MagnifyingGlassIcon,
  XMarkIcon,
} from "@heroicons/react/16/solid"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Menu,
  MenuCheckboxItem,
  MenuContent,
  MenuSub,
  MenuSubContent,
  MenuSubTrigger,
  MenuTrigger,
} from "@/components/ui/menu"

import { OWNERS, PLAN_LABEL, PLANS, STATUS_LABEL, STATUSES } from "./data"
import type { Filters, Views } from "./use-views"

type Facet = {
  id: keyof Filters
  label: string
  options: { value: string; label: string }[]
}

const FACETS: Facet[] = [
  {
    id: "status",
    label: "Status",
    options: STATUSES.map((value) => ({ value, label: STATUS_LABEL[value] })),
  },
  {
    id: "plan",
    label: "Plan",
    options: PLANS.map((value) => ({ value, label: PLAN_LABEL[value] })),
  },
  {
    id: "owner",
    label: "Owner",
    options: OWNERS.map((value) => ({ value, label: value })),
  },
]

/** Columns people can hide. The name stays. */
const HIDEABLE = [
  { id: "status", label: "Status" },
  { id: "plan", label: "Plan" },
  { id: "owner", label: "Owner" },
  { id: "seats", label: "Seats" },
  { id: "revenue", label: "Monthly revenue" },
  { id: "renews", label: "Renews" },
  { id: "city", label: "City" },
]

export function Toolbar({ views, count }: { views: Views; count: number }) {
  const { search, filters, columns } = views.state
  const applied = FACETS.filter((facet) => filters[facet.id].length > 0)

  const setFacet = (id: keyof Filters, values: string[]) =>
    views.update({ filters: { ...filters, [id]: values } as Filters })

  return (
    <div className="flex shrink-0 flex-wrap items-center gap-2 border-b border-border px-3 py-2">
      <div className="min-w-40 flex-1 sm:max-w-64">
        <Input
          aria-label="Search customers"
          onChange={(event) => views.update({ search: event.currentTarget.value })}
          placeholder="Search customers"
          size="sm"
          start={<MagnifyingGlassIcon />}
          type="search"
          value={search}
          variant="filled"
        />
      </div>
      <Menu>
        <MenuTrigger
          render={
            <Button size="sm" variant="ghost">
              <FunnelIcon data-icon="inline-start" />
              Filter
            </Button>
          }
        />
        <MenuContent>
          {FACETS.map((facet) => (
            <MenuSub key={facet.id}>
              <MenuSubTrigger>{facet.label}</MenuSubTrigger>
              <MenuSubContent>
                {facet.options.map((option) => {
                  const values: string[] = filters[facet.id]
                  const on = values.includes(option.value)
                  return (
                    <MenuCheckboxItem
                      checked={on}
                      key={option.value}
                      onCheckedChange={() =>
                        setFacet(
                          facet.id,
                          on
                            ? values.filter((value) => value !== option.value)
                            : [...values, option.value]
                        )
                      }
                    >
                      {option.label}
                    </MenuCheckboxItem>
                  )
                })}
              </MenuSubContent>
            </MenuSub>
          ))}
        </MenuContent>
      </Menu>
      <Menu>
        <MenuTrigger
          render={
            <Button size="sm" variant="ghost">
              <AdjustmentsHorizontalIcon data-icon="inline-start" />
              Columns
            </Button>
          }
        />
        <MenuContent>
          {HIDEABLE.map((column) => {
            const shown = columns[column.id] !== false
            return (
              <MenuCheckboxItem
                checked={shown}
                key={column.id}
                onCheckedChange={() => {
                  const next = { ...columns }
                  if (shown) next[column.id] = false
                  else delete next[column.id]
                  views.update({ columns: next })
                }}
              >
                {column.label}
              </MenuCheckboxItem>
            )
          })}
        </MenuContent>
      </Menu>
      {applied.map((facet) => {
        const values: string[] = filters[facet.id]
        const names = facet.options
          .filter((option) => values.includes(option.value))
          .map((option) => option.label)
          .join(", ")
        return (
          <Button
            aria-label={`Remove filter: ${facet.label} is ${names}`}
            key={facet.id}
            onClick={() => setFacet(facet.id, [])}
            size="sm"
            variant="outlined"
          >
            <span className="max-w-48 truncate">
              {facet.label}: {names}
            </span>
            <XMarkIcon data-icon="inline-end" />
          </Button>
        )
      })}
      <p aria-live="polite" className="ml-auto text-sm text-muted-foreground tabular-nums">
        {count} {count === 1 ? "customer" : "customers"}
      </p>
    </div>
  )
}
