"use client"

import {
  PlaygroundFigure,
  PlaygroundStage,
} from "@/components/site/playground"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

const fruits = [
  { label: "Apple", value: "apple" },
  { label: "Banana", value: "banana" },
  { label: "Orange", value: "orange" },
  { label: "Grape", value: "grape" },
  { label: "Mango", value: "mango" },
]

export function SelectDemo() {
  return (
    <PlaygroundFigure
      code={`<Select defaultValue="apple">
  <SelectTrigger aria-label="Fruit" className="w-44">
    <SelectValue />
  </SelectTrigger>
  <SelectContent>
    <SelectItem value="apple">Apple</SelectItem>
    <SelectItem value="banana">Banana</SelectItem>
    <SelectItem value="orange">Orange</SelectItem>
  </SelectContent>
</Select>`}
    >
      <PlaygroundStage>
        <Select defaultValue="apple">
          <SelectTrigger aria-label="Fruit" className="w-44">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {fruits.map((fruit) => (
              <SelectItem key={fruit.value} value={fruit.value}>
                {fruit.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </PlaygroundStage>
    </PlaygroundFigure>
  )
}
