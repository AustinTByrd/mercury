"use client"

import { ExclamationCircleIcon, InboxIcon } from "@heroicons/react/24/outline"

import { PlaygroundFigure } from "@/components/site/playground"
import { Button } from "@/components/ui/button"
import { Empty } from "@/components/ui/empty"
import { ErrorState } from "@/components/ui/error"

const EMPTY_CODE = `<Empty
  icon={<InboxIcon />}
  title="No orders yet"
  description="Orders you create will show up here."
  actions={<Button>New order</Button>}
/>`

const ERROR_CODE = `<ErrorState
  icon={<ExclamationCircleIcon />}
  title="Orders didn't load"
  description="The orders could not be loaded. Your place in the list is unchanged."
  actions={<Button>Try again</Button>}
/>`

export function EmptyDemo() {
  return (
    <PlaygroundFigure code={EMPTY_CODE}>
      <Empty
        actions={
          <Button size="sm">
            New order
          </Button>
        }
        description="Orders you create will show up here."
        icon={<InboxIcon />}
        title="No orders yet"
      />
    </PlaygroundFigure>
  )
}

export function ErrorDemo() {
  return (
    <PlaygroundFigure code={ERROR_CODE}>
      <ErrorState
        actions={
          <Button size="sm">
            Try again
          </Button>
        }
        description="The orders could not be loaded. Your place in the list is unchanged."
        icon={<ExclamationCircleIcon />}
        title="Orders didn't load"
      />
    </PlaygroundFigure>
  )
}
