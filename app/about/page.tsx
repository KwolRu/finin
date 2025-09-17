import type { Metadata } from 'next'
import { Container } from '@shared/ui/Container'
import { buildMetadata } from '@shared/seo/seo'

export async function generateMetadata(): Promise<Metadata> {
  return buildMetadata({ path: '/about', title: 'О нас — Финин' })
}

export default function AboutPage() {
  return (
    <Container>
      <h1 className="text-3xl font-semibold mb-4">О нас</h1>
      <p className="text-gray-600">Компания, миссия, ценности, команда и контакты.</p>
    </Container>
  )
}

