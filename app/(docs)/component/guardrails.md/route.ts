import { guardrailsMarkdown } from "@/lib/guardrails-docs"

export function GET() {
  return new Response(guardrailsMarkdown(), {
    headers: { "Content-Type": "text/markdown; charset=utf-8" },
  })
}
