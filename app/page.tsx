import type { Metadata } from 'next'
import { buildMetadata } from '@shared/seo/seo'
import { HeroSection } from '@/features/home/components/HeroSection'
import { ModulesSection } from '@/features/home/components/ModulesSection'
import CardScrollList from '@features/home/components/CardScrollList'
import CalculatorSection from '@/features/home/components/CalculatorSection'

import LatestNews from '@/features/home/components/LatestNews'
import MarqueeBlocks from '@/features/home/components/MarqueeBlocks'
import { PartnersSection } from '@/features/home/components/PartnersSection'
import { HistorySection } from '@/features/home/components/HistorySection'
import { StatsSection } from '@/features/home/components/StatsSection'
import { ReviewsSection } from '@/features/home/components/ReviewsSection'
import { FAQSection } from '@/features/home/components/FAQSection'
import { VideosSection } from '@/features/home/components/VideosSection'
import { CTASection } from '@/features/home/components/CTASection'

export async function generateMetadata(): Promise<Metadata> {
  return buildMetadata({
    path: '/',
    title: 'Финин',
  })
}

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ModulesSection />
      <CardScrollList />
      <CalculatorSection />
      <MarqueeBlocks />
      <LatestNews />
      <PartnersSection />
      <HistorySection />
      <StatsSection />
      <ReviewsSection />
      <FAQSection />
      <VideosSection />
      <CTASection />
    </>
  )
}
