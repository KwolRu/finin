"use client";

import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'

import { Container } from '@/shared/ui/Container'

const YEAR_DATA = [
  {
    year: '2025',
    amount: '1 791 905 706 ₽',
    label: 'Выдано займов',
    description: 'Компания выдала первый займ из собственных средств акционеров',
    fundAmount: '224 000 000 ₽',
    fundLabel: 'Общий инвестиционный фонд',
  },
  {
    year: '2024',
    amount: '1 456 789 123 ₽',
    label: 'Общий оборот',
    description: 'Расширение клиентской базы и географии присутствия компании',
    fundAmount: '189 500 000 ₽',
    fundLabel: 'Капитализация компании',
  },
  {
    year: '2023',
    amount: '987 654 321 ₽',
    label: 'Привлеченные инвестиции',
    description: 'Запуск цифровой платформы для работы с клиентами и партнерами',
    fundAmount: '156 000 000 ₽',
    fundLabel: 'Собственные средства',
  },
  {
    year: '2022',
    amount: '524 000 000 ₽',
    label: 'Стартовый капитал',
    description: 'Основание компании и получение первых лицензий',
    fundAmount: '98 000 000 ₽',
    fundLabel: 'Уставный капитал',
  },
] as const

export function HistorySection() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const currentData = YEAR_DATA[currentIndex]

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % YEAR_DATA.length)
  }

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + YEAR_DATA.length) % YEAR_DATA.length)
  }

  return (
    <section className="con-container bg-white py-16 font-[Gilroy]">
      <Container>
        <div className="flex flex-col items-center gap-8">
          <h2 className="text-center text-3xl font-semibold">История компании</h2>
          <div className="flex w-full items-center gap-6">
            <button
              type="button"
              onClick={prevSlide}
              aria-label="Предыдущий год"
              className="flex h-12 w-12 items-center justify-center rounded-full bg-green-500 text-2xl text-white transition hover:bg-green-600"
            >
              ←
            </button>

            <AnimatePresence mode="wait">
              <motion.div
                key={currentData.year}
                initial={{ opacity: 0, x: 80 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -80 }}
                transition={{ duration: 0.5 }}
                className="flex flex-1 flex-col gap-8 md:flex-row md:items-start"
              >
                <div className="flex flex-1 justify-center">
                  <div className="select-none text-[8rem] font-bold leading-none text-green-300 md:text-[12rem] lg:text-[14rem]">
                    {currentData.year}
                  </div>
                </div>

                <div className="flex flex-1 flex-col gap-4 md:grid md:grid-cols-2">
                  <motion.div
                    key={`${currentData.year}-amount`}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.4 }}
                    className="col-span-2 rounded-xl bg-neutral-50 p-6 text-center shadow-sm"
                  >
                    <div className="text-3xl font-bold md:text-4xl">{currentData.amount}</div>
                    <div className="text-sm text-neutral-500 md:text-base">{currentData.label}</div>
                  </motion.div>

                  <button className="rounded-xl bg-green-500 p-6 text-center text-lg font-medium text-white transition hover:bg-green-600">
                    больше о нас →
                  </button>

                  <motion.div
                    key={`${currentData.year}-fund`}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.4 }}
                    className="rounded-xl bg-neutral-50 p-6 text-center shadow-sm"
                  >
                    <div className="text-2xl font-bold md:text-3xl">{currentData.fundAmount}</div>
                    <div className="text-sm text-neutral-500 md:text-base">{currentData.fundLabel}</div>
                  </motion.div>

                  <motion.div
                    key={`${currentData.year}-description`}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.4 }}
                    className="col-span-2 rounded-xl bg-neutral-50 p-6 text-center text-sm text-neutral-700 shadow-sm md:text-base"
                  >
                    {currentData.description}
                  </motion.div>
                </div>
              </motion.div>
            </AnimatePresence>

            <button
              type="button"
              onClick={nextSlide}
              aria-label="Следующий год"
              className="flex h-12 w-12 items-center justify-center rounded-full bg-green-500 text-2xl text-white transition hover:bg-green-600"
            >
              →
            </button>
          </div>
        </div>
      </Container>
    </section>
  )
}
