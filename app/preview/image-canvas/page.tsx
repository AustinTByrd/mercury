import type { Metadata } from "next"

import { IMAGES, SAMPLE_HOST } from "@/components/image-canvas/data"
import { ImageCanvas } from "@/components/image-canvas/image-canvas"

export const metadata: Metadata = {
  title: "Image canvas preview — Mercury",
}

// This site is the sample host, so it serves its own copies.
const local = (url: string) => url.replace(SAMPLE_HOST, "")
const images = IMAGES.map((image) => ({
  ...image,
  src: local(image.src),
  thumb: local(image.thumb),
  lowSrc: image.lowSrc && local(image.lowSrc),
}))

export default function ImageCanvasPreviewPage() {
  return <ImageCanvas images={images} />
}
