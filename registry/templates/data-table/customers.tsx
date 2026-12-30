"use client"

import * as React from "react"
import { PlusIcon, UsersIcon } from "@heroicons/react/16/solid"

import { useMercury } from "@/components/mercury-provider"
import { AppShell } from "@/components/ui/app-shell"
import { Avatar } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Empty } from "@/components/ui/empty"
import { PaneLayout } from "@/components/ui/pane"
import {
  SidebarGroup,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar"
import { createTableColumnHelper, DataTable, type TableRowSet } from "@/components/ui/table"
import { toast } from "@/components/ui/toast"

import { BulkBar } from "./bulk-bar"
import {
  OwnerField,
  PlanField,
  RevenueField,
  SeatsField,
  StatusField,
  type CustomerChange,
  type FieldProps,
} from "./customer-fields"
import { CustomerPane, type OpenMode } from "./customer-pane"
import { customers as sample, formatDate, newCustomer, type Customer } from "./data"
import { InvoiceList } from "./invoice-list"
import { Toolbar } from "./toolbar"
import { useViews, type ViewState } from "./use-views"
import { ViewBar } from "./view-bar"

const helper = createTableColumnHelper<Customer>()

function customerColumns(onChange: FieldProps["onChange"], isMobile: boolean) {
  return helper.columns([
    helper.accessor("name", {
      header: "Customer",
      meta: { frozen: true, width: isMobile ? 168 : 220 },
      cell: ({ row }) => (
        <span className="flex min-w-0 items-center gap-2 font-medium">
          <Avatar aria-hidden="true" name={row.original.name} shape="square" size="xs" />
          <span className="truncate">{row.original.name}</span>
        </span>
      ),
    }),
    helper.accessor("status", {
      header: "Status",
      meta: { width: 128, control: true },
      cell: ({ row }) => <StatusField customer={row.original} onChange={onChange} />,
    }),
    helper.accessor("plan", {
      header: "Plan",
      meta: { width: 120, control: true },
      cell: ({ row }) => <PlanField customer={row.original} onChange={onChange} />,
    }),
    helper.accessor("owner", {
      header: "Owner",
      meta: { minWidth: 176, control: true },
      cell: ({ row }) => <OwnerField customer={row.original} onChange={onChange} />,
    }),
    helper.accessor("seats", {
      header: "Seats",
      meta: { width: 96, align: "end", control: true },
      cell: ({ row }) => <SeatsField align="end" customer={row.original} onChange={onChange} />,
    }),
    helper.accessor("revenue", {
      header: "Monthly revenue",
      meta: { width: 152, align: "end", control: true },
      cell: ({ row }) => <RevenueField align="end" customer={row.original} onChange={onChange} />,
    }),
    helper.accessor("renews", {
      header: "Renews",
      meta: { width: 136 },
      cell: ({ getValue }) => <span className="tabular-nums">{formatDate(getValue())}</span>,
    }),
    helper.accessor("city", {
      header: "City",
      meta: { minWidth: 128 },
    }),
  ])
}

function matches(customer: Customer, { search, filters }: ViewState) {
  const query = search.trim().toLowerCase()
  const text = `${customer.name} ${customer.contact} ${customer.city}`.toLowerCase()
  return (
    (query === "" || text.includes(query)) &&
    (filters.status.length === 0 || filters.status.includes(customer.status)) &&
    (filters.plan.length === 0 || filters.plan.includes(customer.plan)) &&
    (filters.owner.length === 0 || filters.owner.includes(customer.owner))
  )
}

/** Follows the table's own order, so Previous and Next match what is on screen. */
function inOrder(list: Customer[], { sorting }: ViewState) {
  const [sort] = sorting
  if (!sort) return list
  const key = sort.id as keyof Customer
  const direction = sort.desc ? -1 : 1
  return [...list].sort((a, b) => {
    const left = a[key]
    const right = b[key]
    const order =
      typeof left === "number" && typeof right === "number"
        ? left - right
        : String(left).localeCompare(String(right))
    return order * direction
  })
}

function downloadCsv(list: Customer[]) {
  const quote = (value: string | number) => `"${String(value).replaceAll('"', '""')}"`
  const fields = ["name", "contact", "email", "city", "status", "plan", "owner", "seats", "revenue", "renews"] as const
  const lines = [fields.join(","), ...list.map((item) => fields.map((key) => quote(item[key])).join(","))]
  const url = URL.createObjectURL(new Blob([lines.join("\n")], { type: "text/csv" }))
  const link = document.createElement("a")
  link.href = url
  link.download = "customers.csv"
  link.click()
  URL.revokeObjectURL(url)
}

function Nav() {
  return (
    <SidebarGroup>
      <SidebarGroupContent>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton isActive tooltip="Customers">
              <UsersIcon />
              <span>Customers</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarGroupContent>
    </SidebarGroup>
  )
}

export function Customers() {
  const { isMobile } = useMercury()
  const views = useViews()
  const [list, setList] = React.useState(sample)
  const [selection, setSelection] = React.useState<TableRowSet>({})
  const [openId, setOpenId] = React.useState<string | null>(null)
  const [mode, setMode] = React.useState<OpenMode>("push")
  const paneRef = React.useRef<HTMLDivElement>(null)

  const change = React.useCallback((id: string, next: CustomerChange) => {
    setList((current) => current.map((item) => (item.id === id ? { ...item, ...next } : item)))
  }, [])

  const columns = React.useMemo(() => customerColumns(change, isMobile), [change, isMobile])
  const visible = React.useMemo(
    () => inOrder(list.filter((item) => matches(item, views.state)), views.state),
    [list, views.state]
  )

  // Hidden rows stay selected, so a search can build up a selection. Actions
  // only touch what the bar counts.
  const selected = visible.filter((item) => selection[item.id])
  const open = list.find((item) => item.id === openId) ?? null
  const position = visible.findIndex((item) => item.id === openId)
  const step = (offset: number) => {
    const next = position < 0 ? undefined : visible[position + offset]
    return next ? () => setOpenId(next.id) : undefined
  }

  const changeSelected = (next: CustomerChange) => {
    const before = new Map(selected.map((item) => [item.id, item]))
    const keys = Object.keys(next) as (keyof CustomerChange)[]
    setList((current) => current.map((item) => (before.has(item.id) ? { ...item, ...next } : item)))
    // Undo puts back only what this changed, so later edits survive.
    const undo = () =>
      setList((current) =>
        current.map((item) => {
          const old = before.get(item.id)
          if (!old) return item
          return { ...item, ...Object.fromEntries(keys.map((key) => [key, old[key]])) }
        })
      )
    toast.success(`${before.size} ${before.size === 1 ? "customer" : "customers"} updated`, {
      action: { label: "Undo", onClick: undo },
    })
  }

  const deleteSelected = () => {
    const removed = selected
    const ids = new Set(removed.map((item) => item.id))
    setList((current) => current.filter((item) => !ids.has(item.id)))
    setSelection({})
    if (openId && ids.has(openId)) setOpenId(null)
    toast(`${ids.size} ${ids.size === 1 ? "customer" : "customers"} deleted`, {
      action: { label: "Undo", onClick: () => setList((current) => [...current, ...removed]) },
    })
  }

  const add = () => {
    const customer = newCustomer(crypto.randomUUID())
    setList((current) => [customer, ...current])
    views.select(views.views[0])
    setOpenId(customer.id)
  }

  return (
    <AppShell
      actions={
        <Button onClick={add} size="sm">
          <PlusIcon data-icon="inline-start" />
          Add customer
        </Button>
      }
      brand={<span className="text-sm font-medium">Northwind</span>}
      nav={<Nav />}
      title="Customers"
    >
      <PaneLayout>
        <div
          className="relative flex min-w-0 flex-1 flex-col"
          onKeyDown={(event) => {
            // Menus and dialogs opened from here bubble through React.
            if (!event.currentTarget.contains(event.target as Node)) return
            if (event.key === "Escape" && openId) setOpenId(null)
          }}
        >
          <ViewBar views={views} />
          <Toolbar count={visible.length} views={views} />
          <div className="min-h-0 flex-1">
            <DataTable
              aria-label="Customers"
              bottomInset={selected.length > 0 ? 64 : 0}
              columnVisibility={views.state.columns}
              columns={columns}
              data={visible}
              empty={
                <Empty
                  actions={
                    <Button onClick={views.clearFilters}>Clear search and filters</Button>
                  }
                  description="Try a different name, or clear the filters."
                  title="No customers match"
                />
              }
              getRowId={(customer) => customer.id}
              manualSorting
              onRowOpen={(customer) => {
                // Enter on the open row moves into the pane.
                if (customer.id === openId) paneRef.current?.focus()
                setOpenId(customer.id)
              }}
              onSelectionChange={setSelection}
              onSortingChange={(sorting) => views.update({ sorting })}
              openRowId={openId}
              renderExpanded={(customer) => (
                <div className="border-t border-border/70 py-3 pr-4 pl-20">
                  <InvoiceList invoices={customer.invoices.slice(0, 3)} />
                </div>
              )}
              rowLabel={(customer) => customer.name}
              scrollX
              selection={selection}
              sorting={views.state.sorting}
            />
          </div>
          <BulkBar
            count={selected.length}
            onChange={changeSelected}
            onClear={() => setSelection({})}
            onDelete={deleteSelected}
            onExport={() => downloadCsv(selected)}
          />
        </div>
        <CustomerPane
          customer={open}
          mode={mode}
          onChange={change}
          onClose={() => setOpenId(null)}
          onModeChange={setMode}
          onNext={step(1)}
          onPrevious={step(-1)}
          ref={paneRef}
        />
      </PaneLayout>
    </AppShell>
  )
}
