"use client";

import { useRef, useState } from "react";

interface ClientReview {
    id: string;
    niche: string;
    tenure: string;
    headline: string;
    quote: string;
    resultTag: string;
    initials: string;
    authorName: string;
    authorRole: string;
}

const REVIEWS: ClientReview[] = [
    {
        id: "wb-ozon-brand",
        niche: "Маркетплейсы",
        tenure: "С нами 2 года",
        headline: "«Убрали переплату налога с комиссий Wildberries»",
        quote: "Перешли в БАЛТЭКС после того, как прошлый бухгалтер считал налог с выплат на расчётный счёт, а не с цены реализации. Ребята за два дня сверили два квартала, подали уточнёнку без штрафов и настроили автозагрузку отчётов по API в 1С.",
        resultTag: "Сверка + API 1С",
        initials: "АС",
        authorName: "Алексей Смирнов",
        authorRole: "Основатель бренда одежды на WB и Ozon",
    },
    {
        id: "online-school-115",
        niche: "Онлайн-школа",
        tenure: "С нами 1,5 года",
        headline: "«Сняли запрос банка по 115-ФЗ за один рабочий день»",
        quote: "Когда банк запросил пояснения по выплатам кураторам и самозанятым, налоговый юрист БАЛТЭКС за 4 часа собрал полный пакет договоров, чеков НПД и пояснительную записку. Счёт остался в зелёной зоне без ограничений.",
        resultTag: "Защита 115-ФЗ",
        initials: "ЕК",
        authorName: "Елена Ковалёва",
        authorRole: "Сооснователь образовательной платформы",
    },
    {
        id: "logistics-osno",
        niche: "Логистика и опт",
        tenure: "С нами 4 года",
        headline: "«Прошли камеральную проверку по НДС без доначислений»",
        quote: "Ведём в агентстве два юрлица на ОСНО и УСН. Всегда заранее предупреждают о разрывах по контрагентам в АСК НДС-2, следят за сальдо ЕНС и закрывают кварталы строго в срок. За 4 года ни одного штрафа от налоговой.",
        resultTag: "ОСНО + НДС под ключ",
        initials: "ДВ",
        authorName: "Дмитрий Волков",
        authorRole: "Генеральный директор ООО «ТрансЛайн»",
    },
];
export function ClientReviewsSection() {
    const trackRef = useRef<HTMLDivElement>(null);
    const [activeIndex, setActiveIndex] = useState(0);

    const handleScroll = () => {
        const el = trackRef.current;
        if (!el) return;
        const firstCard = el.firstElementChild as HTMLElement | null;
        if (!firstCard) return;
        const step = firstCard.offsetWidth + 16;
        if (step <= 0) return;
        const idx = Math.round(el.scrollLeft / step);
        setActiveIndex(Math.max(0, Math.min(REVIEWS.length - 1, idx)));
    };

    const scrollToCard = (idx: number) => {
        const el = trackRef.current;
        if (!el) return;
        const firstCard = el.firstElementChild as HTMLElement | null;
        if (!firstCard) return;
        const step = firstCard.offsetWidth + 16;
        el.scrollTo({ left: idx * step, behavior: "smooth" });
        setActiveIndex(idx);
    };

    return (
        <section className="relative mb-16 sm:mb-20">
            <div className="mb-6 flex flex-col justify-between gap-3 sm:mb-8 lg:flex-row lg:items-end">
                <div>
                    <span className="mb-1 block text-xs font-bold uppercase tracking-wider text-[#0070f3]">
                        Репутация и доверие с 2010 года
                    </span>
                    <h2 className="text-2xl font-black leading-[1.1] tracking-tight text-[#1e3a8a] sm:text-4xl">
                        Отзывы собственников о работе с нами
                    </h2>
                </div>

                {/* Фирменная стеклянная капсула вместо жёлтых звёздочек */}
                <div className="inline-flex items-center gap-2.5 self-start rounded-full border border-white/90 bg-white/80 px-3.5 py-2 shadow-[0_8px_24px_rgba(30,58,138,0.06)] backdrop-blur-xl lg:self-auto">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#0070f3]/12 text-xs font-black text-[#0070f3]">
                        ✓
                    </span>
                    <div className="text-xs leading-[1.18]">
                        <span className="font-black text-[#1e3a8a]">
                            98% клиентов
                        </span>{" "}
                        <span className="text-slate-500">
                            остаются с нами более 3 лет · 480+ проверок
                        </span>
                    </div>
                </div>
            </div>
            <div
                ref={trackRef}
                onScroll={handleScroll}
                className="-mx-6 flex snap-x snap-mandatory scroll-px-6 gap-4 overflow-x-auto px-6 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden lg:mx-0 lg:grid lg:grid-cols-3 lg:gap-5 lg:overflow-visible lg:px-0 lg:pb-0"
            >
                {REVIEWS.map((review) => (
                    <article
                        key={review.id}
                        className="flex w-[calc(100vw-48px)] shrink-0 snap-start flex-col justify-between rounded-[28px] border border-white/90 bg-white/80 p-5 shadow-[0_12px_36px_rgba(30,58,138,0.06),inset_0_1px_0_rgba(255,255,255,1)] backdrop-blur-xl transition-all duration-300 hover:-translate-y-0.5 hover:border-[#0070f3]/35 sm:p-7 lg:w-auto"
                    >
                        <div>
                            <div className="mb-3 flex items-center justify-between gap-2">
                                <span className="rounded-full bg-[#1e3a8a]/8 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-[#1e3a8a]">
                                    {review.niche}
                                </span>
                                <span className="text-[11px] font-semibold text-slate-400">
                                    {review.tenure}
                                </span>
                            </div>

                            <h3 className="mb-2.5 text-base font-black leading-[1.15] text-[#1e3a8a] sm:text-lg">
                                {review.headline}
                            </h3>

                            <div className="relative rounded-2xl rounded-bl-sm border border-slate-200/60 bg-slate-50/90 p-3.5 text-xs leading-[1.26] text-slate-600">
                                <p>{review.quote}</p>
                                <div className="mt-2 flex items-center justify-between border-t border-slate-200/60 pt-2 text-[10px] font-bold text-[#0070f3]">
                                    <span>{review.resultTag}</span>
                                    <span className="text-slate-400">
                                        Договор подтверждён ✓✓
                                    </span>
                                </div>
                            </div>
                        </div>

                        <div className="mt-4 flex items-center gap-3 pt-1">
                            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#1e3a8a] to-[#0070f3] text-xs font-black text-white shadow-xs">
                                {review.initials}
                            </div>
                            <div className="min-w-0">
                                <div className="truncate text-sm font-black leading-tight text-[#1e3a8a]">
                                    {review.authorName}
                                </div>
                                <div className="truncate text-xs leading-tight text-slate-500">
                                    {review.authorRole}
                                </div>
                            </div>
                        </div>
                    </article>
                ))}
            </div>
            {/* Индикаторы для свайпа на мобильных */}
            <div className="mt-4 flex items-center justify-center gap-1.5 lg:hidden">
                {REVIEWS.map((review, idx) => (
                    <button
                        key={review.id}
                        type="button"
                        aria-label={`Отзыв ${idx + 1}`}
                        onClick={() => scrollToCard(idx)}
                        className={`h-1.5 rounded-full transition-all ${
                            idx === activeIndex
                                ? "w-6 bg-[#0070f3]"
                                : "w-1.5 bg-slate-300"
                        }`}
                    />
                ))}
            </div>
        </section>
    );
}
