"use client"

import * as React from "react"
import { PlaygroundFigure, PlaygroundStage } from "@/components/site/playground"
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

const COMBOBOX_CODE = `import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxInputGroup,
  ComboboxItem,
  ComboboxList,
  ComboboxTrigger,
} from "@/components/ui/combobox"

<Combobox items={fruits}>
  <ComboboxInputGroup>
    <ComboboxInput placeholder="Search…" />
    <ComboboxTrigger aria-label="Open options" />
  </ComboboxInputGroup>
  <ComboboxContent>
    <ComboboxEmpty>No matches.</ComboboxEmpty>
    <ComboboxList>
      {(item) => (
        <ComboboxItem key={item.value} value={item}>
          {item.label}
        </ComboboxItem>
      )}
    </ComboboxList>
  </ComboboxContent>
</Combobox>`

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
    <PlaygroundFigure code={COMBOBOX_CODE}>
      <PlaygroundStage>
        <Combobox items={fruits} defaultValue={fruits[0]}>
          <ComboboxInputGroup className="w-full max-w-xs">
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
      </PlaygroundStage>
    </PlaygroundFigure>
  )
}