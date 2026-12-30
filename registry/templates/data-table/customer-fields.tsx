"use client"

import { Avatar } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { EditableSelect, EditableText } from "@/components/ui/table-edit"

import {
  formatMoney,
  OWNERS,
  PLAN_LABEL,
  PLANS,
  STATUS_LABEL,
  STATUSES,
  type Customer,
  type Owner,
  type Plan,
  type Status,
} from "./data"

export type CustomerChange = Partial<Customer>
export type FieldProps = {
  customer: Customer
  onChange: (id: string, change: CustomerChange) => void
}

const STATUS_COLOR = {
  active: "sage",
  trial: "blue",
  "past-due": "terracotta",
  paused: undefined,
} as const

export function StatusBadge({ status }: { status: Status }) {
  return <Badge color={STATUS_COLOR[status]}>{STATUS_LABEL[status]}</Badge>
}

export function OwnerName({ owner }: { owner: Owner }) {
  return (
    <span className="flex min-w-0 items-center gap-2">
      <Avatar aria-hidden="true" name={owner} size="xs" />
      <span className="truncate">{owner}</span>
    </span>
  )
}

const statusOptions = STATUSES.map((value) => ({
  value,
  label: STATUS_LABEL[value],
  content: <StatusBadge status={value} />,
}))
const planOptions = PLANS.map((value) => ({ value, label: PLAN_LABEL[value] }))
const ownerOptions = OWNERS.map((value) => ({
  value,
  label: value,
  content: <OwnerName owner={value} />,
}))

export function StatusField({ customer, onChange }: FieldProps) {
  return (
    <EditableSelect<Status>
      label={`Status of ${customer.name}`}
      onSave={(status) => onChange(customer.id, { status })}
      options={statusOptions}
      value={customer.status}
    />
  )
}

export function PlanField({ customer, onChange }: FieldProps) {
  return (
    <EditableSelect<Plan>
      label={`Plan of ${customer.name}`}
      onSave={(plan) => onChange(customer.id, { plan })}
      options={planOptions}
      value={customer.plan}
    />
  )
}

export function OwnerField({ customer, onChange }: FieldProps) {
  return (
    <EditableSelect<Owner>
      label={`Owner of ${customer.name}`}
      onSave={(owner) => onChange(customer.id, { owner })}
      options={ownerOptions}
      value={customer.owner}
    />
  )
}

export function SeatsField({
  customer,
  onChange,
  align,
}: FieldProps & { align?: "start" | "end" }) {
  return (
    <EditableText
      align={align}
      label={`Seats for ${customer.name}`}
      onSave={(next) => {
        const seats = Number(next)
        if (!Number.isInteger(seats) || seats < 1) return "Enter a whole number, 1 or more"
        onChange(customer.id, { seats })
      }}
      type="number"
      value={customer.seats}
    />
  )
}

export function RevenueField({
  customer,
  onChange,
  align,
}: FieldProps & { align?: "start" | "end" }) {
  return (
    <EditableText
      align={align}
      label={`Monthly revenue from ${customer.name}`}
      onSave={(next) => {
        const revenue = Number(next.replace(/[$,]/g, ""))
        if (next === "" || !Number.isFinite(revenue) || revenue < 0) {
          return "Enter an amount, such as 1200"
        }
        onChange(customer.id, { revenue })
      }}
      type="number"
      value={customer.revenue}
    >
      {formatMoney(customer.revenue)}
    </EditableText>
  )
}

export function TextField({
  customer,
  field,
  label,
  onChange,
}: FieldProps & { field: "name" | "contact" | "email" | "city"; label: string }) {
  return (
    <EditableText
      label={`${label} for ${customer.name}`}
      onSave={(next) => {
        if (field === "name" && next === "") return "Enter a name"
        if (field === "email" && next !== "" && !next.includes("@")) {
          return "Enter an address with an @"
        }
        onChange(customer.id, { [field]: next })
      }}
      value={customer[field]}
    >
      {customer[field] || <span className="text-muted-foreground">Add {label.toLowerCase()}</span>}
    </EditableText>
  )
}
