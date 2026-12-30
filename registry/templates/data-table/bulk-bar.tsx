"use client"

import { AnimatePresence, motion } from "motion/react"
import { EllipsisHorizontalIcon, XMarkIcon } from "@heroicons/react/16/solid"

import { Button } from "@/components/ui/button"
import { Menu, MenuContent, MenuItem, MenuSeparator, MenuTrigger } from "@/components/ui/menu"
import { Elevated } from "@/lib/elevated"

import { OwnerName, StatusBadge, type CustomerChange } from "./customer-fields"
import { OWNERS, STATUSES } from "./data"

export function BulkBar({
  count,
  onChange,
  onExport,
  onDelete,
  onClear,
}: {
  count: number
  onChange: (change: CustomerChange) => void
  onExport: () => void
  onDelete: () => void
  onClear: () => void
}) {
  return (
    <div className="pointer-events-none absolute inset-x-0 bottom-4 z-50 flex justify-center px-3">
      <AnimatePresence>
        {count > 0 ? (
          <motion.div
            animate={{ opacity: 1, y: 0 }}
            aria-label="Selected customers"
            className="pointer-events-auto max-w-full"
            exit={{ opacity: 0, y: 8 }}
            initial={{ opacity: 0, y: 8 }}
            role="toolbar"
            transition={{ duration: 0.16 }}
          >
            <Elevated className="flex items-center gap-1 p-1.5" offset={2} shadowLevel={3}>
              <p aria-live="polite" className="px-2 text-sm whitespace-nowrap tabular-nums">
                {count} selected
              </p>
              <Menu>
                <MenuTrigger
                  render={
                    <Button size="sm" variant="ghost">
                      Status
                    </Button>
                  }
                />
                <MenuContent side="top">
                  {STATUSES.map((status) => (
                    <MenuItem key={status} onClick={() => onChange({ status })}>
                      <StatusBadge status={status} />
                    </MenuItem>
                  ))}
                </MenuContent>
              </Menu>
              <Menu>
                <MenuTrigger
                  render={
                    <Button size="sm" variant="ghost">
                      Owner
                    </Button>
                  }
                />
                <MenuContent side="top">
                  {OWNERS.map((owner) => (
                    <MenuItem key={owner} onClick={() => onChange({ owner })}>
                      <OwnerName owner={owner} />
                    </MenuItem>
                  ))}
                </MenuContent>
              </Menu>
              <Menu>
                <MenuTrigger
                  render={
                    <Button aria-label="More actions" size="icon-sm" variant="ghost">
                      <EllipsisHorizontalIcon />
                    </Button>
                  }
                />
                <MenuContent align="end" side="top">
                  <MenuItem onClick={onExport}>Export as CSV</MenuItem>
                  <MenuSeparator />
                  <MenuItem onClick={onDelete} variant="destructive">
                    Delete {count === 1 ? "customer" : `${count} customers`}
                  </MenuItem>
                </MenuContent>
              </Menu>
              <Button aria-label="Clear selection" onClick={onClear} size="icon-sm" variant="ghost">
                <XMarkIcon />
              </Button>
            </Elevated>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  )
}
