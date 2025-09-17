import type { Metadata } from 'next'
import { Container } from '@shared/ui/Container'
import { buildMetadata } from '@shared/seo/seo'

export async function generateMetadata(): Promise<Metadata> {
  return buildMetadata({ path: '/loans', title: 'Займы бизнесу — Финин' })
}

export default function LoansPage() {
  return (
    <Container>
      <h1 className="text-3xl font-semibold mb-4">Займы бизнесу</h1>
      <p className="text-gray-600">Информация о займах и условиях для бизнеса.</p>
    </Container>
  )
}

