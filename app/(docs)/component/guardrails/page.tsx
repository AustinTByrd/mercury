import type { Metadata } from "next"
import Link from "next/link"

import { RulePair } from "@/app/demos/guardrails-docs"
import { CodeBlock } from "@/components/site/code-block"
import {
  DocsArticle,
  DocsProse,
  DocsSection,
  DocsSubsection,
  DocsTable,
} from "@/components/site/docs-article"
import { getCatalogItem, installCommand } from "@/lib/catalog"
import {
  GUARDRAILS_CONFIG_CODE,
  GUARDRAILS_DISABLE_CODE,
  GUARDRAILS_MARKDOWN_PATH,
  guardrailGroups,
  phraseRows,
  severityLabel,
} from "@/lib/guardrails-docs"
import {
  browserChecks,
  rules,
  type GuardrailRule,
} from "@/registry/agent/guardrails/rules.mjs"

export const metadata: Metadata = {
  title: "Guardrails — Mercury",
  description:
    "ESLint rules for Mercury apps: theme colors, plain type, shadows, motion, component contracts, and UI copy without stock AI phrases. Each error names the Mercury fix.",
  alternates: { types: { "text/markdown": GUARDRAILS_MARKDOWN_PATH } },
}

const toc = [
  { id: "overview", title: "Overview" },
  { id: "install", title: "Install" },
  { id: "how-it-works", title: "How it works" },
  ...guardrailGroups,
  { id: "browser", title: "Check in a browser" },
  { id: "turning-a-rule-off", title: "Turning a rule off" },
  { id: "credits", title: "Credits" },
]

const example = rules.find((rule) => rule.id === "mercury/icon-button-name")!

const exampleOutput = `app/projects/page.tsx
12:7  ${example.severity}  ${example.message}  ${example.id}`

function RuleList({ group }: { group: GuardrailRule["group"] }) {
  return rules
    .filter((rule) => rule.group === group)
    .map((rule) => (
      <DocsSubsection
        id={rule.id.split("/")[1]}
        key={rule.id}
        title={rule.title}
      >
        <DocsProse>{rule.reason}</DocsProse>
        <p className="text-sm text-muted-foreground">
          <code className="font-mono">{rule.id}</code>
          {" · "}
          {severityLabel(rule)}
        </p>
        <RulePair rule={rule} />
        {rule.id === "mercury/no-slop" ? (
          <DocsTable
            headers={["Kind", "Phrases", "Instead"]}
            rows={phraseRows.map((row) => [row.title, row.examples, row.fix])}
          />
        ) : null}
      </DocsSubsection>
    ))
}

export default function GuardrailsPage() {
  const item = getCatalogItem("guardrails")
  if (!item) return null

  return (
    <DocsArticle
      install={installCommand(item.slug)}
      lede={item.description}
      title={item.title}
      toc={toc}
    >
      <DocsSection id="install" title="Install">
        <DocsProse>
          New apps from the starter already run Guardrails. In an existing app,
          add the item, then spread <code>mercury()</code> last in{" "}
          <code>eslint.config.mjs</code>. Without that line, lint passes and
          checks none of these rules. It needs ESLint 9.30 or later and
          Tailwind 4.
        </DocsProse>
        <CodeBlock>{GUARDRAILS_CONFIG_CODE}</CodeBlock>
        <DocsTable
          headers={["Option", "What it does", "Default"]}
          rows={[
            [
              <code key="o">icons</code>,
              <>
                The one icon set the app uses: <code>heroicons</code> or{" "}
                <code>lucide</code>
              </>,
              <code key="d">heroicons</code>,
            ],
            [
              <code key="o">names</code>,
              "Product and people names that keep their capitals in labels",
              <code key="d">[]</code>,
            ],
            [
              <code key="o">source</code>,
              "Globs for component source, which may style itself",
              "Mercury’s installed files",
            ],
          ]}
        />
      </DocsSection>

      <DocsSection id="how-it-works" title="How it works">
        <DocsProse>
          <Link href="/guidelines">Guidelines</Link> and the agent pack help an
          agent choose before it writes. Guardrails check the code after. Say an
          agent writes this:
        </DocsProse>
        <CodeBlock>{example.bad}</CodeBlock>
        <DocsProse>
          It runs <code>npm run lint</code>, and the error says how to fix it:
        </DocsProse>
        <CodeBlock className="wrap-anywhere whitespace-pre-wrap">
          {exampleOutput}
        </CodeBlock>
        <DocsProse>So it corrects the line before you see it:</DocsProse>
        <CodeBlock>{example.good}</CodeBlock>
        <DocsProse>
          Most design and convention rules are errors. The ones that need
          judgment, such as whether a pill means something, are warnings, and
          so are the copy rules. Choices that depend on the page, such as Sheet or Dialog, stay in the
          guidelines.
        </DocsProse>
        <DocsProse>
          Agents can read the{" "}
          <a href={GUARDRAILS_MARKDOWN_PATH}>Markdown version</a> of this page.
          The same rules
          and examples are installed with the item, in{" "}
          <code>guardrails/rules.mjs</code>.
        </DocsProse>
      </DocsSection>

      {guardrailGroups.map((group) => (
        <DocsSection id={group.id} key={group.id} title={group.title}>
          <RuleList group={group.id} />
        </DocsSection>
      ))}

      <DocsSection id="browser" title="Check in a browser">
        <DocsProse>
          Lint reads code and cannot see the page. The agent pack tells agents
          to open every page they changed and check these before they finish.
        </DocsProse>
        <DocsTable
          headers={["Check", "What to look for"]}
          rows={browserChecks.map((check) => [check.title, check.how])}
        />
      </DocsSection>

      <DocsSection id="turning-a-rule-off" title="Turning a rule off">
        <DocsProse>
          When a rule does not fit, turn it off for one line or for the whole
          project. Leave the reason next to it, so the next agent does not undo
          it.
        </DocsProse>
        <CodeBlock>{GUARDRAILS_DISABLE_CODE}</CodeBlock>
      </DocsSection>

      <DocsSection id="credits" title="Credits">
        <DocsProse>
          The design rules run on{" "}
          <a href="https://github.com/shadcn-ui/lint">@shadcn/lint</a>, with
          Mercury’s contracts and messages. The Always and Never format follows{" "}
          <a href="https://www.fluidfunctionalism.com/docs/guardrails">
            Fluid Functionalism
          </a>
          ’s guardrails. The copy rules were prompted by{" "}
          <a href="https://github.com/0xBreadguy/ai-slop-lint">ai-slop-lint</a>.
          Guardrails only read interface text, so use that one for READMEs,
          posts, and other long writing.
        </DocsProse>
      </DocsSection>
    </DocsArticle>
  )
}
