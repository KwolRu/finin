"use client";

import React, { useEffect, useRef, useState } from "react";
import ReactDOM from "react-dom";

type Item = { title: string; text: string };

const ITEMS: Item[] = [
    {
        title: "Многоуровневая проверка",
        text: "Мы проводим комплексный, глубокий и поэтапный процесс исследования и анализа потенциального инвестиционного объекта перед принятием решения о вложении средств. Цель — максимально точно оценить реальные риски, перспективы, стоимость и соответствие инвестиции целям инвестора."
    },
    {
        title: "Диверсификация рисков",
        text: "Мы рекомендуем инвесторам распределять свои средства между разными проектами, отраслями и заёмщиками. Такой подход снижает зависимость доходности от одного конкретного заёмщика или сектора экономики. Наша платформа позволяет легко управлять портфелем инвестиций, обеспечивая широкие возможности для диверсификации и минимизации возможных потерь."
    },
    {
        title: "Номинальный счет",
        text: "Для обеспечения безопасности и прозрачности все операции проходят через номинальный счёт, открытый в надёжном банке. Это позволяет исключить несанкционированное использование средств и гарантирует их целевое назначение. Инвесторы могут быть уверены, что их деньги находятся под защитой и распределяются строго в рамках установленных условий."
    },
    {
        title: "Юридическая помощь",
        text: "В случае возникновения просрочек наша команда опытных юристов берет на себя весь процесс взыскания задолженности. Мы осуществляем досудебную работу, инициируем судебные разбирательства и сопровождаем исполнительное производство. Это позволяет инвесторам минимизировать риски и сохранить свои инвестиции под надёжной защитой профессионалов. Важно отметить, что эта услуга для инвестора предоставляется абсолютно бесплатно."
    },
    {
        title: "Поручительство",
        text: "Все займы на нашей платформе обеспечиваются поручителем, который проходит тщательную проверку. Поручительство играет ключевую роль в снижении рисков для кредитора, предоставляя дополнительную гарантию возврата долга. Поручитель также усиливает ответственность заёмщика, мотивируя его соблюдать обязательства. В случае проблем с возвратом долга кредитор может обратиться к поручителю, что повышает вероятность возврата средств."
    },
];

// Тестовые флаги для управления автоскроллом и открытием блоков по ховеру
export let TEST_PAUSE = true; // true — автоскролл остановлен
export let TEST_HOVER_OPEN = false; // true — открытие блоков по ховеру разрешено
export let TEST_OPEN_ALL = true; // true — показать все блоки как при ховере

// Для тестов: функции для изменения флагов
export function setTestPause(val: boolean) {
    TEST_PAUSE = false;
}
export function setTestHoverOpen(val: boolean) {
    TEST_HOVER_OPEN = false;
}
export function setTestOpenAll(val: boolean) {
    TEST_OPEN_ALL = false;
}

