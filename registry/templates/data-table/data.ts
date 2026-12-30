/** Sample data. Replace it with your own query and keep the types in step. */

export const STATUSES = ["active", "trial", "past-due", "paused"] as const
export type Status = (typeof STATUSES)[number]

export const PLANS = ["starter", "team", "business"] as const
export type Plan = (typeof PLANS)[number]

export const OWNERS = ["Ada Moreau", "Sam Okafor", "Lin Chen", "Priya Raman"] as const
export type Owner = (typeof OWNERS)[number]

export type Invoice = {
  id: string
  date: string
  amount: number
  status: "paid" | "open" | "overdue"
}

export type Activity = {
  id: string
  date: string
  text: string
}

export type Customer = {
  id: string
  name: string
  contact: string
  email: string
  city: string
  status: Status
  plan: Plan
  owner: Owner
  seats: number
  /** Monthly revenue in dollars. */
  revenue: number
  renews: string
  note: string
  invoices: Invoice[]
  activity: Activity[]
}

export const STATUS_LABEL: Record<Status, string> = {
  active: "Active",
  trial: "Trial",
  "past-due": "Past due",
  paused: "Paused",
}

export const PLAN_LABEL: Record<Plan, string> = {
  starter: "Starter",
  team: "Team",
  business: "Business",
}

const SEAT_PRICE: Record<Plan, number> = { starter: 8, team: 14, business: 22 }

/** Dates in the sample are counted from here, so they do not change per visit. */
const TODAY = "2026-12-30"

function daysFromToday(days: number) {
  const date = new Date(`${TODAY}T00:00:00Z`)
  date.setUTCDate(date.getUTCDate() + days)
  return date.toISOString().slice(0, 10)
}

const COMPANIES: [name: string, contact: string, city: string][] = [
  ["Northwind", "Clara Holt", "Portland"],
  ["Tideline", "Owen Marsh", "Halifax"],
  ["Bramble & Co", "Iris Vale", "Leeds"],
  ["Ashford Print", "Tomas Reyes", "Madrid"],
  ["Fielded", "June Park", "Seoul"],
  ["Vesper Audio", "Noah Ibarra", "Austin"],
  ["Holloway", "Greta Lind", "Malmö"],
  ["Northlane", "Amir Haddad", "Toronto"],
  ["Quietwork", "Elena Voss", "Berlin"],
  ["Wovenpath", "Marcus Hale", "Bristol"],
  ["Halden", "Sofie Berg", "Oslo"],
  ["Copperline", "Dev Patel", "Pune"],
  ["Larkspur", "Mina Sato", "Osaka"],
  ["Ferrous", "Jonah Adler", "Chicago"],
  ["Saltmarsh", "Beth Cole", "Norwich"],
  ["Juniper Row", "Luis Ortega", "Bogotá"],
  ["Plainsong", "Ruth Amsel", "Vienna"],
  ["Greywater", "Kofi Mensah", "Accra"],
  ["Oxbow", "Hana Novak", "Prague"],
  ["Kestrel Maps", "Finn Doyle", "Cork"],
  ["Millrace", "Anya Petrova", "Sofia"],
  ["Sundry", "Leo Martin", "Lyon"],
  ["Thornbury", "Edie Shaw", "York"],
  ["Weatherly", "Omar Aziz", "Cairo"],
  ["Lowtide", "Zoe Grant", "Hobart"],
  ["Pinegrove", "Carl Nyman", "Turku"],
  ["Redshank", "Isla Reid", "Dundee"],
  ["Stillwater", "Ben Archer", "Denver"],
  ["Tallow", "Nora Quinn", "Galway"],
  ["Underhill", "Max Weber", "Zürich"],
  ["Violet Hour", "Lena Roth", "Hamburg"],
  ["Windrow", "Ty Brooks", "Omaha"],
  ["Yarrow", "Maya Singh", "Leicester"],
  ["Zephyr Labs", "Ivan Kos", "Zagreb"],
  ["Almanac", "Rosa Lima", "Porto"],
  ["Birchwood", "Emil Dahl", "Bergen"],
  ["Cinder", "Ada Flores", "Quito"],
  ["Driftless", "Paul Meyer", "Madison"],
  ["Eastgate", "Yuki Mori", "Kyoto"],
  ["Foxglove", "Tess Boyd", "Bath"],
]

const NOTES = [
  "Wants invoices sent to finance, not to the account contact.",
  "Moving two more departments over in spring. Asked for a quote on 40 more seats.",
  "Pays by bank transfer, so payments land a few days late.",
  "Asked for single sign-on before they renew.",
  "Prefers a call over email. Mornings are best.",
]

const EVENTS = [
  "Invoice sent",
  "Added 4 seats",
  "Asked about single sign-on",
  "Renewal reminder sent",
  "Payment received",
  "Changed the billing contact",
  "Exported the seat list",
  "Joined a setup call",
  "Payment failed, card expired",
  "Moved up from Starter",
  "Invited 6 people",
  "Opened a support request",
]

const STATUS_CYCLE: Status[] = [
  "active", "active", "trial", "active", "past-due", "active", "active", "paused", "active",
]

export const customers: Customer[] = COMPANIES.map(([name, contact, city], index) => {
  const status = STATUS_CYCLE[index % STATUS_CYCLE.length]
  const plan = PLANS[(index * 7 + 1) % PLANS.length]
  const seats = 4 + ((index * 37) % 92)
  const revenue = status === "trial" ? 0 : seats * SEAT_PRICE[plan]
  const slug = name.toLowerCase().replace(/[^a-z]+/g, "-")
  const [first] = contact.toLowerCase().split(" ")

  return {
    id: slug,
    name,
    contact,
    email: `${first}@${slug}.example`,
    city,
    status,
    plan,
    owner: OWNERS[(index * 3 + (index % 5)) % OWNERS.length],
    seats,
    revenue,
    renews: daysFromToday(6 + ((index * 53) % 340)),
    note: NOTES[index % NOTES.length],
    invoices:
      status === "trial"
        ? []
        : Array.from({ length: 6 }, (_, month) => ({
            id: `${2480 - index * 6 - month}`,
            date: daysFromToday(-12 - month * 30),
            amount: revenue,
            status: month > 0 ? "paid" : status === "past-due" ? "overdue" : "paid",
          })),
    activity: Array.from({ length: 12 }, (_, step) => ({
      id: `${slug}-${step}`,
      date: daysFromToday(-2 - step * 9 - (index % 6)),
      text: EVENTS[(index + step) % EVENTS.length],
    })),
  }
})

export function newCustomer(id: string): Customer {
  return {
    id,
    name: "New customer",
    contact: "",
    email: "",
    city: "",
    status: "trial",
    plan: "starter",
    owner: OWNERS[0],
    seats: 1,
    revenue: 0,
    renews: daysFromToday(30),
    note: "",
    invoices: [],
    activity: [],
  }
}

const money = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
})
const day = new Intl.DateTimeFormat("en-US", {
  day: "numeric",
  month: "short",
  year: "numeric",
  timeZone: "UTC",
})

export const formatMoney = (value: number) => money.format(value)
export const formatDate = (value: string) => day.format(new Date(`${value}T00:00:00Z`))
