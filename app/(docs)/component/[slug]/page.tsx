import type { Metadata } from "next"
import { notFound } from "next/navigation"

import { DocsArticle } from "@/components/site/docs-article"
import { catalog, dedicatedSlugs, getCatalogItem, installCommand } from "@/lib/catalog"

export function generateStaticParams() {
  return catalog
    .filter((item) => !dedicatedSlugs.has(item.slug))
    .map((item) => ({ slug: item.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const item = getCatalogItem(slug)
  if (!item) return {}
  return { title: `${item.title} — Mercury`, description: item.description }
}

export default async function ComponentPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const item = getCatalogItem(slug)
  if (!item) notFound()

  const toc = [
    { id: "overview", title: "Overview" },
  ]

  return (
    <DocsArticle
      install={installCommand(item.slug)}
      lede={item.description}
      title={item.title}
      toc={toc}
    />
  )
}
