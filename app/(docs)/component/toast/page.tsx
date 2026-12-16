import type { Metadata } from "next"

import {
  ToastDocsRoot,
  ToastPlaygroundDemo,
  ToastPositionDemo,
  ToastPromiseDemo,
  ToastStackDemo,
  ToastVariantsDemo,
} from "@/app/demos/toast-docs"
import { CodeBlock } from "@/components/site/code-block"
import {
  DocsArticle,
  DocsProse,
  DocsSection,
  DocsSubsection,
  DocsTable,
} from "@/components/site/docs-article"
import { getCatalogItem, installCommand } from "@/lib/catalog"

export const metadata: Metadata = {
  title: "Toast — Mercury",
  description:
    "Base UI toast stack on the surface ladder: a deck that fans out on hover, four variants, optional description, action, and dismiss, swipe to close, and a live region screen readers announce.",
}

const toc = [
  { id: "overview", title: "Overview" },
  { id: "setup", title: "Setup" },
  {
    id: "variants",
    title: "Variants",
    items: [
      { id: "variant", title: "Style" },
    ],
  },
  { id: "stacking", title: "Stacking" },
  { id: "position", title: "Position" },
  { id: "promise", title: "Promise" },
  { id: "accessibility", title: "Accessibility" },
  { id: "api", title: "API" },
]

const setupSample = `import { Toaster, ToastProvider } from "@/components/ui/toast"

// app/layout.tsx, inside MercuryProvider
<ToastProvider>
  {children}
  <Toaster />
</ToastProvider>`

const usageSample = `import { toast } from "@/components/ui/toast"

toast("Draft saved")

toast.success("Invite sent", {
  description: "Ada will get an email with a link to join.",
  action: { label: "Undo", onClick: revokeInvite },
})`

const hookSample = `import { useToastManager } from "@/components/ui/toast"

const { toasts, add, close } = useToastManager()`

export default function ToastPage() {
  const item = getCatalogItem("toast")
  if (!item) return null

  return (
    <DocsArticle install={installCommand(item.slug)} lede={item.description} title={item.title} toc={toc}>
      <ToastDocsRoot>
        <DocsSection id="setup" title="Setup">
          <DocsProse>
            One <code>ToastProvider</code> and one <code>Toaster</code> at the
            root. Then <code>toast()</code> works from anywhere.
          </DocsProse>
          <CodeBlock>{setupSample}</CodeBlock>
          <DocsProse>
            Five seconds, then gone. The stack waits while the pointer or focus
            is on it. Swipe to dismiss.
          </DocsProse>
          <ToastPlaygroundDemo />
          <CodeBlock>{usageSample}</CodeBlock>
        </DocsSection>

        <DocsSection id="variants" title="Variants">
          <DocsSubsection id="variant" title="Style">
            <DocsProse>
              <code>success</code> and <code>warning</code> use sage and amber.{" "}
              <code>destructive</code> interrupts. <code>toast.error</code> is
              that alias.
            </DocsProse>
            <ToastVariantsDemo />
          </DocsSubsection>
        </DocsSection>

        <DocsSection id="stacking" title="Stacking">
          <DocsProse>
            Newer in front. Older tuck behind. Hover or focus fans the stack
            and pauses dismiss. Past <code>limit</code> (4), the oldest leaves.
          </DocsProse>
          <ToastStackDemo />
        </DocsSection>

        <DocsSection id="position" title="Position">
          <DocsProse>
            Six positions. Swipe follows the edge the stack sits against. Toasts
            lift two steps, like a menu.
          </DocsProse>
          <ToastPositionDemo />
        </DocsSection>

        <DocsSection id="promise" title="Promise">
          <DocsProse>
            <code>toast.promise</code> turns loading into success or error. It
            does not swallow the rejection.
          </DocsProse>
          <ToastPromiseDemo />
        </DocsSection>

        <DocsSection id="accessibility" title="Accessibility">
          <DocsProse>
            Polite by default. Destructive interrupts. F6 moves into the stack.
            Never put the only copy of something a person must act on in a
            toast.
          </DocsProse>
        </DocsSection>

        <DocsSection id="api" title="API">
          <DocsProse>
            <code>toast(title, options)</code> and its variants return the
            toast id. <code>toast.dismiss(id)</code> closes one toast, or all
            of them with no id.
          </DocsProse>
          <DocsTable
            headers={["Option", "Values", "Default"]}
            rows={[
              [<code key="p">description</code>, "ReactNode", "none"],
              [
                <code key="p">action</code>,
                "{ label, onClick }. Pressing it also dismisses.",
                "none",
              ],
              [<code key="p">dismissible</code>, "boolean", <code key="d">true</code>],
              [
                <code key="p">duration</code>,
                "milliseconds · 0 keeps it until dismissed",
                <code key="d">5000</code>,
              ],
              [<code key="p">id</code>, "string. Reusing an id updates that toast.", "generated"],
              [<code key="p">onClose</code>, "() => void", "none"],
              [<code key="p">onRemove</code>, "() => void, after the exit transition", "none"],
            ]}
          />
          <DocsProse>
            <code>timeout</code> is 5000. <code>limit</code> is 4. Position
            defaults to <code>bottom-right</code>.
          </DocsProse>
          <CodeBlock>{hookSample}</CodeBlock>
        </DocsSection>
      </ToastDocsRoot>
    </DocsArticle>
  )
}
