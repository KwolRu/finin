import Link from 'next/link'
import type { Route } from 'next'
import { Container } from '@shared/ui/Container'
import { getLatestPosts } from '@features/news/lib/news'

export default async function LatestNews() {
  const latest = await getLatestPosts(3)
  return (
    <section className="py-12 bg-white">
     
    </section>
  )
}
