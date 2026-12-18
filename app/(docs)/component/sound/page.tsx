import type { Metadata } from "next"
import Link from "next/link"

import { SoundAuditionDemo, SoundComponentsDemo } from "@/app/demos/sound-docs"
import { CodeBlock } from "@/components/site/code-block"
import {
  DocsArticle,
  DocsProse,
  DocsSection,
  DocsSubsection,
  DocsTable,
} from "@/components/site/docs-article"
import { getCatalogItem, installCommand, type TocItem } from "@/lib/catalog"

export const metadata: Metadata = {
  title: "Sound — Mercury",
  description:
    "Optional Web Audio interaction sounds synthesized live via @anaarsonist/ruido. A la carte, zero bytes when off, and off by default in consumer apps.",
}

const toc: TocItem[] = [
  { id: "overview", title: "Overview" },
  { id: "audition", title: "Audition" },
  {
    id: "tradeoffs",
    title: "Trade-offs",
    items: [
      { id: "pros-and-cons", title: "Pros and cons" },
      { id: "optional-default", title: "Optional and off by default" },
      { id: "performance", title: "Performance impact" },
      { id: "ux-risks", title: "UX risks and restraint" },
    ],
  },
  { id: "components", title: "Component cues" },
  { id: "setup", title: "Setup" },
  { id: "api", title: "API" },
]

const SETUP_CODE = `// app/providers.tsx — optional, a la carte (not in starter)
import { MercuryProvider } from "@/components/mercury-provider"
import { SoundProvider } from "@/lib/sound"

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <MercuryProvider>
      <SoundProvider
        defaultEnabled={false}
        defaultTheme="glass"
        storageKey="app-sound"
      >
        {children}
      </SoundProvider>
    </MercuryProvider>
  )
}`

const MUTE_TOGGLE_CODE = `import { Switch } from "@/components/ui/switch"
import { useSoundSettings } from "@/lib/sound"

export function SoundToggle() {
  const { enabled, setEnabled } = useSoundSettings()
  return (
    <Switch
      checked={enabled}
      label="Interface sounds"
      onToggle={() => setEnabled(!enabled)}
    />
  )
}`

