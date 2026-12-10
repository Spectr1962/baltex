"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { SERVICE_TASK_CATEGORIES } from "../(marketing)/services/_data/service-tasks";

const AUTO_INTERVAL_MS = 4500;

export function TaskCardsSlider() {
    const [activeIndex, setActiveIndex] = useState(0);
    const [progress, setProgress] = useState(0);
    const [isPaused, setIsPaused] = useState(false);
    const [cardsPerView, setCardsPerView] = useState(1);
    const touchStartX = useRef<number | null>(null);

    const total = SERVICE_TASK_CATEGORIES.length;

    // Определяем число карточек на экране (1 на телефоне, 2 на планшете, 3 на десктопе)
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

    // Зацикленная автопрокрутка с плавным заполнением пилюли
    useEffect(() => {
        if (isPaused) return;

        const stepMs = 50;
        const timer = setInterval(() => {
            setProgress((prev) => {
                const next = prev + (stepMs / AUTO_INTERVAL_MS) * 100;
                if (next >= 100) {
                    setActiveIndex((idx) => (idx + 1) % total);
                    return 0;
                }
                return next;
            });
        }, stepMs);

        return () => clearInterval(timer);
    }, [isPaused, total]);

    const goToSlide = (index: number) => {
        setActiveIndex((index + total) % total);
        setProgress(0);
    };

    const handleTouchStart = (e: React.TouchEvent) => {
        setIsPaused(true);
        touchStartX.current = e.touches[0]?.clientX ?? null;
    };

    const handleTouchEnd = (e: React.TouchEvent) => {
        const startX = touchStartX.current;
        const endX = e.changedTouches[0]?.clientX ?? null;
        if (startX !== null && endX !== null) {
            const diff = startX - endX;
            if (Math.abs(diff) > 36) {
                if (diff > 0) goToSlide(activeIndex + 1);
                else goToSlide(activeIndex - 1);
            }
        }
        touchStartX.current = null;
        setIsPaused(false);
    };

    // Формируем видимые карточки с учётом зацикливания
    const visibleTasks = Array.from({ length: cardsPerView }, (_, offset) => {
        const idx = (activeIndex + offset) % total;
        return SERVICE_TASK_CATEGORIES[idx]!;
    });
    return (
        <section className="mb-20">
            <div className="mb-6 flex flex-col justify-between gap-4 sm:mb-8 sm:flex-row sm:items-end">
                <div>
                    <span className="mb-2 block text-xs font-bold uppercase tracking-wider text-[#0070f3]">
                        Понятные решения для собственника
                    </span>
                    <h2 className="text-2xl font-black tracking-tight text-[#1e3a8a] sm:text-4xl">
                        Какую задачу нужно решить прямо сейчас?
                    </h2>
                </div>

                <Link
                    href="/services"
                    className="text-sm font-bold text-[#0070f3] hover:text-[#1e3a8a]"
                >
                    Все услуги ➔
                </Link>
            </div>

            {/* Зацикленный контейнер карточек */}
            <div
                onMouseEnter={() => setIsPaused(true)}
                onMouseLeave={() => setIsPaused(false)}
                onTouchStart={handleTouchStart}
                onTouchEnd={handleTouchEnd}
                className="relative"
            >
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {visibleTasks.map((task) => (
                        <Link
                            key={`${task.slug}-${activeIndex}`}
                            href={`/services/${task.slug}`}
                            className="group relative flex h-[270px] w-full flex-col justify-between overflow-hidden rounded-[32px] border border-slate-200/80 bg-white p-7 shadow-xs transition-all duration-300 hover:-translate-y-0.5 hover:border-[#0070f3]/40 hover:shadow-md sm:h-[260px] sm:p-8"
                        >
                            <div className="relative z-10 max-w-[78%]">
                                <h3 className="text-[22px] font-black leading-[1.18] tracking-tight text-[#1e3a8a] transition-colors group-hover:text-[#0070f3] sm:text-2xl">
                                    {task.title}
                                </h3>
                            </div>

                            <span className="relative z-10 hidden items-center gap-1 text-xs font-bold text-[#0070f3] sm:inline-flex">
                                Перейти ➔
                            </span>

                            {/* Крупная 3D-иконка в правом нижнем углу */}
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                                src={`/icons-3d/${task.slug}.png`}
                                alt={task.title}
                                loading="lazy"
                                className="pointer-events-none absolute -bottom-3 -right-3 h-44 w-44 object-contain transition-transform duration-300 group-hover:scale-105 sm:-bottom-2 sm:-right-2 sm:h-44 sm:w-44"
                            />
                        </Link>
                    ))}
                </div>

                {/* Индикаторы с прогресс-пилюлей (внутри слева внизу на мобильном, по центру внизу на десктопе) */}
                <div className="absolute bottom-7 left-7 z-20 flex items-center gap-1.5 sm:static sm:mt-6 sm:justify-center">
                    {SERVICE_TASK_CATEGORIES.map((task, idx) => {
                        const isSelected = idx === activeIndex;
                        return (
                            <button
                                key={task.slug}
                                type="button"
                                aria-label={`Перейти к слайду: ${task.title}`}
                                onClick={() => goToSlide(idx)}
                                className={`relative h-2 overflow-hidden rounded-full transition-all duration-300 ${
                                    isSelected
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
