"use client"

import { AnimatePresence, motion } from "motion/react"
import { CheckIcon } from "@heroicons/react/16/solid"
import { useFormContext } from "react-hook-form"

import { Button } from "@/components/ui/button"
import { FormSubmit } from "@/components/ui/form"
import { Elevated } from "@/lib/elevated"
import { cn } from "@/lib/utils"

import type { SettingsValues } from "./data"

/** Saves every section at once, and says where the changes are. */
export function SaveBar({
  changedIn,
  saved,
  onDiscard,
}: {
  changedIn: string[]
  saved: boolean
  onDiscard: () => void
}) {
  const {
    formState: { errors, isDirty, isSubmitting },
  } = useFormContext<SettingsValues>()
  const failed = errors.root?.message
  const done = saved && !isDirty && !isSubmitting
  const message = done
    ? "Changes saved"
    : isDirty
      ? (failed ?? `Unsaved changes in ${changedIn.join(", ")}`)
      : ""

  return (
    <div className="pointer-events-none sticky bottom-4 z-40 mt-auto flex justify-center px-4">
      <p aria-live="polite" className="sr-only">
        {isSubmitting ? "Saving changes" : message}
      </p>
      <AnimatePresence>
        {message ? (
          <motion.div
            animate={{ opacity: 1, y: 0 }}
            className="pointer-events-auto w-full max-w-lg"
            data-slot="save-bar"
            exit={{ opacity: 0, y: 8 }}
            initial={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.16 }}
          >
            <Elevated
              className="flex min-h-12 items-center gap-2 py-2 pr-2 pl-4"
              offset={2}
              shadowLevel={3}
            >
              {done ? <CheckIcon aria-hidden="true" className="size-4 shrink-0" /> : null}
              <p
                aria-hidden="true"
                className={cn(
                  "min-w-0 flex-1 text-sm",
                  failed && !isSubmitting && "text-destructive"
                )}
              >
                {message}
              </p>
              {done ? null : (
                <>
                  <Button disabled={isSubmitting} onClick={onDiscard} variant="ghost">
                    Discard
                  </Button>
                  <FormSubmit variant="primary">{failed ? "Try again" : "Save changes"}</FormSubmit>
                </>
              )}
            </Elevated>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  )
}
