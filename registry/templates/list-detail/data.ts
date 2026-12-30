export type Message = {
  id: string
  /** Missing on messages you sent. */
  from?: string
  /** ISO, in UTC. */
  date: string
  text: string
}

export type Conversation = {
  id: string
  person: string
  company: string
  subject: string
  unread: boolean
  archived: boolean
  messages: Message[]
}

/** Whoever is signed in. Used for the avatar on messages you sent. */
export const ME = "Sam Okafor"

type Seed = [person: string, company: string, subject: string, unread: boolean, messages: [mine: boolean, date: string, text: string][]]

const SEEDS: Seed[] = [
  ["Ada Flores", "Cinder", "Quote for 40 more seats", true, [
    [false, "2026-12-28T15:10:00Z", "We’re moving two more departments over in spring. Could you send a quote for 40 more seats on the Team plan?"],
    [true, "2026-12-28T16:02:00Z", "Happy to. Do both departments start on the same day, or should I split the quote in two?"],
    [false, "2026-12-30T14:20:00Z", "Same day, March 1. One quote is fine.\n\nOur finance team closes the books on January 15, so before then would help."],
  ]],
  ["Tomas Reyes", "Ashford Print", "Invoice 2264 has the old address", true, [
    [false, "2026-12-30T11:45:00Z", "Our December invoice still shows the Calle Mayor address. We moved in October.\n\nCan you send a corrected copy? The new address is on our account page."],
  ]],
  ["Mina Okada", "Kestrel Maps", "Export stops at 10,000 rows", true, [
    [false, "2026-12-30T09:05:00Z", "The CSV export gives us exactly 10,000 rows, and we have about 14,000 customers. Is that a limit, or is something wrong on our side?"],
  ]],
  ["Leo Brandt", "Fielded", "Card declined on renewal", false, [
    [false, "2026-12-29T17:30:00Z", "The renewal failed because our card expired. I added a new one this morning."],
    [true, "2026-12-29T18:12:00Z", "Thanks, Leo. The new card went through, and your plan is active again."],
  ]],
  ["Ines Duarte", "Saltmarsh", "Two accounts for the same team", true, [
    [false, "2026-12-29T13:22:00Z", "Someone here opened a second account by mistake. Can you merge it into the first one? Nothing in the second needs to be kept."],
  ]],
  ["Omar Haddad", "Larkspur", "Who can see customer notes?", false, [
    [false, "2026-12-29T10:14:00Z", "Before we write anything sensitive in notes, who can read them?"],
    [true, "2026-12-29T10:40:00Z", "Everyone in your workspace. People you share a report with can’t see them."],
  ]],
  ["Greta Lindqvist", "Northlane", "Pausing for the winter", false, [
    [false, "2026-12-28T12:00:00Z", "We close from January to March. Can we pause the plan and keep our data?"],
    [true, "2026-12-28T13:35:00Z", "Yes. I’ve paused it from January 1. Your data stays, and billing starts again on April 1."],
    [false, "2026-12-28T14:01:00Z", "That works. See you in spring."],
  ]],
  ["Noor Rahman", "Bramble & Co", "Trial ends on Friday", false, [
    [false, "2026-12-27T16:48:00Z", "We need another week to finish testing. Is there any way to extend the trial?"],
  ]],
  ["Paul Nakamura", "Driftless", "Moving to yearly billing", false, [
    [false, "2026-12-27T09:30:00Z", "What would we pay if we switched from monthly to yearly in January?"],
  ]],
  ["Clara Weiss", "Quietwork", "Sign-in link never arrives", false, [
    [false, "2026-12-26T18:20:00Z", "Three of us asked for sign-in links today, and none came. Our IT team says nothing was blocked."],
    [true, "2026-12-26T18:55:00Z", "Your mail server is holding them for review. I’ve sent your IT team the address to allow."],
  ]],
  ["Hugo Martins", "Halden", "Adding a second workspace", false, [
    [false, "2026-12-24T11:11:00Z", "We’d like a separate workspace for our Oslo office. Does that need its own plan?"],
  ]],
  ["Beth Ellery", "Foxglove", "Report totals look low", false, [
    [false, "2026-12-23T15:42:00Z", "The November report is about 4% under what our own numbers say. Could refunds be counted twice?"],
  ]],
  ["Sanjay Patel", "Copperline", "Removing someone who left", false, [
    [false, "2026-12-22T14:09:00Z", "One of our account owners left last week. How do I move her customers to someone else before I remove her?"],
  ]],
  ["Yara Costa", "Juniper Row", "Copy of our contract", false, [
    [false, "2026-12-21T10:27:00Z", "Could you send the signed contract from last year? Our lawyer needs it for an audit."],
  ]],
  ["Dan Whitlock", "Millrace", "Feature request: due dates", false, [
    [false, "2026-12-19T16:36:00Z", "It would help us to set a due date on a customer, so nobody forgets the follow-up call."],
  ]],
  ["Elif Kaya", "Greywater", "Thanks for the quick fix", false, [
    [false, "2026-12-18T08:50:00Z", "The import works now. All 312 customers came through."],
  ]],
]

export const sampleConversations: Conversation[] = SEEDS.map(
  ([person, company, subject, unread, messages]) => {
    const id = person.toLowerCase().replaceAll(" ", "-")
    return {
      id,
      person,
      company,
      subject,
      unread,
      archived: false,
      messages: messages.map(([mine, date, text], index) => ({
        id: `${id}-${index}`,
        from: mine ? undefined : person,
        date,
        text,
      })),
    }
  }
)

// UTC, so the server and the browser agree. Use the viewer's zone if you store it.
const day = new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", timeZone: "UTC" })
const time = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  hour: "numeric",
  minute: "2-digit",
  timeZone: "UTC",
})

export const formatDay = (date: string) => day.format(new Date(date))
export const formatTime = (date: string) => time.format(new Date(date))

/** Replace with a call to your server. Throw when the reply does not send. */
export async function sendReply(conversationId: string, text: string): Promise<Message> {
  await new Promise((resolve) => setTimeout(resolve, 500))
  if (!navigator.onLine) throw new Error("Offline")
  return { id: `${conversationId}-${crypto.randomUUID()}`, date: new Date().toISOString(), text }
}
