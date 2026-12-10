"use client";

import { useRef, useState, useEffect } from "react";
import Link from "next/link";
import { SERVICE_TASK_CATEGORIES } from "../(marketing)/services/_data/service-tasks";

export function TaskCardsSlider() {
    const trackRef = useRef<HTMLDivElement>(null);
    const [canScrollLeft, setCanScrollLeft] = useState(false);
    const [canScrollRight, setCanScrollRight] = useState(true);
    const [activeSlide, setActiveSlide] = useState(0);

    const updateScrollState = () => {
        const el = trackRef.current;
        if (!el) return;
        setCanScrollLeft(el.scrollLeft > 12);
        setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 12);

        const cardWidth = el.firstElementChild?.clientWidth ?? 300;
        const currentIndex = Math.round(el.scrollLeft / (cardWidth + 16));
        setActiveSlide(
            Math.min(Math.max(currentIndex, 0), SERVICE_TASK_CATEGORIES.length - 1)
        );
    };

    useEffect(() => {
        updateScrollState();
        window.addEventListener("resize", updateScrollState);
        return () => window.removeEventListener("resize", updateScrollState);
    }, []);

    const scrollByStep = (direction: -1 | 1) => {
        const el = trackRef.current;
        if (!el) return;
        const step = Math.max(el.clientWidth * 0.75, 300);
        el.scrollBy({ left: direction * step, behavior: "smooth" });
    };

    const scrollToIndex = (index: number) => {
        const el = trackRef.current;
        if (!el) return;
        const card = el.children[index] as HTMLElement | undefined;
        if (card) {
            el.scrollTo({ left: card.offsetLeft - 24, behavior: "smooth" });
        }
    };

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

                <div className="flex items-center justify-between gap-4 sm:justify-end">
                    <Link
                        href="/services"
                        className="text-sm font-bold text-[#0070f3] hover:text-[#1e3a8a]"
                    >
                        Все услуги ➔
                    </Link>

                    <div className="hidden items-center gap-2 sm:flex">
                        <button
                            type="button"
                            onClick={() => scrollByStep(-1)}
                            disabled={!canScrollLeft}
                            aria-label="Предыдущие услуги"
                            className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-[#1e3a8a] shadow-2xs transition-all hover:border-[#0070f3]/40 hover:text-[#0070f3] disabled:cursor-not-allowed disabled:opacity-35"
                        >
                            ←
                        </button>
                        <button
                            type="button"
                            onClick={() => scrollByStep(1)}
                            disabled={!canScrollRight}
                            aria-label="Следующие услуги"
                            className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-[#1e3a8a] shadow-2xs transition-all hover:border-[#0070f3]/40 hover:text-[#0070f3] disabled:cursor-not-allowed disabled:opacity-35"
                        >
                            →
                        </button>
                    </div>
                </div>
            </div>

            {/* Контейнер слайдера со встроенными точками в левом нижнем углу */}
            <div className="relative">
                <div
                    ref={trackRef}
                    onScroll={updateScrollState}
                    className="-mx-6 flex snap-x snap-mandatory scroll-px-6 gap-4 overflow-x-auto px-6 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:mx-0 sm:scroll-px-0 sm:px-0"
                >
                    {SERVICE_TASK_CATEGORIES.map((task) => (
                        <Link
                            key={task.slug}
                            href={`/services/${task.slug}`}
                            className="group relative flex h-[270px] w-[calc(100vw-48px)] shrink-0 snap-start flex-col justify-between overflow-hidden rounded-[32px] border border-slate-200/80 bg-white p-7 shadow-xs transition-all duration-300 hover:-translate-y-0.5 hover:border-[#0070f3]/40 hover:shadow-md sm:h-[260px] sm:w-[360px] sm:p-8"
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

                {/* Точки-индикаторы в левом нижнем углу карточки на мобильных */}
                <div className="pointer-events-auto absolute bottom-8 left-7 z-20 flex items-center gap-1.5 sm:hidden">
                    {SERVICE_TASK_CATEGORIES.map((task, idx) => {
                        const isSelected = idx === activeSlide;
                        return (
                            <button
                                key={task.slug}
                                type="button"
                                aria-label={`Перейти к карточке: ${task.title}`}
                                onClick={() => scrollToIndex(idx)}
                                className={`h-2 rounded-full transition-all duration-300 ${isSelected
                                        ? "w-6 bg-[#1e3a8a]"
                                        : "w-2 bg-slate-300/90"
                                    }`}
                            />
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
