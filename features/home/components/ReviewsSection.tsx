import { Container } from '@/shared/ui/Container'
import { FeedbackCard } from '@/shared/ui/FeedbackCard'

export function ReviewsSection() {
  const items = [
    { name: 'Анна', text: 'Удобная платформа, понятные условия.' },
    { name: 'Павел', text: 'Инвестирую регулярно, всё прозрачно.' },
    { name: 'Ольга', text: 'Помогли привлечь финансирование для бизнеса.' }
  ]
  return (
    <section className="py-12 bg-white">
      <Container>
        <h2 className="text-2xl font-semibold mb-6">Отзывы</h2>
        <div className="grid gap-4 md:grid-cols-3">
          {items.map((it, i) => (
            <FeedbackCard key={i} name={it.name} text={it.text} />
          ))}
        </div>
      </Container>
    </section>
  )
}
