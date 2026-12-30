import { getCatalogItem, installCommand } from "@/lib/catalog"
import { phraseGroups } from "@/registry/agent/guardrails/phrases.mjs"
import {
  browserChecks,
  rules,
  type GuardrailRule,
} from "@/registry/agent/guardrails/rules.mjs"

/** Shared by the Guardrails page and its Markdown version. */
export const GUARDRAILS_MARKDOWN_PATH = "/component/guardrails.md"

export const GUARDRAILS_CONFIG_CODE = `import { defineConfig } from "eslint/config"
import nextVitals from "eslint-config-next/core-web-vitals"
import nextTs from "eslint-config-next/typescript"

import { mercury } from "./guardrails/index.mjs"

export default defineConfig([...nextVitals, ...nextTs, ...mercury()])`

export const GUARDRAILS_DISABLE_CODE = `// For one line, with the reason
// eslint-disable-next-line shadcn/no-raw-colors -- Partner brand color
<span className="bg-amber-400" />

// For the whole project, after ...mercury() in eslint.config.mjs
{ rules: { "mercury/sentence-case": "off" } }`

export const guardrailGroups: { id: GuardrailRule["group"]; title: string }[] = [
  { id: "design", title: "Design rules" },
  { id: "convention", title: "Convention rules" },
  { id: "copy", title: "Copy rules" },
]

export const severityLabel = (rule: GuardrailRule) =>
  rule.severity === "error" ? "Error" : "Warning"

/** The phrase list, one row for each kind. */
export const phraseRows = phraseGroups.map(({ title, fix, phrases }) => ({
  title,
  fix,
  examples: phrases.map(([example]) => `“${example}”`).join(", "),
}))

const fence = (code: string, language = "tsx") =>
  `\`\`\`${language}\n${code}\n\`\`\``

function ruleMarkdown(rule: GuardrailRule) {
  return [
    `### ${rule.title}`,
    `\`${rule.id}\` · ${severityLabel(rule)}`,
    rule.reason,
    "Don’t:",
    fence(rule.bad),
    "Do:",
    fence(rule.good),
    ...(rule.id === "mercury/no-slop"
      ? [
          "Every phrase it knows:",
          phraseRows
            .map(({ title, fix, examples }) => `- ${title}: ${examples}. ${fix}`)
            .join("\n"),
        ]
      : []),
  ]
}

export function guardrailsMarkdown() {
  const item = getCatalogItem("guardrails")

  return [
    "# Guardrails",
    item?.description ?? "",
    "After changing UI, run `npm run lint` and fix every error. Read the warnings and fix the ones that are right. Each message names the fix.",
    "## Install",
    "The starter already runs Guardrails. In any other app, check that `eslint.config.mjs` spreads `...mercury()` last. Without it, lint passes and checks none of these rules.",
    fence(installCommand("guardrails"), "bash"),
    fence(GUARDRAILS_CONFIG_CODE, "js"),
    "It needs ESLint 9.30 or later and Tailwind 4.",
    [
      '- `icons`: the one icon set the app uses, `"heroicons"` (default) or `"lucide"`.',
      '- `names`: product and people names that keep their capitals, such as `["Acme Cloud"]`.',
      "- `source`: globs for component source, which may style itself. Defaults to Mercury’s installed files.",
    ].join("\n"),
    ...guardrailGroups.flatMap((group) => [
      `## ${group.title}`,
      ...rules.filter((rule) => rule.group === group.id).flatMap(ruleMarkdown),
    ]),
    "## Check in a browser",
    "Lint cannot see the page. Open every page you changed.",
    browserChecks.map(({ title, how }) => `- ${title}. ${how}`).join("\n"),
    "## Turning a rule off",
    "Leave the reason next to it. Do not edit `guardrails/` or `components/ui` to silence a rule.",
    fence(GUARDRAILS_DISABLE_CODE, "js"),
    "",
  ].join("\n\n")
}
