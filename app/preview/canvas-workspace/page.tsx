import type { Metadata } from "next"

import { SAMPLE_HOST } from "@/components/image-canvas/data"
import { WORKS } from "@/components/workspace/data"
import { Workspace } from "@/components/workspace/workspace"

export const metadata: Metadata = {
  title: "Canvas workspace preview — Mercury",
}

// This site is the sample host, so it serves its own copies.
const local = (url: string) => url.replace(SAMPLE_HOST, "")
const works = WORKS.map((work) => ({
  ...work,
  image: {
    ...work.image,
    src: local(work.image.src),
    thumb: local(work.image.thumb),
    lowSrc: work.image.lowSrc && local(work.image.lowSrc),
  },
}))

export default function CanvasWorkspacePreviewPage() {
  return <Workspace works={works} />
}
