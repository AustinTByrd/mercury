"use client"

/* eslint-disable mercury/no-native-controls, mercury/sentence-case, mercury/name-the-action, mercury/useful-errors, mercury/no-slop, mercury/no-emoji-icons, mercury/no-emphasis, mercury/no-bold, mercury/no-all-caps, mercury/no-boxed-icons, mercury/no-decorative-pills, mercury/floating-shadows, shadcn/no-raw-colors, shadcn/no-arbitrary-values, shadcn/no-restyle -- Every “Don’t” on this page breaks its rule on purpose. */

import type { ReactNode } from "react"
import {
  CalendarIcon,
  CheckIcon,
  RocketLaunchIcon,
  XMarkIcon,
} from "@heroicons/react/16/solid"

import { CodeBlock } from "@/components/site/code-block"
import { Button } from "@/components/ui/button"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Elevated } from "@/lib/elevated"
import { cn } from "@/lib/utils"
import type { GuardrailRule } from "@/registry/agent/guardrails/rules.mjs"

function Verdict({ good }: { good: boolean }) {
  const Icon = good ? CheckIcon : XMarkIcon
  return (
    <figcaption className="flex items-center gap-1.5 text-sm text-muted-foreground">
      <Icon
        aria-hidden="true"
        className={cn("size-4", good ? "text-foreground" : "text-destructive")}
      />
      {good ? "Do" : "Don’t"}
    </figcaption>
  )
}

/** The verdict comes first, so the code still reads right as plain text. */
function Example({
  code,
  good = false,
  visual,
}: {
  code: string
  good?: boolean
  visual?: ReactNode
}) {
  return (
    <figure className="flex min-w-0 flex-col gap-2">
      <Verdict good={good} />
      {visual ? (
        <Elevated
          className="flex min-h-36 items-center justify-center rounded-2xl p-6"
          offset={2}
          shadowLevel={2}
        >
          {visual}
        </Elevated>
      ) : null}
      <CodeBlock className="flex-1 wrap-anywhere whitespace-pre-wrap">{code}</CodeBlock>
    </figure>
  )
}

function Members({ className }: { className: string }) {
  return (
    <ul className={cn("flex flex-col text-sm", className)}>
      <li>Ada Moreau</li>
      <li>Sam Okafor</li>
      <li>Lin Chen</li>
    </ul>
  )
}

const roles = [
  { label: "Can edit", value: "edit" },
  { label: "Can view", value: "view" },
]

/** Rules whose difference shows on the page. Each one draws the rule’s code. */
const visuals: Record<string, { bad: ReactNode; good: ReactNode }> = {
  "shadcn/no-raw-colors": {
    bad: (
      <div className="flex flex-col gap-1 text-sm">
        <p>Invoice 204</p>
        <p className="text-blue-500">Synced today</p>
      </div>
    ),
    good: (
      <div className="flex flex-col gap-1 text-sm">
        <p>Invoice 204</p>
        <p className="text-muted-foreground">Synced today</p>
      </div>
    ),
  },
  "shadcn/no-arbitrary-values": {
    bad: <Members className="gap-[5px]" />,
    good: <Members className="gap-3" />,
  },
  "shadcn/no-restyle": {
    bad: (
      <div className="flex gap-2">
        <Button>Cancel</Button>
        <Button className="bg-destructive">Delete</Button>
      </div>
    ),
    good: (
      <div className="flex gap-2">
        <Button>Cancel</Button>
        <Button variant="destructive">Delete</Button>
      </div>
    ),
  },
  "mercury/no-emphasis": {
    bad: (
      <p className="text-sm">
        Plan the week <span className="text-primary">together</span>
      </p>
    ),
    good: <p className="text-sm">Plan the week together</p>,
  },
  "mercury/no-bold": {
    bad: <p className="text-xl font-bold">Team members</p>,
    good: <p className="text-xl font-medium">Team members</p>,
  },
  "mercury/no-all-caps": {
    bad: <p className="text-xs uppercase">Status</p>,
    good: <p className="text-xs">Status</p>,
  },
  "mercury/no-eyebrow": {
    bad: (
      <div className="flex flex-col gap-1">
        <p className="text-sm">Features</p>
        <p className="font-display text-xl">Plan the week</p>
      </div>
    ),
    good: <p className="font-display text-xl">Plan the week</p>,
  },
  "mercury/no-boxed-icons": {
    bad: (
      <div className="rounded-lg bg-muted p-2">
        <CalendarIcon aria-hidden="true" className="size-5" />
      </div>
    ),
    good: <CalendarIcon aria-hidden="true" className="size-5" />,
  },
  "mercury/no-decorative-pills": {
    bad: (
      <span className="rounded-full bg-muted px-3 py-1 text-sm">
        Built for teams
      </span>
    ),
    good: <p className="text-sm">Built for teams</p>,
  },
  "mercury/floating-shadows": {
    bad: (
      <div className="rounded-xl p-6 shadow-lg">
        <Members className="gap-1" />
      </div>
    ),
    good: (
      <div className="rounded-xl border p-6">
        <Members className="gap-1" />
      </div>
    ),
  },
  "mercury/no-native-controls": {
    bad: (
      <select aria-label="Role, browser select" defaultValue="edit">
        {roles.map((role) => (
          <option key={role.value} value={role.value}>
            {role.label}
          </option>
        ))}
      </select>
    ),
    good: (
      <Select defaultValue="edit" items={roles}>
        <SelectTrigger aria-label="Role, Mercury select" className="w-36">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {roles.map((role) => (
            <SelectItem key={role.value} value={role.value}>
              {role.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    ),
  },
  "mercury/sentence-case": {
    bad: <Button>Save Changes</Button>,
    good: <Button>Save changes</Button>,
  },
  "mercury/name-the-action": {
    bad: <Button>Submit</Button>,
    good: <Button>Send invite</Button>,
  },
  "mercury/useful-errors": {
    bad: <p className="text-sm font-medium">Something went wrong</p>,
    good: (
      <div className="flex flex-col gap-1 text-center text-sm">
        <p className="font-medium">Orders didn’t load</p>
        <p className="text-muted-foreground">
          Check your connection and try again.
        </p>
      </div>
    ),
  },
  "mercury/no-slop": {
    bad: <p className="text-center text-sm">Seamless billing for your team</p>,
    good: <p className="text-center text-sm">One invoice for your whole team</p>,
  },
  "mercury/no-emoji-icons": {
    bad: <Button>🚀 Deploy</Button>,
    good: (
      <Button>
        <RocketLaunchIcon data-icon="inline-start" />
        Deploy
      </Button>
    ),
  },
}

export function RulePair({ rule }: { rule: GuardrailRule }) {
  const visual = visuals[rule.id]

  return (
    <div className={cn("grid gap-4", visual && "sm:grid-cols-2")}>
      <Example code={rule.bad} visual={visual?.bad} />
      <Example code={rule.good} good visual={visual?.good} />
    </div>
  )
}
