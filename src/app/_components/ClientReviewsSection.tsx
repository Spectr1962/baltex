"use client";

import { useState, useRef } from "react";

interface ReviewItem {
    id: string;
    niche: string;
    tenure: string;
    headline: string;
    quote: string;
    author: string;
    role: string;
    initials: string;
    resultTag: string;
}

const REVIEWS: ReviewItem[] = [
    {
        id: "mp-smirnov",
        niche: "Маркетплейсы",
        tenure: "С нами 2 года",
        headline: "«Убрали переплату налога с комиссий Wildberries»",
        quote: "Перешли в БАЛТЭКС после того, как прошлый бухгалтер считал налог с выплат на расчётный счёт, а не с цены реализации. Ребята за два дня сверили два квартала, подали уточнёнку без штрафов и настроили автозагрузку отчётов по API в 1С.",
        author: "Алексей Смирнов",
        role: "Основатель бренда одежды на WB и Ozon",
        initials: "АС",
        resultTag: "Сверка + API 1С",
    },
    {
        id: "prod-sokolova",
        niche: "Производство",
        tenure: "С нами 4 года",
        headline: "«Навели порядок в сырье и снизили взносы до 15%»",
        quote: "Навели идеальный порядок в складском учёте сырья и незавершённом производстве. Отдельно благодарны налоговым юристам за помощь в применении льготного тарифа страховых взносов 15% и проверку поставщиков по НДС.",
        author: "Елена Соколова",
        role: "Гендиректор ООО «Вектор-Пром»",
        initials: "ЕС",
        resultTag: "Льгота МСП 15%",
    },
    {
        id: "edu-kovalev",
        niche: "Онлайн-школа",
        tenure: "С нами 1,5 года",
        headline: "«Сняли блок по 115-ФЗ за сутки во время запуска»",
        quote: "Когда банк запросил документы по 115-ФЗ во время запуска потока, команда БАЛТЭКС за сутки собрала полное экономическое обоснование и реестр договоров. Ограничения сняли без блокировки счёта, теперь работаем на постоянном сопровождении.",
        author: "Дмитрий Ковалёв",
        role: "Продюсер онлайн-школы (оборот 15+ млн ₽/мес)",
        initials: "ДК",
        resultTag: "Защита по 115-ФЗ",
    },
];

