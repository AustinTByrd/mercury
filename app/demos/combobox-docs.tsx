"use client"

import * as React from "react"
import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxInputGroup,
  ComboboxItem,
  ComboboxList,
  ComboboxTrigger,
} from "@/components/ui/combobox"

const fruits = [
  { label: "Apple", value: "apple" },
  { label: "Banana", value: "banana" },
  { label: "Orange", value: "orange" },
  { label: "Grape", value: "grape" },
  { label: "Mango", value: "mango" },
]

export function ComboboxDemo() {
  const id = React.useId()

  return (
    <Combobox items={fruits} defaultValue={fruits[0]}>
      <ComboboxInputGroup className="max-w-xs">
        <ComboboxInput id={id} placeholder="Search fruit…" />
        <ComboboxTrigger aria-label="Open options" />
      </ComboboxInputGroup>
      <ComboboxContent>
        <ComboboxEmpty>No matches.</ComboboxEmpty>
        <ComboboxList>
          {(item: (typeof fruits)[number]) => (
            <ComboboxItem key={item.value} value={item}>
              {item.label}
            </ComboboxItem>
          )}
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
  )
}