import type { Metadata } from "next"

import { ImageCanvas } from "@/components/image-canvas/image-canvas"

export const metadata: Metadata = {
  title: "Gallery",
}

export default function GalleryPage() {
  return <ImageCanvas />
}
