import Link from 'next/link'
import { Container } from '@/shared/ui/Container'
import { Card } from '@/shared/ui/Card'
import { IconLoans, IconInvest, IconShares, IconBiz, IconRealty } from '@/shared/icons/PlatformIcons'

const modules = [
  { key: 'loans', title: 'Займы', href: '/loans', Icon: IconLoans },
  { key: 'invest', title: 'Инвестиции', href: '/invest', Icon: IconInvest },
  { key: 'shares', title: 'Акции', href: '/shares', Icon: IconShares },
  { key: 'business', title: 'Бизнес', href: '/partners', Icon: IconBiz },
  { key: 'realty', title: 'Недвижимость', href: '/invest', Icon: IconRealty },
]
import { MainCard } from "@/shared/ui/InfoCard";

export function ModulesSection() {
  return (
    <section className="py-16 con-container">
      <div className="text-center mb-14">
           <h2 className="text-[48px] font-semibold mb-4 line-height-[2.5]" style={{ lineHeight: 'normal' }}>Финин объединяет<span className="text-gray-300 "> ключевые модули<br />для развития бизнеса и капитала</span></h2>
          <p className="text-gray-300 font-regular text-[24px]">
            Мы создали пространство, где каждая роль находит решение: <br />
            вложить, привлечь или стать акционером.
          </p>
        </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <MainCard
          variant="horizontal"
          title="Займы"
          description="Оформите займ с прозрачными условиями на развитие бизнеса"
          subtitle="от 21% годовых"
          pic={<img src="/img/modules/pic.png" alt="Займы" />}
          href="/loans"
        />
        <MainCard
          variant="horizontal"
          title="Займы"
          description="Оформите займ с прозрачными условиями на развитие бизнеса"
          subtitle="от 21% годовых"
          pic={<img src="/img/modules/pic-1.png" alt="Займы" />}
          href="/loans"
        />
        <MainCard
          variant="horizontal"
          title="Займы"
          description="Оформите займ с прозрачными условиями на развитие бизнеса"
          subtitle="от 21% годовых"
          pic={<img src="/img/modules/pic-2.png" alt="Займы" />}
          href="/loans"
        />
        <MainCard
          variant="horizontal"
          title="Займы"
          description="Оформите займ с прозрачными условиями на развитие бизнеса"
          subtitle="от 21% годовых"
          pic={<img src="/img/modules/pic-3.png" alt="Займы" />}
          href="/loans"
        />

      </div>
    </section>
  );
}


