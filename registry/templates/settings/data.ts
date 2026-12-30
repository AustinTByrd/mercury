import { z } from "zod"

export const settingsSchema = z.object({
  name: z.string().trim().min(1, "Enter your name."),
  email: z.string().trim().email("Enter an email address, such as ada@northwind.example."),
  bio: z.string().trim().max(160, "Keep it to 160 characters."),
  workspaceName: z.string().trim().min(1, "Enter a workspace name."),
  address: z
    .string()
    .trim()
    .min(3, "Use at least 3 characters.")
    .regex(/^[a-z0-9-]+$/, "Use lowercase letters, numbers, and hyphens."),
  timeZone: z.string(),
  weekStart: z.string(),
  mentions: z.boolean(),
  assigned: z.boolean(),
  summary: z.boolean(),
  summaryDay: z.string(),
  twoStep: z.boolean(),
  session: z.string(),
})

export type SettingsValues = z.infer<typeof settingsSchema>

export const sampleSettings: SettingsValues = {
  name: "Ada Moreau",
  email: "ada@northwind.example",
  bio: "Customer operations. Based in Lisbon.",
  workspaceName: "Northwind",
  address: "northwind",
  timeZone: "Europe/Lisbon",
  weekStart: "monday",
  mentions: true,
  assigned: true,
  summary: false,
  summaryDay: "monday",
  twoStep: false,
  session: "30",
}

/** The fields in each section, so an error can open the section it is in. */
export const SECTIONS = [
  { id: "profile", title: "Profile", fields: ["name", "email", "bio"] },
  {
    id: "workspace",
    title: "Workspace",
    fields: ["workspaceName", "address", "timeZone", "weekStart"],
  },
  {
    id: "notifications",
    title: "Notifications",
    fields: ["mentions", "assigned", "summary", "summaryDay"],
  },
  { id: "security", title: "Security", fields: ["twoStep", "session"] },
] as const satisfies readonly {
  id: string
  title: string
  fields: readonly (keyof SettingsValues)[]
}[]

export type SectionId = (typeof SECTIONS)[number]["id"]

export type Option = { value: string; label: string }

export const TIME_ZONES: Option[] = [
  { value: "America/Denver", label: "Denver" },
  { value: "America/Chicago", label: "Chicago" },
  { value: "America/Toronto", label: "Toronto" },
  { value: "Europe/Lisbon", label: "Lisbon" },
  { value: "Europe/Paris", label: "Paris" },
  { value: "Asia/Kolkata", label: "Kolkata" },
  { value: "Asia/Tokyo", label: "Tokyo" },
  { value: "Australia/Sydney", label: "Sydney" },
]

export const DAYS: Option[] = [
  { value: "monday", label: "Monday" },
  { value: "friday", label: "Friday" },
  { value: "sunday", label: "Sunday" },
]

export const WEEK_STARTS: Option[] = DAYS.filter((day) => day.value !== "friday")

export const SESSIONS: Option[] = [
  { value: "1", label: "1 day" },
  { value: "7", label: "7 days" },
  { value: "30", label: "30 days" },
]

/** A field the server refused, such as an address someone else has. */
export type SaveResult = { field: keyof SettingsValues; message: string } | void

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

/** Replace with a call to your server. Throw when the save fails. */
export async function saveSettings(values: SettingsValues): Promise<SaveResult> {
  await wait(700)
  if (!navigator.onLine) throw new Error("Offline")
  if (values.address === "acme") {
    return { field: "address", message: "That address is taken. Try another one." }
  }
}

/** Replace with a call to your server. Throw when the delete fails. */
export async function deleteWorkspace(): Promise<void> {
  await wait(700)
  if (!navigator.onLine) throw new Error("Offline")
}
