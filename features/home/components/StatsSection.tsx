import { Container } from '@/shared/ui/Container'

export function StatsSection() {
  const stats = [
    { label: 'Инвесторов', value: '25 000+' },
    { label: 'Проектов', value: '1 200+' },
    { label: 'Городов', value: '50+' }
  ]
  return (
    <section className="py-12 bg-white">
      <Container>
        <h2 className="text-2xl font-semibold mb-6">О нас в цифрах</h2>
        <div className="grid gap-4 sm:grid-cols-3">
          {stats.map((s) => (
            <div key={s.label} className="border border-muted-200 rounded-xl p-6 bg-white text-center">
              <div className="text-3xl font-bold text-green-600">{s.value}</div>
              <div className="text-gray-600 mt-1">{s.label}</div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  )
}

