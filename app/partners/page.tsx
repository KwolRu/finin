import type { Metadata } from 'next'
import { Container } from '@shared/ui/Container'
import { buildMetadata } from '@shared/seo/seo'

export async function generateMetadata(): Promise<Metadata> {
  return buildMetadata({ path: '/partners', title: 'Партнёрам — Финин' })
}

export default function PartnersPage() {
  return (
    <Container>
      <h1 className="text-3xl font-semibold mb-4">Партнёрам</h1>
      <p className="text-gray-600">Сотрудничество, условия и возможности партнёрства.</p>
    </Container>
  )
}

