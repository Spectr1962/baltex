"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { SERVICE_TASK_CATEGORIES } from "../(marketing)/services/_data/service-tasks";

const AUTO_INTERVAL_MS = 4500;

const TASK_BULLETS: Record<string, string[]> = {
    taxes: [
        "Подбор выгодного режима",
        "Расчёт УСН, НДС и льгот",
        "Законное снижение нагрузки",
    ],
    accounting: [
        "Ежедневный учёт в 1С",
        "Контроль первичных документов",
        "Сверка контрагентов",
    ],
    reporting: [
        "Декларации УСН, НДС и ОСНО",
        "Нулевая отчётность без штрафов",
        "Сдача точно в срок по ЭДО",
    ],
    recovery: [
        "Аудит и реанимация базы 1С",
        "Сверка расчётов по ЕНС",
        "Исправление ошибок прошлых лет",
    ],
    payroll: [
        "Расчёт зарплаты и отпускных",
        "Льготные взносы 15%",
        "Договоры с самозанятыми",
    ],
    compliance: [
        "Защита от блокировок 115-ФЗ",
        "Проверка договоров и платежей",
        "Ответы на требования ФНС",
    ],
};

export function TaskCardsSlider() {
    const [activeIndex, setActiveIndex] = useState(0);
    const [progress, setProgress] = useState(0);
    const [isPaused, setIsPaused] = useState(false);
    const [cardsPerView, setCardsPerView] = useState(1);
    const [dragOffset, setDragOffset] = useState(0);
    const [isDragging, setIsDragging] = useState(false);

    const startXRef = useRef<number | null>(null);
    const wasDraggedRef = useRef(false);
    const wheelCooldownRef = useRef(false);

    const total = SERVICE_TASK_CATEGORIES.length;
    const maxStartIndex = Math.max(0, total - cardsPerView);

    useEffect(() => {
        const updatePerView = () => {
            if (window.innerWidth >= 1024) setCardsPerView(3);
            else if (window.innerWidth >= 640) setCardsPerView(2);
            else setCardsPerView(1);
        };
        updatePerView();
        window.addEventListener("resize", updatePerView);
        return () => window.removeEventListener("resize", updatePerView);
    }, []);

    useEffect(() => {
        setActiveIndex((prev) => Math.min(prev, maxStartIndex));
    }, [maxStartIndex]);

    useEffect(() => {
        if (isPaused || isDragging) return;

        const stepMs = 50;
        const timer = setInterval(() => {
            setProgress((prev) => {
                const next = prev + (stepMs / AUTO_INTERVAL_MS) * 100;
                if (next >= 100) {
                    setActiveIndex((idx) => (idx >= maxStartIndex ? 0 : idx + 1));
                    return 0;
                }
                return next;
            });
        }, stepMs);

        return () => clearInterval(timer);
    }, [isPaused, isDragging, maxStartIndex]);

    const goToSlide = (index: number) => {
        const clamped = Math.min(Math.max(index, 0), maxStartIndex);
        setActiveIndex(clamped);
        setProgress(0);
    };

    const finishSwipe = (offset: number) => {
        if (Math.abs(offset) > 45) {
            if (offset < 0) {
                goToSlide(activeIndex >= maxStartIndex ? 0 : activeIndex + 1);
            } else {
                goToSlide(activeIndex <= 0 ? maxStartIndex : activeIndex - 1);
            }
        }
        setDragOffset(0);
        setIsDragging(false);
        startXRef.current = null;
    };

    // Сенсорный свайп (телефон / планшет)
    const handleTouchStart = (e: React.TouchEvent) => {
        setIsPaused(true);
        wasDraggedRef.current = false;
        startXRef.current = e.touches[0]?.clientX ?? null;
    };

    const handleTouchMove = (e: React.TouchEvent) => {
        if (startXRef.current === null) return;
        const currentX = e.touches[0]?.clientX ?? startXRef.current;
        const diff = currentX - startXRef.current;
        if (Math.abs(diff) > 8) wasDraggedRef.current = true;
        setDragOffset(diff);
    };

    const handleTouchEnd = () => {
        finishSwipe(dragOffset);
        setIsPaused(false);
    };

    // Перетаскивание мышью на десктопе
    const handleMouseDown = (e: React.MouseEvent) => {
        if (e.button !== 0) return;
        setIsDragging(true);
        wasDraggedRef.current = false;
        startXRef.current = e.clientX;
    };

    const handleMouseMove = (e: React.MouseEvent) => {
        if (!isDragging || startXRef.current === null) return;
        const diff = e.clientX - startXRef.current;
        if (Math.abs(diff) > 8) wasDraggedRef.current = true;
        setDragOffset(diff);
    };

    const handleMouseUpOrLeave = () => {
        if (!isDragging) return;
        finishSwipe(dragOffset);
    };

    // Горизонтальный свайп двумя пальцами по трекпаду MacBook
    const handleWheel = (e: React.WheelEvent) => {
        if (Math.abs(e.deltaX) <= Math.abs(e.deltaY) || Math.abs(e.deltaX) < 18) {
            return;
        }
        e.preventDefault();
        if (wheelCooldownRef.current) return;

        wheelCooldownRef.current = true;
        if (e.deltaX > 0) {
            goToSlide(activeIndex >= maxStartIndex ? 0 : activeIndex + 1);
        } else {
            goToSlide(activeIndex <= 0 ? maxStartIndex : activeIndex - 1);
        }
        setTimeout(() => {
            wheelCooldownRef.current = false;
        }, 450);
    };

    const stepPercent = 100 / cardsPerView;
    const totalPositions = maxStartIndex + 1;
    return (
        <section className="mb-16 w-full overflow-hidden sm:mb-20">
            <div className="mb-3.5 flex flex-col justify-between gap-2 sm:mb-6 sm:flex-row sm:items-end">
                <div>
                    <span className="mb-1 block text-[11px] font-bold uppercase tracking-wider text-[#0070f3] sm:text-xs">
                        Понятные решения для собственника
                    </span>
                    <h2 className="text-[22px] font-black leading-[1.15] tracking-tight text-[#1e3a8a] sm:text-4xl">
                        Какую задачу нужно решить прямо сейчас?
                    </h2>
                </div>

                <Link
                    href="/services"
                    className="text-xs font-bold text-[#0070f3] hover:text-[#1e3a8a] sm:text-sm"
                >
                    Все услуги ➔
                </Link>
            </div>

            <div
                onMouseEnter={() => setIsPaused(true)}
                onMouseLeave={() => {
                    setIsPaused(false);
                    handleMouseUpOrLeave();
                }}
                onMouseDown={handleMouseDown}
                onMouseMove={handleMouseMove}
                onMouseUp={handleMouseUpOrLeave}
                onTouchStart={handleTouchStart}
                onTouchMove={handleTouchMove}
                onTouchEnd={handleTouchEnd}
                onWheel={handleWheel}
                className={`relative select-none ${isDragging ? "cursor-grabbing" : "cursor-grab"
                    }`}
            >
                <div className="overflow-hidden rounded-[32px] py-1">
                    <div
                        className="flex will-change-transform sm:-mx-2"
                        style={{
                            transform: `translate3d(calc(-${activeIndex * stepPercent}% + ${dragOffset}px), 0, 0)`,
                            transition:
                                dragOffset === 0
                                    ? "transform 650ms cubic-bezier(0.22, 1, 0.36, 1)"
                                    : "none",
                        }}
                    >
                        {SERVICE_TASK_CATEGORIES.map((task) => {
                            const bullets = TASK_BULLETS[task.slug] ?? [];

                            return (
                                <div
                                    key={task.slug}
                                    style={{ width: `${stepPercent}%` }}
                                    className="shrink-0 sm:px-2"
                                >
                                    <Link
                                        href={`/services/${task.slug}`}
                                        draggable={false}
                                        onClick={(e) => {
                                            if (wasDraggedRef.current) {
                                                e.preventDefault();
                                            }
                                        }}
                                        className="group relative flex h-[235px] w-full flex-col justify-between overflow-hidden rounded-[32px] border border-slate-200/80 bg-white p-6 shadow-xs transition-all duration-300 hover:-translate-y-0.5 hover:border-[#0070f3]/40 hover:shadow-md sm:h-[265px] sm:p-7"
                                    >
                                        <div className="relative z-10 max-w-[68%]">
                                            <h3 className="mb-3 text-[20px] font-black leading-[1.16] tracking-tight text-[#1e3a8a] transition-colors group-hover:text-[#0070f3] sm:text-[22px]">
                                                {task.title}
                                            </h3>

                                            <ul className="space-y-1.5 text-xs font-medium leading-snug text-slate-600">
                                                {bullets.map((line) => (
                                                    <li
                                                        key={line}
                                                        className="flex items-start gap-1.5"
                                                    >
                                                        <svg
                                                            className="mt-[2px] h-3.5 w-3.5 shrink-0 text-[#0070f3]"
                                                            viewBox="0 0 24 24"
                                                            fill="none"
                                                            stroke="currentColor"
                                                            strokeWidth={2.4}
                                                            strokeLinecap="round"
                                                            strokeLinejoin="round"
                                                            aria-hidden="true"
                                                        >
                                                            <path d="M5 12h14" />
                                                            <path d="m13 6 6 6-6 6" />
                                                        </svg>
                                                        <span>{line}</span>
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>

                                        <span className="relative z-10 hidden items-center gap-1 text-xs font-bold text-[#0070f3] sm:inline-flex">
                                            Подробнее ➔
                                        </span>

                                        {/* eslint-disable-next-line @next/next/no-img-element */}
                                        <img
                                            src={`/icons-3d/${task.slug}.png`}
                                            alt={task.title}
                                            loading="lazy"
                                            draggable={false}
                                            className="pointer-events-none absolute -bottom-3 -right-3 h-36 w-36 object-contain transition-transform duration-300 group-hover:scale-105 sm:-bottom-2 sm:-right-2 sm:h-36 sm:w-36"
                                        />
                                    </Link>
                                </div>
                            );
                        })}
                    </div>
                </div>

                {/* Индикаторы с прогресс-пилюлей */}
                <div className="absolute bottom-6 left-6 z-20 flex items-center gap-1.5 sm:static sm:mt-6 sm:justify-center">
                    {Array.from({ length: totalPositions }).map((_, idx) => {
                        const isSelected = idx === activeIndex;
                        return (
                            <button
                                key={idx}
                                type="button"
                                aria-label={`Перейти к позиции ${idx + 1}`}
                                onClick={() => goToSlide(idx)}
                                className={`relative h-2 overflow-hidden rounded-full transition-all duration-300 ${isSelected
                                    ? "w-7 bg-slate-200/90"
                                    : "w-2 bg-slate-200/90 hover:bg-slate-300"
                                    }`}
                            >
                                {isSelected && (
                                    <span
                                        className="absolute inset-y-0 left-0 rounded-full bg-slate-500 transition-[width] duration-75 ease-linear"
                                        style={{ width: `${progress}%` }}
                                    />
                                )}
                            </button>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