export default function MarqueeBlocks() {
    const containerRef = useRef<HTMLDivElement | null>(null);
    const trackRef = useRef<HTMLDivElement | null>(null);
    const itemRefs = useRef<Array<HTMLDivElement | null>>([]);
    const rafRef = useRef<number | null>(null);
    const prevTimeRef = useRef<number | null>(null);

    // offset управляем в рефе и напрямую пишем в DOM (без setState в RAF)
    const offsetRef = useRef(0);

    // Drag state with delayed start
    const isPointerDownRef = useRef(false);
    const pointerIdRef = useRef<number | null>(null);
    const startXRef = useRef(0);
    const startOffsetRef = useRef(0);
    const draggingRef = useRef(false);
    const [isDraggingState, setIsDraggingState] = useState(false);
    const movedRef = useRef(0);

    const [isPaused, setIsPaused] = useState(false);

    // overlay
    const [openIndex, setOpenIndex] = useState<number | null>(null); // index in ITEMS
    const [overlayBox, setOverlayBox] = useState<{ left: number; top: number } | null>(null);
    const [allOverlayBoxes, setAllOverlayBoxes] = useState<Array<{ left: number; top: number; index: number }>>([]);

    const doubled = [...ITEMS, ...ITEMS];
    const singleWidthRef = useRef(1);
    const SPEED = 70; // px/sec
    const DRAG_THRESHOLD = 6; // px

    // measure width
    useEffect(() => {
        const measure = () => {
            const track = trackRef.current;
            if (!track) return;
            const full = track.scrollWidth;
            singleWidthRef.current = Math.max(1, full / 2);
            offsetRef.current = ((offsetRef.current % singleWidthRef.current) + singleWidthRef.current) % singleWidthRef.current;
            track.style.transform = `translate3d(${-offsetRef.current}px,0,0)`;
        };
        measure();
        window.addEventListener("resize", measure);
        return () => window.removeEventListener("resize", measure);
    }, []);

    // RAF autoscroll (direct DOM transform)
    useEffect(() => {
        function step(t: number) {
            if (prevTimeRef.current == null) prevTimeRef.current = t;
            const dt = (t - prevTimeRef.current) / 1000;
            prevTimeRef.current = t;

            // Добавляем тестовый флаг TEST_PAUSE
            if ((!isPaused && !TEST_PAUSE) && !draggingRef.current && singleWidthRef.current > 0) {
                offsetRef.current += SPEED * dt;
                if (offsetRef.current >= singleWidthRef.current) offsetRef.current -= singleWidthRef.current;
                if (trackRef.current) trackRef.current.style.transform = `translate3d(${-offsetRef.current}px,0,0)`;
            }
            rafRef.current = requestAnimationFrame(step);
        }
        rafRef.current = requestAnimationFrame(step);
        return () => {
            if (rafRef.current) cancelAnimationFrame(rafRef.current);
            rafRef.current = null;
            prevTimeRef.current = null;
        };
    }, [isPaused]);

    // pointer logic: start only after move > threshold
    useEffect(() => {
        const container = containerRef.current;
        if (!container) return;

        const onPointerDown = (ev: PointerEvent) => {
            if ((ev as PointerEvent).button && (ev as PointerEvent).button !== 0) return;
            container.setPointerCapture(ev.pointerId);
            isPointerDownRef.current = true;
            pointerIdRef.current = ev.pointerId;
            startXRef.current = ev.clientX;
            startOffsetRef.current = offsetRef.current;
            movedRef.current = 0;
            // don't set dragging immediately
        };

        const onPointerMove = (ev: PointerEvent) => {
            if (!isPointerDownRef.current) return;
            const dx = ev.clientX - startXRef.current;
            movedRef.current = dx;
            if (!draggingRef.current && Math.abs(dx) > DRAG_THRESHOLD) {
                // start actual dragging
                draggingRef.current = true;
                setIsDraggingState(true);
                setIsPaused(true);
            }
            if (draggingRef.current) {
                let newOffset = startOffsetRef.current - dx;
                const w = singleWidthRef.current || 1;
                newOffset = ((newOffset % w) + w) % w;
                offsetRef.current = newOffset;
                if (trackRef.current) trackRef.current.style.transform = `translate3d(${-newOffset}px,0,0)`;
            }
        };

        const onPointerUp = (ev: PointerEvent) => {
            if (!isPointerDownRef.current) return;
            isPointerDownRef.current = false;
            pointerIdRef.current = null;
            if (draggingRef.current) {
                draggingRef.current = false;
                setIsDraggingState(false);
                setIsPaused(false);
            } else {
                // it was a click/tap without dragging — do nothing here, click handlers on cards handle opening
            }
            movedRef.current = 0;
        };

        container.addEventListener("pointerdown", onPointerDown);
        window.addEventListener("pointermove", onPointerMove);
        window.addEventListener("pointerup", onPointerUp);

        return () => {
            container.removeEventListener("pointerdown", onPointerDown);
            window.removeEventListener("pointermove", onPointerMove);
            window.removeEventListener("pointerup", onPointerUp);
        };
    }, []);

    // prevent wheel scroll inside container
    useEffect(() => {
        const c = containerRef.current;
        if (!c) return;
        const onWheel = (e: WheelEvent) => e.preventDefault();
        c.addEventListener("wheel", onWheel, { passive: false });
        return () => c.removeEventListener("wheel", onWheel);
    }, []);

    // open overlay using event.currentTarget rect (reliable)
    const openOverlayFor = (clientRect: DOMRect | null, realIndex: number) => {
        if (!clientRect) {
            setOpenIndex(realIndex);
            setOverlayBox(null);
            return;
        }
        const overlayW = 520;
        const overlayH = 230;
        const margin = 12;
        let left = clientRect.left + clientRect.width / 2 - overlayW / 2 + window.scrollX;
        left = Math.max(margin + window.scrollX, Math.min(left, window.scrollX + window.innerWidth - overlayW - margin));
        const spaceAbove = clientRect.top - 12;
        const top = spaceAbove > overlayH ? clientRect.top + window.scrollY - overlayH - 12 : clientRect.bottom + window.scrollY + 12;

        setOverlayBox({ left, top });
        setOpenIndex(realIndex);
    };

    // click on card — ignore if drag happened
    const onCardClick = (e: React.MouseEvent, realIndex: number) => {
        if (Math.abs(movedRef.current) > DRAG_THRESHOLD) {
            movedRef.current = 0;
            return;
        }
        const rect = (e.currentTarget as Element).getBoundingClientRect();
        openOverlayFor(rect, realIndex);
    };

    // hover handlers use event.currentTarget rect
    const hoverTimeoutRef = useRef<number | null>(null);
    const leaveTimeoutRef = useRef<number | null>(null);
    const HOVER_DELAY = 160;
    const LEAVE_DELAY = 120;

    const handleHoverEnter = (e: React.PointerEvent, realIndex: number) => {
        if (!TEST_HOVER_OPEN) return; // тестовый флаг: если false — не открываем по ховеру
        if (draggingRef.current) return;
        if (leaveTimeoutRef.current) { clearTimeout(leaveTimeoutRef.current); leaveTimeoutRef.current = null; }
        if (hoverTimeoutRef.current) { clearTimeout(hoverTimeoutRef.current); hoverTimeoutRef.current = null; }
        const targetRect = (e.currentTarget as Element).getBoundingClientRect();
        hoverTimeoutRef.current = window.setTimeout(() => {
            if (draggingRef.current) return;
            if (!TEST_HOVER_OPEN) return; // повторная проверка
            openOverlayFor(targetRect, realIndex);
        }, HOVER_DELAY);
    };

    const handleHoverLeave = () => {
        if (hoverTimeoutRef.current) { clearTimeout(hoverTimeoutRef.current); hoverTimeoutRef.current = null; }
        if (leaveTimeoutRef.current) { clearTimeout(leaveTimeoutRef.current); leaveTimeoutRef.current = null; }
        leaveTimeoutRef.current = window.setTimeout(() => setOpenIndex(null), LEAVE_DELAY);
    };

    // outside click close
    useEffect(() => {
        function docClick(e: MouseEvent) {
            const container = containerRef.current;
            if (!container) return;
            if (!container.contains(e.target as Node)) setOpenIndex(null);
        }
        document.addEventListener("click", docClick);
        return () => document.removeEventListener("click", docClick);
    }, []);

    const onOverlayPointerEnter = () => {
        if (leaveTimeoutRef.current) { clearTimeout(leaveTimeoutRef.current); leaveTimeoutRef.current = null; }
    };
    const onOverlayPointerLeave = () => {
        if (leaveTimeoutRef.current) clearTimeout(leaveTimeoutRef.current);
        leaveTimeoutRef.current = window.setTimeout(() => setOpenIndex(null), LEAVE_DELAY);
    };

    // Overlay via portal
    const overlayPortal = !TEST_OPEN_ALL && openIndex !== null && overlayBox
        ? ReactDOM.createPortal(
            <div style={{ position: "absolute", left: 0, bottom: 0, zIndex: 9999, pointerEvents: "none" }}>
                <div
                    style={{
                        position: "absolute",
                        left: overlayBox.left + "px",
                        top: overlayBox.top + "px",
                        pointerEvents: "auto",
                    }}
                    onPointerEnter={onOverlayPointerEnter}
                    onPointerLeave={onOverlayPointerLeave}
                    onClick={(e) => e.stopPropagation()}
                >
                    <div className="w-[520px] bg-white rounded-2xl shadow-lg p-5">
                        <h3 className="text-[2xl] font-regular mb-3">{ITEMS[openIndex].title}</h3>
                        <p className="text-sm text-gray-600 mb-4">{ITEMS[openIndex].text}</p>
                        <div className="flex justify-end">
                            <button className="bg-emerald-600 text-white px-4 py-2 rounded-md">зарегистрироваться</button>
                        </div>
                    </div>
                </div>
            </div>,
            document.body
        )
        : null;

    // Режим теста: открыть сразу все элементы как при ховере
    useEffect(() => {
        if (!TEST_OPEN_ALL) {
            setAllOverlayBoxes([]);
            return;
        }

        const computeAll = () => {
            const overlayW = 520;
            const overlayH = 230;
            const margin = 12;
            const boxes: Array<{ left: number; top: number; index: number }> = [];
            for (let i = 0; i < ITEMS.length; i++) {
                const el = itemRefs.current[i];
                if (!el) continue;
                const rect = el.getBoundingClientRect();
                let left = rect.left + rect.width / 2 - overlayW / 2 + window.scrollX;
                left = Math.max(margin + window.scrollX, Math.min(left, window.scrollX + window.innerWidth - overlayW - margin));
                const spaceAbove = rect.top - 12;
                const top = spaceAbove > overlayH
                    ? rect.top + window.scrollY - overlayH - 12
                    : rect.bottom + window.scrollY + 12;
                boxes.push({ left, top, index: i });
            }
            setAllOverlayBoxes(boxes);
        };

        computeAll();
        const onResize = () => computeAll();
        const onScroll = () => computeAll();
        window.addEventListener("resize", onResize);
        window.addEventListener("scroll", onScroll, true);
        const interval = window.setInterval(computeAll, 500);
        return () => {
            window.removeEventListener("resize", onResize);
            window.removeEventListener("scroll", onScroll, true);
            window.clearInterval(interval);
        };
    }, []);

    const allOverlaysPortal = TEST_OPEN_ALL && allOverlayBoxes.length
        ? ReactDOM.createPortal(
            <div style={{ position: "absolute", left: 0, top: 0, zIndex: 9998, pointerEvents: "none" }}>
                {allOverlayBoxes.map(({ left, top, index }) => (
                    <div
                        key={index}
                        style={{ position: "absolute", left: left + "px", top: top + "px", pointerEvents: "auto" }}
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="w-full bg-white rounded-2xl shadow-lg p-5">
                            <h3 className="text-[2xl] font-regular mb-3">{ITEMS[index % ITEMS.length].title}</h3>
                            <p className="text-sm text-gray-600 mb-4">{ITEMS[index % ITEMS.length].text}</p>
                            <div className="flex justify-end">
                                <button className="bg-emerald-600 text-white px-4 py-2 rounded-md">Подробнее</button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>,
            document.body
        )
        : null;

    return (
        <div className="w-full">
            <div
                ref={containerRef}
                className="relative w-full h-36 bg-transparent overflow-hidden select-none"
                style={{ touchAction: "none" }}
                onMouseEnter={() => setIsPaused(true)}
                onMouseLeave={() => { if (!isDraggingState) setIsPaused(false); }}
            >
                <div
                    ref={trackRef}
                    className="flex items-center gap-6    "
                    style={{ display: "flex", alignItems: "center", transform: `translate3d(${-offsetRef.current}px,0,0)` }}
                >
                    {doubled.map((it, idx) => {
                        const realIndex = idx % ITEMS.length;
                        const refIndex = idx;
                        return (
                            <div
                                key={idx}
                                ref={(el) => (itemRefs.current[refIndex] = el)}
                                className="min-w-[280px]  flex-shrink-0 cursor-pointer"
                                onClick={(e) => onCardClick(e as React.MouseEvent, realIndex)}
                                onPointerEnter={(e) => handleHoverEnter(e, realIndex)}
                                onPointerLeave={handleHoverLeave}
                                onDragStart={(e) => e.preventDefault()}
                            >
                                <div className=" px-5 py-4">
                                    <div className="flex items-center gap-[40px] text-[68px] text-gray-300 font-regular mb-3">{it.title}   <svg width="25" height="25" viewBox="0 0 25 25" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M24.2598 22.7998C24.2598 23.6282 23.5882 24.2998 22.7598 24.2998C21.9313 24.2998 21.2598 23.6282 21.2598 22.7998V5.9209L2.88086 24.2998C2.29514 24.8855 1.34549 24.8855 0.759766 24.2998C0.174042 23.7141 0.174042 22.7644 0.759766 22.1787L19.1387 3.7998H2.25977C1.43134 3.7998 0.759766 3.12823 0.759766 2.2998C0.759766 1.47138 1.43134 0.799805 2.25977 0.799805H22.7598L24.2598 2.2998V22.7998Z" fill="#A5ADBD" />
                                    </svg> /  </div>
                                </div>
                            </div>
                        );
                    })}
                </div>


            </div>

            {overlayPortal}
            {allOverlaysPortal}

            <style jsx>{`
        .will-change-transform {
          will-change: transform;
        }
      `}</style>
        </div>
    );
}
