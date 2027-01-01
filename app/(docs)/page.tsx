import type { Metadata } from "next"
import Link from "next/link"

import { DocsArticle, DocsProse, DocsSection } from "@/components/site/docs-article"
import { InstallCommand } from "@/components/site/install-command"
import { OWNER_REPO } from "@/lib/catalog"
import { setupUrl, starterUrl } from "@/lib/kit-settings"

export const metadata: Metadata = {
  title: "Introduction — Mercury",
  description:
    "Mercury is a personal component library, optimized for AI agents, built to improve the speed and quality of personal projects.",
}

const toc = [
  { id: "overview", title: "Overview" },
  { id: "why", title: "Why Mercury" },
  { id: "who", title: "Who built it" },
  { id: "name", title: "The name" },
  { id: "built-with", title: "Built with" },
  { id: "using", title: "Using Mercury" },
  { id: "new-app", title: "Start a new app" },
  { id: "existing-app", title: "Update an existing app" },
  { id: "single-component", title: "Use a single component" },
  { id: "updates", title: "Keep it current" },
  { id: "next", title: "Next" },
]

export default function Home() {
  return (
    <DocsArticle
      lede="What Mercury is, who built it, and how to start using it."
      title="Introduction"
      toc={toc}
    >
      <DocsSection id="why" title="Why Mercury">
        <DocsProse>
          Mercury is a personal component library, optimized for AI agents, to
          improve the speed and quality of personal projects. The same
          components, tokens, and conventions travel from one app to the next,
          so a new project starts from a known kit. Agents get a registry they
          can search, install, and lint against.
        </DocsProse>
      </DocsSection>

      <DocsSection id="who" title="Who built it">
        <DocsProse>
          Mercury was built by{" "}
          <a
            href="https://www.x.com/austintbyrd"
            rel="noreferrer"
            target="_blank"
          >
            Austin Byrd
          </a>
          .
        </DocsProse>
      </DocsSection>

      <DocsSection id="name" title="The name">
        <DocsProse>
          Mercury is the Roman god of commerce, communication, and travel. This
          library is meant to connect all of my personal projects together.
        </DocsProse>
      </DocsSection>

      <DocsSection id="built-with" title="Built with">
        <DocsProse>
          Mercury is a shadcn registry of source files. Components land in the
          app; they are not imported from a runtime package.
        </DocsProse>
        <ul className="flex flex-col gap-3 text-base text-foreground/80">
          <li>React and TypeScript</li>
          <li>
            Tailwind CSS 4, with semantic tokens such as{" "}
            <code>bg-background</code> and <code>bg-hover</code>
          </li>
          <li>
            shadcn CLI and registry, so each item installs with its files and
            dependencies
          </li>
          <li>
            Base UI for primitives. Use <code>render</code>, not Radix{" "}
            <code>asChild</code>
          </li>
          <li>Geist for UI and body; Geist Serif for display type</li>
          <li>
            Heroicons, <code>16/solid</code> in controls and{" "}
            <code>24/outline</code> on Empty and Error
          </li>
          <li>Motion for durations, easing, and springs</li>
          <li>Next.js for the starter app and these docs</li>
          <li>React Hook Form and Zod for forms</li>
          <li>TanStack Table and TanStack Virtual for Data table</li>
          <li>Recharts for Bar chart and Line chart</li>
        </ul>
      </DocsSection>

      <DocsSection id="using" title="Using Mercury">
        <DocsProse>
          You need a React app with Tailwind and a{" "}
          <code>components.json</code> file, or you can start a new Next.js app
          from the starter. Each registry item copies its source, pulls its
          direct dependencies, and ships the tokens it needs. Do not copy this
          site&apos;s <code>globals.css</code>.
        </DocsProse>
        <DocsProse>
          Search the registry before writing UI:{" "}
          <code>npx shadcn@latest search {OWNER_REPO}</code>. Bare names such as{" "}
          <code>button</code> mean official shadcn. Mercury items are{" "}
          <code>{OWNER_REPO}/&lt;item&gt;</code>, or{" "}
          <code>@mercury/&lt;item&gt;</code> after the starter or setup
          registers that namespace.
        </DocsProse>
        <DocsProse>
          Open Customize to copy an agent prompt that already includes theme,
          radius, icons, and the rest of the kit settings. Hand
          an agent <Link href="/llms.txt">/llms.txt</Link>. After install, a
          new app keeps the conventions in <code>AGENTS.md</code>; an existing
          app gets <code>MERCURY.md</code>.
        </DocsProse>
        <DocsProse>
          Faq, Highlight, Lightbox, and Sound stay a la carte. The starter and
          setup leave them out on purpose.
        </DocsProse>
      </DocsSection>

      <DocsSection id="new-app" title="Start a new app">
        <DocsProse>
          Create a Next.js app with the starter kit, providers, tokens,
          Guardrails, and an AppShell home screen already wired:
        </DocsProse>
        <InstallCommand
          command={`npx shadcn@latest create -n my-app -t next ${starterUrl()}`}
        />
        <DocsProse>
          Replace <code>my-app</code> with the project name, then run{" "}
          <code>npm run dev</code> in the new folder. Later adds are short:{" "}
          <code>npx shadcn@latest add @mercury/&lt;item&gt;</code>.
        </DocsProse>
      </DocsSection>

      <DocsSection id="existing-app" title="Update an existing app">
        <DocsProse>
          An existing shadcn app can take the same starter kit and settings.
          The app needs <code>components.json</code>. Then:
        </DocsProse>
        <InstallCommand
          command={`npx shadcn@latest add ${setupUrl()} --overwrite`}
        />
        <DocsProse>
          <code>--overwrite</code> replaces same-named stock shadcn files such
          as <code>button.tsx</code> and <code>dialog.tsx</code> with this
          library&apos;s versions. Without it, the CLI prompts per file and
          exits in a non-interactive shell before any component is written.
        </DocsProse>
        <DocsProse>
          Wrap the root layout in the generated Providers, or in{" "}
          <code>MercuryProvider</code> plus <code>ToastProvider</code> and{" "}
          <code>Toaster</code>. Setup leaves ESLint alone: spread{" "}
          <code>mercury()</code> last in <code>eslint.config.mjs</code> so{" "}
          <Link href="/component/guardrails">Guardrails</Link> run. Add a line
          with <code>@MERCURY.md</code> to <code>AGENTS.md</code> or{" "}
          <code>CLAUDE.md</code> so agents read the conventions.
        </DocsProse>
      </DocsSection>

      <DocsSection id="single-component" title="Use a single component">
        <DocsProse>
          A single component can land on its own. Add one item. It pulls only
          its tokens and direct dependencies, so a Button or Dialog can go into
          an app that is not fully on Mercury yet:
        </DocsProse>
        <InstallCommand
          command={`npx shadcn@latest add ${OWNER_REPO}/button`}
        />
        <DocsProse>
          Swap <code>button</code> for any item slug. Each component page lists
          its install command. A full app still uses the starter or setup, so
          providers, surfaces, and Guardrails are in place.
        </DocsProse>
      </DocsSection>

      <DocsSection id="updates" title="Keep it current">
        <DocsProse>
          Copying source does not push later fixes into the project. Installed
          files start with a <code>{"// @mercury"}</code> stamp. Compare that
          stamp with the changelog:
        </DocsProse>
        <InstallCommand
          command={`npx shadcn@latest view ${OWNER_REPO}/changelog`}
        />
        <DocsProse>
          If the registry is newer, re-add the items that changed with{" "}
          <code>npx shadcn@latest add {OWNER_REPO}/&lt;item&gt;</code>.
        </DocsProse>
      </DocsSection>

      <DocsSection id="next" title="Next">
        <DocsProse>
          Browse the <Link href="/showcase">Showcase</Link>, read{" "}
          <Link href="/guidelines">Design guidelines</Link>, and use{" "}
          <Link href="/foundations/color">Foundations</Link> for color, type,
          space, shape, and breakpoints. Agents should start from{" "}
          <Link href="/llms.txt">/llms.txt</Link>.
        </DocsProse>
      </DocsSection>
    </DocsArticle>
  )
}