export default function SoundPage() {
  const item = getCatalogItem("sound")
  if (!item) return null

  return (
    <DocsArticle
      install={installCommand(item.slug)}
      lede={item.description}
      title={item.title}
      toc={toc}
    >
      <DocsProse>
        Powered by{" "}
        <a href="https://ruido.ana.sh" rel="noreferrer" target="_blank">
          ruido
        </a>
        , every cue is synthesized live with the Web Audio API from layered
        tones, FM voices, filtered noise, and modal resonances—no{" "}
        <code>.mp3</code> or <code>.wav</code> files to host or preload. You can
        switch materials or mute the docs site at any time from the{" "}
        <strong>Customize</strong> menu in the sidebar rail.
      </DocsProse>

      <DocsSection id="audition" title="Audition">
        <DocsProse>
          A cue names an interface job, not a sound file. Every material ships
          the same eleven cues matched by loudness, and emphasis rearranges
          layers rather than just turning up gain.
        </DocsProse>
        <SoundAuditionDemo />
      </DocsSection>

      <DocsSection id="tradeoffs" title="Trade-offs">
        <DocsProse>
          Interface sound is polarizing. Before adding{" "}
          <code>@mercury/sound</code> to an app, weigh whether tactile audio
          genuinely helps your product—most work tools should stay quiet by
          default.
        </DocsProse>

        <DocsSubsection id="pros-and-cons" title="Pros and cons">
          <DocsTable
            headers={["Side", "What to know"]}
            rows={[
              [
                "Pros",
                "Zero audio asset files to bundle or copy across registries; subtle pitch/force variation prevents robotic repetition; semantic cue names map cleanly onto Mercury components; decoupled from UI components via data-ruido attributes and a tiny zero-dep event bridge in lib/theme.ts.",
              ],
              [
                "Cons",
                "Many users actively dislike UI sound in open offices, on calls, or while listening to music; @anaarsonist/ruido is a young 0.1.0 package (Mercury wraps it behind @/lib/sound to insulate API churn); iOS Safari routes Web Audio through the media channel and may ignore the hardware mute switch.",
              ],
            ]}
          />
        </DocsSubsection>

        <DocsSubsection id="optional-default" title="Optional and off by default">
          <DocsProse>
            <code>@mercury/sound</code> is strictly <strong>a la carte</strong>.
            It is not installed by <code>starter</code> or <code>setup</code>,
            and <code>MercuryProvider</code> does not depend on it. Even when
            installed, <code>SoundProvider</code> defaults to{" "}
            <code>defaultEnabled=&#123;false&#125;</code> so consumer apps stay
            silent until a user opts in.
          </DocsProse>
          <DocsProse>
            On this docs site only, <strong>Customize</strong> enables a live
            preview (<code>Glass</code>) so you can hear how components respond
            and switch it straight to <code>Off</code>, <code>Wood</code>, or{" "}
            <code>Synth</code>.
          </DocsProse>
        </DocsSubsection>

        <DocsSubsection id="performance" title="Performance impact">
          <DocsProse>
            Measured against <code>@anaarsonist/ruido@0.1.0</code>. Because{" "}
            <code>SoundProvider</code> dynamically imports the synth only when
            enabled, muted users pay zero runtime or bundle cost.
          </DocsProse>
          <DocsTable
            headers={["Dimension", "Cost", "Notes"]}
            rows={[
              [
                "Bundle (sound off)",
                "0 KB initial",
                "UI components only carry plain data-ruido* attributes and a ~15-line emitSound() check in lib/theme.ts. @anaarsonist/ruido is never downloaded until enabled becomes true.",
              ],
              [
                "Bundle (sound on)",
                "~10–13 KB gzipped",
                "Core + Glass theme (~35–40 KB raw ESM, zero runtime deps, zero audio files). Wood and Synth themes load on demand via dynamic subpath imports.",
              ],
              [
                "Idle CPU & battery",
                "Negligible / zero",
                "Off: zero listeners and no AudioContext. On: one lazy AudioContext created on first gesture and auto-suspended when idle after reverb tails decay.",
              ],
              [
                "Per interaction",
                "Sub-millisecond",
                "Web Audio DSP runs off the main thread. Send reverb is shared per context, voices cap at 32 (replacing prior voices on retrigger), and rapid cues are rate-limited.",
              ],
              [
                "Caveats",
                "Minor first-play blip",
                "Generating the stereo reverb impulse on the first unlock does a small one-time buffer fill. High-frequency events (continuous scrubbers, hover, streamed tokens) should never emit cues.",
              ],
            ]}
          />
        </DocsSubsection>

        <DocsSubsection id="ux-risks" title="UX risks and restraint">
          <ul className="flex flex-col gap-2.5 text-base text-foreground/80">
            <li>
              <strong>Always ship a persistent mute toggle.</strong> Pass{" "}
              <code>storageKey</code> on <code>SoundProvider</code> and expose a
              visible setting via <code>useSoundSettings()</code>.
            </li>
            <li>
              <strong>Do not add sound to CRUD tools unprompted.</strong> Sound
              fits creative canvases, media controls, tactile utilities, and
              explicit opt-in experiences—not every internal admin table.
            </li>
            <li>
              <strong>Keep text fields silent by default.</strong>{" "}
              <code>Input</code> and <code>Textarea</code> do not emit{" "}
              <code>type</code> cues unless you explicitly opt a field in with{" "}
              <code>data-ruido=&quot;type&quot;</code> (password fields are
              always ignored).
            </li>
            <li>
              <strong>Never cue on hover, continuous drags, or streams.</strong>{" "}
              <code>PopoverSourceChip</code> hover opens and continuous{" "}
              <code>Slider</code> scrubbers stay silent; only discrete{" "}
              <code>pips</code> / <code>steps</code> snaps emit subtle{" "}
              <code>select</code>.
            </li>
            <li>
              <strong>Respect motion sensitivity when appropriate.</strong> Pass{" "}
              <code>respectReducedMotion</code> on <code>SoundProvider</code> to
              mute automatically when{" "}
              <code>prefers-reduced-motion: reduce</code> matches.
            </li>
          </ul>
        </DocsSubsection>
      </DocsSection>

      <DocsSection id="components" title="Component cues">
        <DocsProse>
          Every interactive Mercury component already carries semantic cue
          wiring—either via <code>data-ruido</code> attributes or the zero-dep{" "}
          <code>emitSound()</code> bridge. Overlay triggers and close buttons
          suppress <code>Button</code>&apos;s <code>tap</code> so each
          interaction plays one clean cue.
        </DocsProse>
        <SoundComponentsDemo />
        <DocsTable
          headers={["Component", "Cue & emphasis", "Notes"]}
          rows={[
            [
              <Link href="/component/button" key="button">
                Button
              </Link>,
              <span key="button-cue">
                <code>tap</code> (<code>normal</code> on default/primary/destructive;{" "}
                <code>subtle</code> on outlined/ghost/link)
              </span>,
              "Pass sound={false} or data-sound=\"off\" to silence a specific button.",
            ],
            [
              <span key="toggles">
                <Link href="/component/switch">Switch</Link>,{" "}
                <Link href="/component/toggle-button">Toggle button</Link>
              </span>,
              <code key="toggles-cue">toggle</code>,
              "Switch fires once across click, keyboard, and drag past midpoint.",
            ],
            [
              <span key="checks">
                <Link href="/component/checkbox">Checkbox</Link>,{" "}
                <Link href="/component/checkbox-group">Checkbox group</Link>
              </span>,
              <span key="checks-cue">
                <code>toggle</code> (<code>subtle</code>)
              </span>,
              "Fires on state change only.",
            ],
            [
              <span key="selects">
                <Link href="/component/tabs">Tabs</Link>,{" "}
                <Link href="/component/radio-group">Radio group</Link>
              </span>,
              <span key="selects-cue">
                <code>select</code> (<code>subtle</code> on radios)
              </span>,
              "Clicking the already-selected tab or radio stays silent.",
            ],
            [
              <span key="nav">
                <Link href="/component/list">List</Link>,{" "}
                <Link href="/component/pagination">Pagination</Link>,{" "}
                <Link href="/component/sidebar">Sidebar</Link>,{" "}
                <Link href="/component/date-picker">Date picker</Link>
              </span>,
              <span key="nav-cue">
                <code>select</code> (<code>subtle</code>)
              </span>,
              "Sidebar collapsible sections emit subtle open/close.",
            ],
            [
              <span key="modals">
                <Link href="/component/dialog">Dialog</Link>,{" "}
                <Link href="/component/drawer">Drawer</Link>,{" "}
                <Link href="/component/sheet">Sheet</Link>,{" "}
                <Link href="/component/lightbox">Lightbox</Link>
              </span>,
              <span key="modals-cue">
                <code>open</code> / <code>close</code>
              </span>,
              "Covers triggers, Escape, backdrop click, and swipe-to-dismiss without double-firing tap.",
            ],
            [
              <span key="menus">
                <Link href="/component/menu">Menu</Link>,{" "}
                <Link href="/component/select">Select</Link>,{" "}
                <Link href="/component/combobox">Combobox</Link>,{" "}
                <Link href="/component/popover">Popover</Link>
              </span>,
              <span key="menus-cue">
                <code>open</code> / <code>close</code> / <code>select</code> (
                <code>subtle</code>)
              </span>,
              "Picking an item suppresses simultaneous close; Popover skips hover-triggered source chips.",
            ],
            [
              <span key="disclosure">
                <Link href="/component/accordion">Accordion</Link>,{" "}
                <Link href="/component/faq">FAQ</Link>
              </span>,
              <span key="disclosure-cue">
                <code>open</code> / <code>close</code> (<code>subtle</code>)
              </span>,
              "Plays open when expanding and close when collapsing.",
            ],
            [
              <Link href="/component/toast" key="toast">
                Toast
              </Link>,
              <span key="toast-cue">
                <code>success</code>, <code>warning</code>, <code>error</code>,{" "}
                <code>notify</code>
              </span>,
              "Emitted automatically by toast(), toast.success/warning/error(), and toast.promise().",
            ],
            [
              <span key="forms">
                <Link href="/component/form">Form</Link>,{" "}
                <Link href="/component/file-upload">File upload</Link>
              </span>,
              <span key="forms-cue">
                <code>error</code> / <code>select</code> (<code>subtle</code>)
              </span>,
              "Form emits subtle error when schema validation refuses submit.",
            ],
            [
              <Link href="/component/slider" key="slider">
                Slider
              </Link>,
              <span key="slider-cue">
                <code>select</code> (<code>subtle</code>) on discrete snaps only
              </span>,
              "Pips and steps lists cue on snap changes; continuous scrubbers stay silent.",
            ],
            [
              <span key="inputs">
                <Link href="/component/input">Input</Link>,{" "}
                <Link href="/component/textarea">Textarea</Link>
              </span>,
              <span key="inputs-cue">Silent by default</span>,
              "Opt in per field with {...sound({ cue: \"type\", emphasis: \"subtle\" })}.",
            ],
          ]}
        />
      </DocsSection>

      <DocsSection id="setup" title="Setup">
        <DocsProse>
          Mount <code>SoundProvider</code> once near the root of apps that want
          optional audio, keeping <code>defaultEnabled=&#123;false&#125;</code>{" "}
          and pairing it with a user setting:
        </DocsProse>
        <CodeBlock>{SETUP_CODE}</CodeBlock>
        <CodeBlock>{MUTE_TOGGLE_CODE}</CodeBlock>
      </DocsSection>

      <DocsSection id="api" title="API">
        <DocsTable
          headers={["Export", "Signature", "Purpose"]}
          rows={[
            [
              <code key="provider">SoundProvider</code>,
              <code key="provider-sig">
                defaultEnabled?, enabled?, defaultTheme?, theme?, defaultVolume?,
                volume?, storageKey?, respectReducedMotion?
              </code>,
              "Mounts the lazy ruido engine when active and sets data-mercury-sound=\"on\". Defaults off.",
            ],
            [
              <code key="settings">useSoundSettings</code>,
              <code key="settings-sig">
                () =&gt; &#123; active, enabled, setEnabled, toggle, theme,
                setTheme, volume, setVolume, unlock &#125;
              </code>,
              "Read and control sound settings from a user toggle or settings menu.",
            ],
            [
              <code key="use-sound">useSound</code>,
              <code key="use-sound-sig">(cue, options?) =&gt; (overrides?) =&gt; void</code>,
              "Imperative cue callback for async outcomes (publish, save, error). No-ops when off.",
            ],
            [
              <code key="use-hold">useHold</code>,
              <code key="use-hold-sig">(cue, options?) =&gt; &#123; start, release &#125;</code>,
              "Sustained cue handle (such as loading). Releases automatically on unmount or mute.",
            ],
            [
              <code key="sound-attr">sound</code>,
              <code key="sound-attr-sig">(param?) =&gt; Record&lt;string, string&gt;</code>,
              "Zero-import helper returning data-ruido* attributes to spread on any element.",
            ],
            [
              <code key="emit">emitSound</code>,
              <code key="emit-sig">(cue, options?) =&gt; void</code>,
              "Exported from @/lib/theme so UI primitives can emit cues without importing @mercury/sound.",
            ],
          ]}
        />
      </DocsSection>
    </DocsArticle>
  )
}
