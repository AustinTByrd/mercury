"use client"

import { ChevronDownIcon } from "@heroicons/react/16/solid"

import { CanvasButton } from "@/components/ui/canvas-shell"
import {
  Menu,
  MenuContent,
  MenuGroup,
  MenuItem,
  MenuLabel,
  MenuRadioGroup,
  MenuRadioItem,
  MenuSeparator,
  MenuSub,
  MenuSubContent,
  MenuSubTrigger,
  MenuTrigger,
} from "@/components/ui/menu"
import { useTheme, type ThemeMode } from "@/lib/theme-mode"

import { COLLECTIONS } from "./data"

const THEMES: { value: ThemeMode; label: string }[] = [
  { value: "light", label: "Light" },
  { value: "dark", label: "Dark" },
  { value: "system", label: "Same as device" },
]

/** The main menu: collections, appearance, and the way out. */
export function Nav({
  collectionId,
  onCollectionChange,
}: {
  collectionId: string
  onCollectionChange: (id: string) => void
}) {
  const { theme, setTheme } = useTheme()
  const collection = COLLECTIONS.find((item) => item.id === collectionId) ?? COLLECTIONS[0]
  return (
    <Menu>
      <MenuTrigger
        render={<CanvasButton display end={<ChevronDownIcon />} label={collection.name} />}
      />
      <MenuContent sideOffset={8}>
        <MenuGroup>
          <MenuLabel>Collections</MenuLabel>
          <MenuRadioGroup onValueChange={onCollectionChange} value={collection.id}>
            {COLLECTIONS.map((item) => (
              <MenuRadioItem closeOnClick key={item.id} value={item.id}>
                {item.name}
              </MenuRadioItem>
            ))}
          </MenuRadioGroup>
        </MenuGroup>
        <MenuSeparator />
        <MenuSub>
          <MenuSubTrigger inset>Appearance</MenuSubTrigger>
          <MenuSubContent>
            <MenuRadioGroup onValueChange={setTheme} value={theme}>
              {THEMES.map((option) => (
                <MenuRadioItem key={option.value} value={option.value}>
                  {option.label}
                </MenuRadioItem>
              ))}
            </MenuRadioGroup>
          </MenuSubContent>
        </MenuSub>
        {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
        <MenuItem inset render={<a href="/" />}>
          Home
        </MenuItem>
      </MenuContent>
    </Menu>
  )
}
