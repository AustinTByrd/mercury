"use client"

import * as React from "react"

import { SECTIONS, type SectionId } from "./data"

function subscribe(onChange: () => void) {
  window.addEventListener("hashchange", onChange)
  window.addEventListener("popstate", onChange)
  return () => {
    window.removeEventListener("hashchange", onChange)
    window.removeEventListener("popstate", onChange)
  }
}

function read(): SectionId {
  const id = window.location.hash.slice(1)
  return SECTIONS.find((section) => section.id === id)?.id ?? SECTIONS[0].id
}

/** The open section lives in the URL, so it can be linked to and Back works. */
export function useSection() {
  return React.useSyncExternalStore(subscribe, read, () => SECTIONS[0].id)
}

export function openSection(id: SectionId) {
  window.location.hash = id
}
