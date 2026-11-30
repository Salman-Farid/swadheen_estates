import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { JournalArticlePage } from '@/components/content/marketing-pages'
import { articles, getArticle } from '@/data/articles'

export function generateStaticParams() {
  return articles.map((article) => ({ slug: article.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const article = getArticle(slug)
  if (!article) return { title: 'Journal' }
  return {
    title: 'Journal article',
    description: article.content.en.excerpt,
  }
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  if (!getArticle(slug)) notFound()
  return <JournalArticlePage slug={slug} />
}
