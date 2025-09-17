import Link from 'next/link'
import type { Metadata } from 'next'
import { Container } from '@shared/ui/Container'
import { getAllPostsMeta } from '@features/news/lib/news'
import { buildMetadata } from '@shared/seo/seo'

export async function generateMetadata(): Promise<Metadata> {
  return buildMetadata({ path: '/news', title: 'Новости — Финин' })
}

export default async function NewsIndexPage() {
  const posts = await getAllPostsMeta()
  return (
    <Container>
      <h1 className="text-2xl font-semibold mb-6">Новости</h1>
      <ul className="space-y-5">
        {posts.map((p) => (
          <li key={p.slug} className="border-b border-muted-200 pb-4">
            <h2 className="text-xl font-medium">
              <Link href={`/news/${p.slug}`} className="no-underline hover:underline">
                {p.title}
              </Link>
            </h2>
            <p className="text-sm text-gray-500 mb-2">{new Date(p.date).toLocaleDateString('ru-RU')}</p>
            {p.excerpt && <p className="text-gray-700">{p.excerpt}</p>}
          </li>
        ))}
      </ul>
    </Container>
  )
}

