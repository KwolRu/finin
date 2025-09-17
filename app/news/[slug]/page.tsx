import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { Container } from '@shared/ui/Container'
import { getPostBySlug, getAllSlugs } from '@features/news/lib/news'
import { buildMetadata } from '@shared/seo/seo'

export async function generateStaticParams() {
  return getAllSlugs().map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const post = await getPostBySlug(params.slug)
  if (!post) return {}
  return buildMetadata({ path: `/news/${params.slug}`, title: post.meta.title, description: post.meta.excerpt })
}

export default async function NewsPostPage({ params }: { params: { slug: string } }) {
  const post = await getPostBySlug(params.slug)
  if (!post) notFound()
  return (
    <Container>
      <article className="prose lg:prose-lg max-w-none">
        <h1>{post.meta.title}</h1>
        <p className="text-sm text-gray-500">{new Date(post.meta.date).toLocaleDateString('ru-RU')}</p>
        <div dangerouslySetInnerHTML={{ __html: post.html }} />
      </article>
    </Container>
  )
}

