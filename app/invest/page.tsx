import type { Metadata } from 'next'
import { Container } from '@shared/ui/Container'
import { buildMetadata } from '@shared/seo/seo'

export async function generateMetadata(): Promise<Metadata> {
  return buildMetadata({ path: '/invest', title: 'Инвестиции — Финин' })
}

export default function InvestPage() {
  return (
    <Container>
      <h1 className="text-3xl font-semibold mb-4">Инвестиции</h1>
      <p className="text-gray-600">Предложения по инвестициям, условия и ответы на вопросы.</p>
    </Container>
  )
}

