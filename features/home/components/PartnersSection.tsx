import Image from 'next/image'
import { Container } from '@/shared/ui/Container'

export function PartnersSection() {
  return (
    <section className="py-12 bg-white">
      <Container>
        <h2 className="text-2xl font-semibold mb-6">Наши партнёры</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6 items-center">
          {[1,2,3,4,5,6].map((i) => (
            <div key={i} className="h-10 relative opacity-80">
              <div className="w-full h-full rounded bg-muted-200" />
            </div>
          ))}
        </div>
      </Container>
    </section>
  )
}

