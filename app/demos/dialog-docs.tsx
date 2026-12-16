"use client"

import * as React from "react"

import {
  PlaygroundFigure,
  PlaygroundOptions,
  PlaygroundRow,
  PlaygroundStage,
} from "@/components/site/playground"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"

const CLOSE_OPTIONS = [
  { value: "yes", label: "Close" },
  { value: "no", label: "No close" },
] as const

const FOOTER_CLOSE_OPTIONS = [
  { value: "yes", label: "Footer close" },
  { value: "no", label: "No footer close" },
] as const

const MODAL_OPTIONS = [
  { value: "true", label: "Modal" },
  { value: "trap-focus", label: "Trap focus" },
  { value: "false", label: "Non-modal" },
] as const

const DISMISS_OPTIONS = [
  { value: "allow", label: "Outside dismiss" },
  { value: "disable", label: "No outside dismiss" },
] as const

type CloseOption = (typeof CLOSE_OPTIONS)[number]["value"]
type FooterCloseOption = (typeof FOOTER_CLOSE_OPTIONS)[number]["value"]
type ModalOption = (typeof MODAL_OPTIONS)[number]["value"]
type DismissOption = (typeof DISMISS_OPTIONS)[number]["value"]

const INSPECTOR_ROWS = [
  { label: "Surface", value: "Elevated +4" },
  { label: "Corners", value: "Squircle (14px)" },
  { label: "Max width", value: "sm:max-w-sm" },
  { label: "Motion", value: "Fade + zoom" },
] as const

export function DialogAnatomyDemo() {
  const [closeButton, setCloseButton] = React.useState<CloseOption>("yes")
  const [footerClose, setFooterClose] = React.useState<FooterCloseOption>("no")
  const [modal, setModal] = React.useState<ModalOption>("true")
  const [dismiss, setDismiss] = React.useState<DismissOption>("allow")

  const showCloseButton = closeButton === "yes"
  const showFooterClose = footerClose === "yes"
  const modalValue = modal === "true" ? true : modal === "false" ? false : "trap-focus"
  const disablePointerDismissal = dismiss === "disable"

  const modalProp =
    modal === "true"
      ? ""
      : modal === "false"
        ? "\n  modal={false}"
        : '\n  modal="trap-focus"'
  const dismissProp = disablePointerDismissal
    ? "\n  disablePointerDismissal"
    : ""
  const closeProp = showCloseButton ? "" : "\n    showCloseButton={false}"
  const footerCloseProp = showFooterClose ? " showCloseButton" : ""

  const code = `<Dialog${modalProp}${dismissProp}>
  <DialogTrigger render={<Button />}>Open dialog</DialogTrigger>
  <DialogContent${closeProp}>
    <DialogHeader>
      <DialogTitle>Invite teammate</DialogTitle>
      <DialogDescription>
        Send a link. They join with the role you pick.
      </DialogDescription>
    </DialogHeader>
    <DialogFooter${footerCloseProp}>
      <DialogClose render={<Button variant="outlined" />}>Cancel</DialogClose>
      <Button>Send invite</Button>
    </DialogFooter>
  </DialogContent>
</Dialog>`

  return (
    <PlaygroundFigure code={code}>
      <PlaygroundStage className="flex-col gap-4 py-12">
        <Dialog
          modal={modalValue}
          disablePointerDismissal={disablePointerDismissal}
        >
          <DialogTrigger render={<Button />}>Open dialog</DialogTrigger>
          <DialogContent showCloseButton={showCloseButton}>
            <DialogHeader>
              <DialogTitle>Invite teammate</DialogTitle>
              <DialogDescription>
                Send a link. They join with the role you pick.
              </DialogDescription>
            </DialogHeader>

            <dl className="divide-y divide-border rounded-lg border border-border">
              {INSPECTOR_ROWS.map((row) => (
                <div
                  key={row.label}
                  className="flex items-center justify-between px-3 py-2 text-xs"
                >
                  <dt className="text-muted-foreground">{row.label}</dt>
                  <dd className="font-medium text-foreground">{row.value}</dd>
                </div>
              ))}
            </dl>

            <DialogFooter showCloseButton={showFooterClose}>
              <DialogClose render={<Button variant="outlined" />}>
                Cancel
              </DialogClose>
              <Button>Send invite</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        <p className="text-xs text-muted-foreground">
          Modal: {modal} · close {showCloseButton ? "on" : "off"} · outside
          dismiss {disablePointerDismissal ? "off" : "on"}
        </p>
      </PlaygroundStage>

      <PlaygroundRow label="Close">
        <PlaygroundOptions
          label="Content close button"
          options={CLOSE_OPTIONS}
          value={closeButton}
          onValueChange={setCloseButton}
        />
      </PlaygroundRow>

      <PlaygroundRow label="Footer">
        <PlaygroundOptions
          label="Footer close button"
          options={FOOTER_CLOSE_OPTIONS}
          value={footerClose}
          onValueChange={setFooterClose}
        />
      </PlaygroundRow>

      <PlaygroundRow label="Modal">
        <PlaygroundOptions
          label="Modal mode"
          options={MODAL_OPTIONS}
          value={modal}
          onValueChange={setModal}
        />
      </PlaygroundRow>

      <PlaygroundRow label="Dismiss">
        <PlaygroundOptions
          label="Outside dismiss"
          options={DISMISS_OPTIONS}
          value={dismiss}
          onValueChange={setDismiss}
        />
      </PlaygroundRow>
    </PlaygroundFigure>
  )
}
