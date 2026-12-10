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

                    {/* Стрелки прокрутки слайдера для десктопа */}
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
            {/* Горизонтальный свайп-слайдер карточек */}
            <div
                ref={trackRef}
                onScroll={updateScrollState}
                className="-mx-6 flex snap-x snap-mandatory gap-4 overflow-x-auto px-6 pb-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:mx-0 sm:px-0"
            >
                {SERVICE_TASK_CATEGORIES.map((task) => (
                    <Link
                        key={task.slug}
                        href={`/services/${task.slug}`}
                        className="group relative flex min-h-[205px] w-[82vw] max-w-[340px] shrink-0 snap-start flex-col justify-between overflow-hidden rounded-[28px] border border-slate-200/80 bg-white p-6 shadow-xs transition-all duration-300 hover:-translate-y-0.5 hover:border-[#0070f3]/40 hover:shadow-md sm:min-h-[225px] sm:w-[360px] sm:max-w-none sm:p-7"
                    >
                        <div className="relative z-10 max-w-[66%]">
                            <span className="mb-2.5 inline-block rounded-full bg-[#1e3a8a]/8 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#1e3a8a]">
                                {task.badge}
                            </span>
                            <h3 className="mb-2 text-lg font-black leading-tight text-[#1e3a8a] transition-colors group-hover:text-[#0070f3] sm:text-xl">
                                {task.title}
                            </h3>
                            <p className="line-clamp-3 text-xs leading-snug text-slate-600">
                                {task.description}
                            </p>
                        </div>

                        <span className="relative z-10 mt-4 inline-flex items-center gap-1 text-xs font-bold text-[#0070f3]">
                            Перейти ➔
                        </span>

                        {/* 3D-иконка в правом нижнем углу */}
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                            src={`/icons-3d/${task.slug}.png`}
                            alt={task.title}
                            loading="lazy"
                            className="pointer-events-none absolute -bottom-2 -right-2 h-28 w-28 object-contain transition-transform duration-300 group-hover:scale-105 sm:h-32 sm:w-32"
                        />
                    </Link>
                ))}
            </div>

            {/* Точки-индикаторы для мобильных устройств */}
            <div className="mt-2 flex items-center justify-center gap-1.5 sm:hidden">
                {SERVICE_TASK_CATEGORIES.map((task, idx) => {
                    const isSelected = idx === activeSlide;
                    return (
                        <button
                            key={task.slug}
                            type="button"
                            aria-label={`Перейти к карточке: ${task.title}`}
                            onClick={() => scrollToIndex(idx)}
                            className={`h-1.5 rounded-full transition-all duration-300 ${
                                isSelected
                                    ? "w-5 bg-[#0070f3]"
                                    : "w-1.5 bg-slate-300"
                            }`}
                        />
                    );
                })}
            </div>
        </section>
    );
}
