import { Container } from '@/shared/ui/Container'
import { Button } from '@/shared/ui/Button'

export function CTASection() {
  return (
    <section className="py-16 bg-gradient-to-r from-green-200 to-green-100">
      <Container className="text-center">
        <h2 className="text-2xl md:text-3xl font-semibold mb-4">Станьте заёмщиком или инвестором</h2>
        <p className="text-gray-700 mb-6">Присоединяйтесь к платформе Финин — начните инвестировать или привлекайте капитал.</p>
        <div className="flex justify-center gap-4">
          <Button variant="green">Стать инвестором</Button>
          <Button variant="white">Стать заёмщиком</Button>
        </div>
      </Container>
    </section>
  )
}

