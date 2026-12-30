"use client"

import * as React from "react"
import {
  ArrowsPointingInIcon,
  ArrowsPointingOutIcon,
  ChevronDownIcon,
  ChevronUpIcon,
  EnvelopeIcon,
} from "@heroicons/react/16/solid"

import { useMercury } from "@/components/mercury-provider"
import { Avatar } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Pane, PaneBody, PaneHeader, PaneTabs } from "@/components/ui/pane"
import { Tabs, TabsItem, TabsPanel } from "@/components/ui/tabs"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"

import {
  OwnerField,
  PlanField,
  RevenueField,
  SeatsField,
  StatusField,
  TextField,
  type FieldProps,
} from "./customer-fields"
import { formatDate, PLAN_LABEL, type Customer } from "./data"
import { InvoiceList } from "./invoice-list"

/** Opens beside the table, or over it. */
export type OpenMode = "push" | "cover"

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="grid grid-cols-[7.5rem_minmax(0,1fr)] items-center gap-4 py-0.5">
      <dt className="text-sm text-muted-foreground">{label}</dt>
      <dd className="flex min-h-7 min-w-0 items-center pl-2 text-sm">{children}</dd>
    </div>
  )
}

function Overview(props: FieldProps) {
  const { customer } = props
  return (
    <PaneBody>
      <dl>
        <Field label="Status">
          <StatusField {...props} />
        </Field>
        <Field label="Plan">
          <PlanField {...props} />
        </Field>
        <Field label="Owner">
          <OwnerField {...props} />
        </Field>
        <Field label="Seats">
          <SeatsField {...props} />
        </Field>
        <Field label="Monthly revenue">
          <RevenueField {...props} />
        </Field>
        <Field label="Renews">{formatDate(customer.renews)}</Field>
      </dl>
      <section className="flex flex-col gap-2">
        <h3 className="text-sm font-medium">Contact</h3>
        <dl>
          <Field label="Name">
            <TextField {...props} field="contact" label="Contact" />
          </Field>
          <Field label="Email">
            <TextField {...props} field="email" label="Email" />
          </Field>
          <Field label="City">
            <TextField {...props} field="city" label="City" />
          </Field>
        </dl>
      </section>
      {customer.note ? (
        <section className="flex flex-col gap-2">
          <h3 className="text-sm font-medium">Note</h3>
          <p className="text-sm text-muted-foreground">{customer.note}</p>
        </section>
      ) : null}
      {customer.invoices.length > 0 ? (
        <section className="flex flex-col gap-2">
          <h3 className="text-sm font-medium">Latest invoices</h3>
          <InvoiceList invoices={customer.invoices.slice(0, 3)} />
        </section>
      ) : null}
    </PaneBody>
  )
}

function ActivityList({ customer }: { customer: Customer }) {
  if (customer.activity.length === 0) {
    return <p className="text-sm text-muted-foreground">Nothing has happened yet.</p>
  }
  return (
    <ol className="flex flex-col">
      {customer.activity.map((event) => (
        <li
          className="relative flex flex-col gap-0.5 pb-6 pl-6 before:absolute before:top-2 before:bottom-0 before:left-1 before:w-px before:translate-y-1.5 before:bg-border last:pb-0 last:before:hidden"
          key={event.id}
        >
          <span
            aria-hidden="true"
            className="absolute top-1.5 left-0 size-2 rounded-full bg-muted-foreground/40"
          />
          <p className="text-sm">{event.text}</p>
          <p className="text-xs text-muted-foreground tabular-nums">{formatDate(event.date)}</p>
        </li>
      ))}
    </ol>
  )
}

function IconAction({
  label,
  disabled,
  onClick,
  children,
}: {
  label: string
  disabled?: boolean
  onClick: () => void
  children: React.ReactNode
}) {
  return (
    <Tooltip>
      <TooltipTrigger
        render={
          <Button
            aria-label={label}
            disabled={disabled}
            onClick={onClick}
            size="icon-sm"
            variant="ghost"
          />
        }
      >
        {children}
      </TooltipTrigger>
      <TooltipContent>{label}</TooltipContent>
    </Tooltip>
  )
}

const TABS = ["Overview", "Activity", "Invoices"]

export function CustomerPane({
  customer,
  mode,
  onModeChange,
  onChange,
  onClose,
  onPrevious,
  onNext,
  ref,
}: {
  customer: Customer | null
  mode: OpenMode
  onModeChange: (mode: OpenMode) => void
  onChange: FieldProps["onChange"]
  onClose: () => void
  /** Missing at the first row. */
  onPrevious?: () => void
  /** Missing at the last row. */
  onNext?: () => void
  ref?: React.Ref<HTMLDivElement>
}) {
  const { isMobile } = useMercury()
  const [tab, setTab] = React.useState(0)
  const id = React.useId()

  return (
    <Pane
      label={customer?.name ?? "Customer"}
      mode={mode}
      onOpenChange={(open) => {
        if (!open) onClose()
      }}
      open={customer != null}
      ref={ref}
    >
      {customer ? (
        <>
          <PaneHeader
            actions={
              <>
                <IconAction
                  disabled={!onPrevious}
                  label="Previous customer"
                  onClick={() => onPrevious?.()}
                >
                  <ChevronUpIcon />
                </IconAction>
                <IconAction disabled={!onNext} label="Next customer" onClick={() => onNext?.()}>
                  <ChevronDownIcon />
                </IconAction>
                {isMobile ? null : (
                  <IconAction
                    label={mode === "push" ? "Open over the table" : "Open beside the table"}
                    onClick={() => onModeChange(mode === "push" ? "cover" : "push")}
                  >
                    {mode === "push" ? <ArrowsPointingOutIcon /> : <ArrowsPointingInIcon />}
                  </IconAction>
                )}
              </>
            }
            description={[`${PLAN_LABEL[customer.plan]} plan`, customer.city]
              .filter(Boolean)
              .join(" · ")}
            media={<Avatar aria-hidden="true" name={customer.name} shape="square" size="xl" />}
            title={customer.name}
          >
            {customer.email ? (
              <Button
                nativeButton={false}
                render={<a href={`mailto:${customer.email}`} />}
                size="sm"
              >
                <EnvelopeIcon data-icon="inline-start" />
                Email {customer.contact.split(" ")[0] || "contact"}
              </Button>
            ) : null}
          </PaneHeader>
          <PaneTabs value={tab}>
            <Tabs
              aria-label="Customer details"
              idPrefix={id}
              onSelect={setTab}
              selectedIndex={tab}
              size="sm"
            >
              {TABS.map((label, index) => (
                <TabsItem index={index} key={label} label={label} />
              ))}
            </Tabs>
          </PaneTabs>
          <TabsPanel idPrefix={id} index={0} selectedIndex={tab}>
            <Overview customer={customer} onChange={onChange} />
          </TabsPanel>
          <TabsPanel idPrefix={id} index={1} selectedIndex={tab}>
            <PaneBody>
              <ActivityList customer={customer} />
            </PaneBody>
          </TabsPanel>
          <TabsPanel idPrefix={id} index={2} selectedIndex={tab}>
            <PaneBody>
              <InvoiceList invoices={customer.invoices} />
            </PaneBody>
          </TabsPanel>
        </>
      ) : null}
    </Pane>
  )
}
