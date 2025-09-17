import { Container } from '@/shared/ui/Container'
import { VideoCard } from '@/shared/ui/VideoCard'

export function VideosSection() {
  return (
    <section className="py-12 bg-white">
      <Container>
        <h2 className="text-2xl font-semibold mb-6">Видео</h2>
        <div className="grid gap-4 md:grid-cols-3">
          {[1,2,3].map(i => (
            <VideoCard key={i} title={`Видео ${i}`} />
          ))}
        </div>
      </Container>
    </section>
  )
}