export function ClientReviewsSection() {
    const [activeSlide, setActiveSlide] = useState(0);
    const trackRef = useRef<HTMLDivElement>(null);

    const handleScroll = () => {
        const el = trackRef.current;
        if (!el) return;
        const cardWidth = el.firstElementChild?.clientWidth ?? 300;
        const idx = Math.round(el.scrollLeft / (cardWidth + 16));
        setActiveSlide(Math.min(Math.max(idx, 0), REVIEWS.length - 1));
    };

    const scrollToCard = (index: number) => {
        const el = trackRef.current;
        if (!el) return;
        const target = el.children[index] as HTMLElement | undefined;
        if (target) {
            el.scrollTo({ left: target.offsetLeft - 24, behavior: "smooth" });
        }
    };
    return (
        <section className="relative mb-14 sm:mb-20">
            {/* Мягкое фоновое свечение для глубины стекла */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute top-10 left-1/3 -z-10 h-72 w-72 rounded-full bg-[#0070f3]/10 blur-3xl"
            />

            <div className="mb-6 flex flex-col justify-between gap-3 sm:mb-8 lg:flex-row lg:items-end">
                <div>
                    <span className="mb-1 block text-xs font-bold uppercase tracking-wider text-[#0070f3]">
                        Репутация и доверие с 2010 года
                    </span>
                    <h2 className="text-2xl font-black tracking-tight text-[#1e3a8a] sm:text-4xl">
                        Отзывы собственников о работе с нами
                    </h2>
                </div>

                {/* Фирменная стеклянная капсула вместо жёлтых звёздочек */}
                <div className="inline-flex items-center gap-2.5 self-start rounded-full border border-white/90 bg-white/80 px-4 py-2 shadow-[0_8px_24px_rgba(30,58,138,0.06)] backdrop-blur-xl lg:self-auto">
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#0070f3]/12 text-xs font-black text-[#0070f3]">
                        ✓
                    </span>
                    <div className="text-xs leading-tight">
                        <span className="font-black text-[#1e3a8a]">
                            98% клиентов
                        </span>{" "}
                        <span className="text-slate-500">
                            остаются с нами более 3 лет · 480+ проверок
                        </span>
                    </div>
                </div>
            </div>

            {/* Свайп-лента на мобильных / 3 стеклянные колонки на десктопе */}
            <div
                ref={trackRef}
                onScroll={handleScroll}
                className="-mx-6 flex snap-x snap-mandatory scroll-px-6 gap-4 overflow-x-auto px-6 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden lg:mx-0 lg:grid lg:grid-cols-3 lg:gap-5 lg:overflow-visible lg:px-0 lg:pb-0"
            >
                {REVIEWS.map((review) => (
                    <article
                        key={review.id}
                        className="flex w-[calc(100vw-48px)] shrink-0 snap-start flex-col justify-between rounded-[28px] border border-white/90 bg-white/80 p-6 shadow-[0_12px_36px_rgba(30,58,138,0.06),inset_0_1px_0_rgba(255,255,255,1)] backdrop-blur-xl transition-all duration-300 hover:-translate-y-0.5 hover:border-[#0070f3]/35 sm:p-7 lg:w-auto"
                    >
                        <div>
                            {/* Верхняя строка: ниша и срок сотрудничества */}
                            <div className="mb-4 flex items-center justify-between gap-2">
                                <span className="rounded-full bg-[#1e3a8a]/8 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-[#1e3a8a]">
                                    {review.niche}
                                </span>
                                <span className="text-[11px] font-semibold text-slate-400">
                                    {review.tenure}
                                </span>
                            </div>

                            {/* Главный тезис отзыва */}
                            <h3 className="mb-3.5 text-base font-black leading-snug text-[#1e3a8a] sm:text-lg">
                                {review.headline}
                            </h3>

                            {/* Пузырь сообщения в стиле iMessage / Telegram */}
                            <div className="relative rounded-2xl rounded-bl-sm border border-slate-200/60 bg-slate-50/90 p-4 text-xs leading-relaxed text-slate-600">
                                <p>{review.quote}</p>
                                <div className="mt-2.5 flex items-center justify-between border-t border-slate-200/60 pt-2 text-[10px] font-bold text-[#0070f3]">
                                    <span>{review.resultTag}</span>
                                    <span className="text-slate-400">
                                        Договор подтверждён ✓✓
                                    </span>
                                </div>
                            </div>
                        </div>

                        {/* Автор отзыва с аватаром-инициалами */}
                        <div className="mt-5 flex items-center gap-3 pt-1">
                            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#1e3a8a] to-[#0070f3] text-xs font-black text-white shadow-xs">
                                {review.initials}
                            </div>
                            <div className="min-w-0">
                                <div className="truncate text-sm font-black text-[#1e3a8a]">
                                    {review.author}
                                </div>
                                <div className="truncate text-[11px] text-slate-500">
                                    {review.role}
                                </div>
                            </div>
                        </div>
                    </article>
                ))}
            </div>

            {/* Точки-индикаторы для мобильной версии */}
            <div className="mt-3 flex items-center justify-center gap-1.5 lg:hidden">
                {REVIEWS.map((review, idx) => {
                    const selected = idx === activeSlide;
                    return (
                        <button
                            key={review.id}
                            type="button"
                            aria-label={`Отзыв: ${review.author}`}
                            onClick={() => scrollToCard(idx)}
                            className={`h-1.5 rounded-full transition-all duration-300 ${selected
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
