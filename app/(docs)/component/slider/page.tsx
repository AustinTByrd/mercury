import type { Metadata } from "next"

import {
  SliderCompactDemo,
  SliderDefaultDemo,
  SliderDefaultDisabledDemo,
  SliderDefaultFormatDemo,
  SliderDisabledDemo,
  SliderFormatDemo,
  SliderNonUniformDemo,
  SliderRangeDemo,
  SliderScrubberDemo,
  SliderStepsDemo,
  SliderValueDisplayDemo,
} from "@/app/demos/slider-docs"
import {
  DocsArticle,
  DocsProse,
  DocsSection,
  DocsSubsection,
  DocsTable,
} from "@/components/site/docs-article"
import { getCatalogItem, installCommand } from "@/lib/catalog"

export const metadata: Metadata = {
  title: "Slider — Mercury",
  description:
    "One slider, two ladder steps: the default step's pip/scrubber design, and the compact step's dense design with track fill, range mode, and value display.",
}

const toc = [
  { id: "overview", title: "Overview" },
  {
    id: "variants",
    title: "Variants",
    items: [
      { id: "compact", title: "Compact" },
      { id: "default", title: "Default" },
      { id: "scrubber", title: "Scrubber" },
    ],
  },
  { id: "range", title: "Range" },
  { id: "steps", title: "Steps" },
  { id: "non-uniform", title: "Non-uniform steps" },
  { id: "value-display", title: "Value display" },
  {
    id: "format",
    title: "Format",
    items: [
      { id: "format-compact", title: "Compact" },
      { id: "format-default", title: "Default" },
    ],
  },
  {
    id: "state",
    title: "State",
    items: [
      { id: "disabled-compact", title: "Compact" },
      { id: "disabled-default", title: "Default" },
    ],
  },
  { id: "api", title: "API" },
]

export default function SliderPage() {
  const item = getCatalogItem("slider")
  if (!item) return null

  return (
    <DocsArticle
      install={installCommand(item.slug)}
      lede="One slider, two ladder steps: the default step's pip/scrubber design, and the compact step's dense design with track fill, range mode, and value display."
      title={item.title}
      toc={toc}
    >
      <DocsSection id="variants" title="Variants">
        <DocsSubsection id="compact" title="Compact">
          <DocsProse>
            Dense thumb on a pill track. Value sits beside the track and is
            click-to-edit.
          </DocsProse>
          <SliderCompactDemo />
        </DocsSubsection>
        <DocsSubsection id="default" title="Default">
          <DocsProse>
            Pip row: label and value in a bordered 32px control, one dot per
            step, springing fill.
          </DocsProse>
          <SliderDefaultDemo />
        </DocsSubsection>

        <DocsSubsection id="scrubber" title="Scrubber">
          <DocsProse>
            Continuous drag across the row; fill sticks to the pointer.
          </DocsProse>
          <SliderScrubberDemo />
        </DocsSubsection>
      </DocsSection>

      <DocsSection id="range" title="Range">
        <DocsProse>
          Pass a two-number array for two thumbs that cannot cross. Always
          uses the compact engine.
        </DocsProse>
        <SliderRangeDemo />
      </DocsSection>

      <DocsSection id="steps" title="Steps">
        <DocsProse>
          Uniform step with optional track dots. Masked on the filled side.
        </DocsProse>
        <SliderStepsDemo />
      </DocsSection>

      <DocsSection id="non-uniform" title="Non-uniform steps">
        <DocsProse>
          A discrete <code>steps</code> list snaps the thumb and walks on
          arrow keys.
        </DocsProse>
        <SliderNonUniformDemo />
      </DocsSection>

      <DocsSection id="value-display" title="Value display">
        <DocsProse>
          Left, right, or a tooltip that appears while interacting.
        </DocsProse>
        <SliderValueDisplayDemo />
      </DocsSection>

      <DocsSection id="format" title="Format">
        <DocsProse>
          <code>formatValue</code> shapes every label and tooltip.
        </DocsProse>
        <DocsSubsection id="format-compact" title="Compact">
          <SliderFormatDemo />
        </DocsSubsection>
        <DocsSubsection id="format-default" title="Default">
          <SliderDefaultFormatDemo />
        </DocsSubsection>
      </DocsSection>

      <DocsSection id="state" title="State">
        <DocsSubsection id="disabled-compact" title="Compact">
          <SliderDisabledDemo />
        </DocsSubsection>
        <DocsSubsection id="disabled-default" title="Default">
          <SliderDefaultDisabledDemo />
        </DocsSubsection>
      </DocsSection>

      <DocsSection id="api" title="API">
        <DocsProse>
          Default is the pip scrubber. Compact is the dense track. Compact-only
          props always render the compact design.
        </DocsProse>
        <DocsTable
          headers={["Prop", "Type", "Default"]}
          rows={[
            [
              <code key="s">size</code>,
              '"default" | "compact"',
              "from SizeProvider",
            ],
            [
              <code key="v">variant</code>,
              '"pips" | "scrubber"',
              '"pips"',
            ],
            [
              <code key="val">value</code>,
              "number | [number, number]",
              "—",
            ],
            [
              <code key="oc">onChange</code>,
              "(value) => void",
              "—",
            ],
            [<code key="min">min / max / step</code>, "number", "0 / 100 / 1"],
            [
              <code key="st">steps / showSteps</code>,
              "number[] / boolean",
              "— / false",
            ],
            [
              <code key="sv">showValue / valuePosition</code>,
              'boolean / "left" | "right" | "top" | "bottom" | "tooltip"',
              'true / "left"',
            ],
            [
              <code key="fv">formatValue</code>,
              "(v: number) => string",
              "String",
            ],
            [<code key="l">label</code>, "string", "—"],
            [<code key="d">disabled</code>, "boolean", "false"],
          ]}
        />
      </DocsSection>
    </DocsArticle>
  )
}
