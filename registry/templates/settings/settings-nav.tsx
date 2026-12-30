"use client"

import * as React from "react"
import Link from "next/link"
import {
  ArrowLeftIcon,
  BellIcon,
  BuildingOfficeIcon,
  LockClosedIcon,
  UserIcon,
} from "@heroicons/react/16/solid"

import {
  SidebarGroup,
  SidebarGroupContent,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar"

import { SECTIONS, type SectionId } from "./data"

const ICONS: Record<SectionId, React.ElementType> = {
  profile: UserIcon,
  workspace: BuildingOfficeIcon,
  notifications: BellIcon,
  security: LockClosedIcon,
}

export function SettingsNav({ section, backHref }: { section: SectionId; backHref: string }) {
  const { setOpenMobile } = useSidebar()

  return (
    <>
      <SidebarGroup>
        <SidebarGroupContent>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton render={<Link href={backHref} />} tooltip="Back to app">
                <ArrowLeftIcon />
                <span>Back to app</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarGroupContent>
      </SidebarGroup>
      <SidebarGroup>
        <SidebarGroupContent>
          <nav aria-label="Settings">
            <SidebarMenu>
              {SECTIONS.map(({ id, title }) => {
                const Icon = ICONS[id]
                return (
                  <SidebarMenuItem key={id}>
                    <SidebarMenuButton
                      isActive={id === section}
                      onClick={() => setOpenMobile(false)}
                      render={
                        <a aria-current={id === section ? "page" : undefined} href={`#${id}`} />
                      }
                      tooltip={title}
                    >
                      <Icon />
                      <span>{title}</span>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                )
              })}
            </SidebarMenu>
          </nav>
        </SidebarGroupContent>
      </SidebarGroup>
    </>
  )
}
