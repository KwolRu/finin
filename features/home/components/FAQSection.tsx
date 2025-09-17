import { Container } from '@/shared/ui/Container'

export function FAQSection() {
  const items = [
    { q: 'Как начать инвестировать?', a: 'Зарегистрируйтесь и выберите предложение.' },
    { q: 'Какие риски?', a: 'Все инвестиции связаны с рисками, изучайте документы.' },
    { q: 'Как вывести средства?', a: 'Вывод доступен из личного кабинета.' }
  ]
  return (
    <section className="py-12 bg-white">
      <Container>
        <h2 className="text-2xl font-semibold mb-6">Частые вопросы</h2>
        <div className="divide-y border border-muted-200 rounded-xl bg-white">
          {items.map((it, i) => (
            <details key={i} className="p-4 group">
              <summary className="cursor-pointer font-medium">{it.q}</summary>
              <p className="text-gray-600 mt-2">{it.a}</p>
            </details>
          ))}
        </div>
      </Container>
    </section>
  )
}

