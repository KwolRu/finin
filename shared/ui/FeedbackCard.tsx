import { Card } from './Card'

export function FeedbackCard({ name, text, rating = 5 }: { name: string; text: string; rating?: number }) {
  return (
    <Card className="p-6">
      <div className="flex items-center gap-2 mb-2">
        <div className="font-medium">{name}</div>
        <div className="text-yellow-500 text-sm" aria-label={`Рейтинг ${rating} из 5`}>
          {'★'.repeat(rating)}{'☆'.repeat(5 - rating)}
        </div>
      </div>
      <p className="text-gray-600">{text}</p>
    </Card>
  )
}

