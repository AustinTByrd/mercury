import type { ReactNode } from "react"

/**
 * Remounts on every navigation, including `/component/[slug]` param changes,
 * so the new page's sections blur in one after another (see `.docs-page-enter`
 * in globals.css).
 */
export default function DocsTemplate({
  children,
}: Readonly<{ children: ReactNode }>) {
  return <div className="docs-page-enter">{children}</div>
}
