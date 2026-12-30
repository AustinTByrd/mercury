"use client"

import * as React from "react"
import { BookmarkIcon, EllipsisHorizontalIcon } from "@heroicons/react/16/solid"

import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Menu, MenuContent, MenuItem, MenuTrigger } from "@/components/ui/menu"
import { Tabs, TabsItem } from "@/components/ui/tabs"
import { toast } from "@/components/ui/toast"

import type { Views } from "./use-views"

type Naming = { mode: "save" | "rename"; name: string }

export function ViewBar({ views }: { views: Views }) {
  const { active, changed } = views
  const [naming, setNaming] = React.useState<Naming | null>(null)
  const index = views.views.findIndex((view) => view.id === active.id)

  const submit = (event: React.FormEvent) => {
    event.preventDefault()
    const name = naming?.name.trim()
    if (!naming || !name) return
    if (naming.mode === "save") views.saveAs(name)
    else views.rename(active.id, name)
    setNaming(null)
  }

  const saveAs = () => setNaming({ mode: "save", name: "" })

  return (
    <div className="flex h-12 shrink-0 items-center gap-2 border-b border-border px-3">
      <div className="min-w-0 flex-1 px-1.5">
        <Tabs
          aria-label="Views"
          onSelect={(next) => views.select(views.views[next])}
          selectedIndex={index}
          size="sm"
        >
          {views.views.map((view, position) => (
            <TabsItem index={position} key={view.id} label={view.name} />
          ))}
        </Tabs>
      </div>
      {changed ? (
        <>
          <Button onClick={views.reset} size="sm" variant="ghost">
            Reset
          </Button>
          {active.fixed ? (
            <Button onClick={saveAs} size="sm">
              <BookmarkIcon data-icon="inline-start" />
              Save view
            </Button>
          ) : (
            <Menu>
              <MenuTrigger
                render={
                  <Button size="sm">
                    <BookmarkIcon data-icon="inline-start" />
                    Save view
                  </Button>
                }
              />
              <MenuContent align="end">
                <MenuItem
                  onClick={() => {
                    views.save()
                    toast.success(`${active.name} updated`)
                  }}
                >
                  Update {active.name}
                </MenuItem>
                <MenuItem onClick={saveAs}>Save as a new view</MenuItem>
              </MenuContent>
            </Menu>
          )}
        </>
      ) : null}
      {active.fixed ? null : (
        <Menu>
          <MenuTrigger
            render={
              <Button aria-label={`Options for ${active.name}`} size="icon-sm" variant="ghost">
                <EllipsisHorizontalIcon />
              </Button>
            }
          />
          <MenuContent align="end">
            <MenuItem onClick={() => setNaming({ mode: "rename", name: active.name })}>
              Rename view
            </MenuItem>
            <MenuItem onClick={() => views.remove(active.id)} variant="destructive">
              Delete view
            </MenuItem>
          </MenuContent>
        </Menu>
      )}
      <Dialog
        onOpenChange={(open) => {
          if (!open) setNaming(null)
        }}
        open={naming != null}
      >
        <DialogContent>
          <form className="flex flex-col gap-4" onSubmit={submit}>
            <DialogHeader>
              <DialogTitle>
                {naming?.mode === "rename" ? "Rename view" : "Save view"}
              </DialogTitle>
            </DialogHeader>
            <Input
              autoFocus
              label="Name"
              onChange={(event) => {
                const name = event.currentTarget.value
                setNaming((current) => current && { ...current, name })
              }}
              placeholder="Business plans in Q1"
              value={naming?.name ?? ""}
            />
            <DialogFooter>
              <Button onClick={() => setNaming(null)} variant="ghost">
                Cancel
              </Button>
              <Button disabled={!naming?.name.trim()} type="submit" variant="primary">
                {naming?.mode === "rename" ? "Rename view" : "Save view"}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  )
}
