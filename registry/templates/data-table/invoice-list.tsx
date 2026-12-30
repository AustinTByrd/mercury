import { Badge } from "@/components/ui/badge"

import { formatDate, formatMoney, type Invoice } from "./data"

const STATUS = {
  paid: { label: "Paid", color: "sage" },
  open: { label: "Open", color: "blue" },
  overdue: { label: "Overdue", color: "terracotta" },
} as const

export function InvoiceList({ invoices }: { invoices: Invoice[] }) {
  if (invoices.length === 0) {
    return <p className="text-sm text-muted-foreground">No invoices during the trial.</p>
  }
  return (
    <ul className="flex max-w-xl flex-col">
      {invoices.map((invoice) => (
        <li
          className="grid h-9 grid-cols-[2.5rem_minmax(0,1fr)_auto_3.5rem] items-center gap-2 sm:grid-cols-[3.5rem_minmax(0,1fr)_auto_5rem] sm:gap-3 border-b border-border/70 text-sm last:border-b-0"
          key={invoice.id}
        >
          <span className="tabular-nums">{invoice.id}</span>
          <span className="truncate text-muted-foreground tabular-nums">
            {formatDate(invoice.date)}
          </span>
          <Badge color={STATUS[invoice.status].color}>{STATUS[invoice.status].label}</Badge>
          <span className="text-right tabular-nums">{formatMoney(invoice.amount)}</span>
        </li>
      ))}
    </ul>
  )
}
