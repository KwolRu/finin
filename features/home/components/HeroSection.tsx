import { Button } from '@/shared/ui/Button'
import { Section } from '@/shared/ui/Section'
import { Container } from '@/shared/ui/Container'
import { H1, Lead } from '@/shared/ui/Typography'

export function HeroSection() {
  return (
    <Section background="gradient" className="p-0">
      <Container>
        <div className="bg-black-500 to-gray-900 rounded-3xl px-6 overflow-hidden min-h-[70vh] md:min-h-screen flex flex-col text-white relative">
          <div className="grid grid-cols-1 gap-8">
            <div className="flex flex-col items-center text-center">
              <div className="flex-wrap items-center gap-8 text-xs text-white/70 mb-4 relative top-10 h-[300px] w-full flex justify-around">
              <div className='gap-2 flex flex-col justify-center'>
                <div className="font-regular text-gray-300 regular text-[22px]">Банк России</div>
                <div className="font-regular text-gray-300 text-[12x]">Имеем лицензию ЦБ России и находимся <br /> в реестре операторов инвестиционных платформ</div>
              </div>
              <div className='gap-2 flex flex-col justify-center'>
                <div className="font-regular text-gray-300 regular text-[22px]">Роскомнадзор</div>
                <div className="font-regular text-gray-300 text-[12x]">Зарегестрированы в реестре Роскомнадзора<br /> № 77–20–018717 приказ 252 от 31.12.2020г.</div>
              </div>
              <div className='gap-2 flex flex-col justify-center'>
                <div className="font-regular text-gray-300 regular text-[22px]">Сколково</div>
                <div className="font-regular text-gray-300 text-[12x]">Мы являемся резидентом Инновационного <br /> Центра Сколково с 2025 года</div>
              </div>
              </div>

              <H1 className="mb-6">Финин — экосистема инвестиций <br /> и развития бизнеса</H1>
              <Lead className="mb-8 max-w-2xl mx-auto text-white/85">
                Платформа, где встречаются предприниматели и инвесторы. <br /> Займы, акции и новые финансовые инструменты — всё в одном месте.
              </Lead>
              <div className="flex justify-center gap-4">
                <Button variant="blur">калькулятор инвестора</Button>
                <Button variant="green">личный кабинет</Button>
              </div>
            </div>

            <div
              className="w-[90vw] absolute m-auto bottom-[-140px] left-0 right-0 flex justify-center -space-x-24"
              style={{ height: '400px', maxWidth: '890px' }}>
              <img src="/img/Card%201.png" alt="Card 1" className="relative w-[400px] top-[-10px] h-[400px] object-cover" />
              <img src="/img/Card%202.png" alt="Card 2" className="relative w-[360px] top-[10px] h-[360px] object-cover" />
              <img src="/img/Card%203.png" alt="Card 3" className="relative w-[360px] top-[40px] h-[360px] object-cover" />
              <img src="/img/Card%204.png" alt="Card 4" className="relative w-[300px] h-[300px] object-cover" />
              <img src="/img/Card%205.png" alt="Card 5" className="relative top-[-40px] w-[346px] h-[346px] object-cover" />
            </div>
          </div>
        </div>
      </Container>
    </Section>
  )
}
