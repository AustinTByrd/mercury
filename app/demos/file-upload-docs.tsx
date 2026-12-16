"use client"

import * as React from "react"

import { FileUpload } from "@/components/ui/file-upload"

export function FileUploadDemo() {
  const [files, setFiles] = React.useState<FileList | null>(null)

  return (
    <div className="max-w-md">
      <FileUpload onValueChange={setFiles} value={files} />
    </div>
  )
}