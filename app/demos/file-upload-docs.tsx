"use client"

import * as React from "react"

import { PlaygroundFigure, PlaygroundStage } from "@/components/site/playground"
import { FileUpload } from "@/components/ui/file-upload"

const FILE_UPLOAD_CODE = `import { FileUpload } from "@/components/ui/file-upload"

<FileUpload accept="image/*" onValueChange={setFiles} />`

export function FileUploadDemo() {
  const [files, setFiles] = React.useState<FileList | null>(null)

  return (
    <PlaygroundFigure code={FILE_UPLOAD_CODE}>
      <PlaygroundStage>
        <div className="w-full max-w-md">
          <FileUpload onValueChange={setFiles} value={files} />
        </div>
      </PlaygroundStage>
    </PlaygroundFigure>
  )
}