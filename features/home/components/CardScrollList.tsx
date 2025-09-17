"use client";
import { useEffect, useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@shared/ui/Button";

// данные карточек: отдельные поля prefix / percent / suffix
const cards = [
  {
    id: 1,
    tag: "ВЫСОКОДОХОДНЫЕ ИНВЕСТИЦИИ",
    title: "Госконтракты",
    prefix: "до",
    percent: "36%",
    suffix: "годовых",
    description:
      "Защищённые инструменты с гарантированной доходностью до 25% годовых",
    image: "/img/list/Pic-3.png",
  },
  {
    id: 2,
    tag: "ПОЛУЧАЙТЕ ДИВИДЕНДЫ",
    title: "Акции",
    prefix: "от",
    percent: "18%",
    suffix: "годовых",
    description:
      "Покупка акций – это возможность приумножить капитал, получая прибыль от роста стоимости компании и дивидендов",
    image: "/img/list/Pic-2.png",
  },
  {
    id: 3,
    tag: "ЕЖЕМЕСЯЧНЫЕ ПЛАТЕЖИ",
    title: "Бизнес",
    prefix: "ставка от",
    percent: "25%",
    suffix: "годовых",
    description: "Быстрое и удобное финансирование для роста вашего бизнеса",
    image: "/img/list/Pic.png",
  },
  {
    id: 4,
    tag: "СКОРО",
    title: "Недвижимость",
    prefix: "",
    percent: "",
    suffix: "",
    description: "Новое направление, которое поможет увеличить ваш доход",
    image: "/img/list/Pic-1.png",
  },
];

export default function CardScrollList() {
  const [index, setIndex] = useState(0);
  const sectionRef = useRef<HTMLDivElement>(null);
  const scrolling = useRef(false);

  useEffect(() => {
    const onWheel = (e: WheelEvent) => {
      if (!sectionRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      // реагируем только если секция на экране
      if (rect.top > 0 || rect.bottom < window.innerHeight) return;
      if (scrolling.current) return;

      if (e.deltaY > 0 && index < cards.length - 1) {
        scrolling.current = true;
        setIndex((i) => Math.min(cards.length - 1, i + 1));
        window.scrollTo({
          top: sectionRef.current.offsetTop + (index + 1) * window.innerHeight,
          behavior: "smooth",
        });
        setTimeout(() => (scrolling.current = false), 800);
      }
      if (e.deltaY < 0 && index > 0) {
        scrolling.current = true;
        setIndex((i) => Math.max(0, i - 1));
        window.scrollTo({
          top: sectionRef.current.offsetTop + (index - 1) * window.innerHeight,
          behavior: "smooth",
        });
        setTimeout(() => (scrolling.current = false), 800);
      }
    };
    window.addEventListener("wheel", onWheel, { passive: false });
    return () => window.removeEventListener("wheel", onWheel);
  }, [index]);

  return (
    <div
      ref={sectionRef}
      style={{
        height: `${cards.length * 100}vh`,
        position: "relative",
      }}
    >
      <div
        style={{
          position: "sticky",
          top: 0,
          height: "100vh",
          display: "flex",
          flexDirection: "column",
        }}
        className="w-full bg-white"
      >
        <div className="text-center pt-10 mb-8">
          <h2 className="text-[44px] md:text-[56px] leading-tight font-semibold text-gray-400">
            Получайте стабильный доход от вложений
            <br />
            <span className="text-gray-300 font-medium">
              в перспективные проекты
            </span>
          </h2>
        </div>

        <div style={{ flexGrow: 1, display: "flex", alignItems: "center" }}>
          <AnimatePresence mode="wait">
            <motion.div
              key={cards[index].id}
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -50 }}
              transition={{ duration: 0.4 }}
              className="w-full"
            >
              <CardContent card={cards[index]} />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

function CardContent({ card }: any) {
  return (
    <div className="con-container py-8">
      <div className="grid grid-cols-1 md:grid-cols-10 gap-10 items-center ">
        <div className="relative md:col-span-3 flex items-end justify-end">
          <div className="rounded-2xl bg-gray-100 h-[440px] flex items-end justify-end shadow-sm relative overflow-hidden">
            <div className="absolute top-6 left-6 text-muted-300 text-sm">
              /{String(card.id).padStart(2, "0")}
            </div>
            <div className="relative max-w-[460px] ">
              <img
                src={card.image}
                alt={card.title}
                className="w-full h-auto rounded-xl"
              />
            </div>
          </div>
        </div>

        <div className="relative w-full md:col-span-7">
          <p className="text-green-500 uppercase tracking-wide text-[18px] md:text-[20px]">
            {card.tag}
          </p>
          <h3 className="text-gray-400 text-[40px] md:text-[56px] leading-tight mb-3">
            {card.title}
          </h3>

          {card.percent && (
            <div className="flex items-baseline gap-2 mb-6">
              {card.prefix && (
                <span className="text-gray-400 font-medium text-[20px]">
                  {card.prefix}
                </span>
              )}
              <span className="text-gray-400 font-[400] text-[108px] leading-none font-medium">
                {card.percent}
              </span>
              {card.suffix && (
                <span className="text-gray-400 font-medium text-[20px]">
                  {card.suffix}
                </span>
              )}
            </div>
          )}

          <div className="flex flex-col md:flex-row gap-6 mb-8">
            <p className="text-black text-2xl max-w-[80%] font-light text-[24px]">
              {card.description}
            </p>
            <div className="flex md:justify-end items-start md:ml-auto">
              <Button variant="gray" withArrow={false} className="px-6 py-3">
                Подробнее
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
