"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { ConsultationModal, type CalculatorSummary } from "./ConsultationModal";
import { reachYmGoal } from "./YandexMetrika";

export interface KnowledgePostItem {
    slug: string;
    title: string;
    excerpt: string;
    categoryLabel: string;
}

interface SpecialOffer {
    id: string;
    badge: string;
    title: string;
    description: string;
    ctaLabel: string;
    variant: "primary" | "glass" | "accent";
    modalSummary: CalculatorSummary;
}
const SPECIAL_OFFERS: SpecialOffer[] = [
    {
        id: "audit_1c_free",
        badge: "Бесплатно · За 24 часа",
        title: "Экспресс-аудит базы 1С и налоговых рисков",
        description:
            "Проверим корректность расчёта налогов за 4 квартала, сверим остатки по ЕНС и выявим скрытые переплаты до сдачи отчётности.",
        ctaLabel: "Заказать аудит 1С",
        variant: "primary",
        modalSummary: {
            entityLabel: "Спецпредложение: Бесплатный аудит 1С",
            taxLabel: "Проверка 4 кварталов + сверка ЕНС за 24 часа",
            employees: 0,
            operations: 0,
            firstMonthPromoPrice: 0,
            monthlyPrice: 0,
        },
    },
    {
        id: "switch_accountant_50",
        badge: "Переход без стресса · −50%",
        title: "Безболезненный переезд от текущего бухгалтера",
        description:
            "Сами заберём базу 1С, восстановим недостающую первичку за квартал и закрепим скидку 50% на первый месяц обслуживания.",
        ctaLabel: "Обсудить переезд",
        variant: "glass",
        modalSummary: {
            entityLabel: "Спецпредложение: Переезд от бухгалтера (−50%)",
            taxLabel: "Перенос базы 1С + аудит квартала + скидка 50%",
            employees: 0,
            operations: 0,
            firstMonthPromoPrice: 0,
            monthlyPrice: 0,
        },
    },
    {
        id: "year_end_closing",
        badge: "Итоги года · Без штрафов",
        title: "Закрытие года под ключ и годовая отчётность",
        description:
            "Проведём сверку с контрагентами и ФНС, закроем год без расхождений в 1С и зафиксируем тариф обслуживания на 2027 год.",
        ctaLabel: "Закрыть год без рисков",
        variant: "accent",
        modalSummary: {
            entityLabel: "Спецпредложение: Закрытие года под ключ",
            taxLabel: "Годовая отчётность + сверка ЕНС и контрагентов",
            employees: 0,
            operations: 0,
            firstMonthPromoPrice: 0,
            monthlyPrice: 0,
        },
    },
];
interface KnowledgeAndOffersSectionProps {
    posts: KnowledgePostItem[];
}

export function KnowledgeAndOffersSection({
    posts,
}: KnowledgeAndOffersSectionProps) {
    const [activeCategory, setActiveCategory] = useState<string>("ALL");
    const [mobileOfferIndex, setMobileOfferIndex] = useState<number>(0);
    const [selectedOffer, setSelectedOffer] = useState<SpecialOffer | null>(null);

    const categories = useMemo(() => {
        return Array.from(
            new Set(posts.map((p) => p.categoryLabel).filter(Boolean))
        );
    }, [posts]);

    const filteredPosts = useMemo(() => {
        if (activeCategory === "ALL") return posts.slice(0, 4);
        return posts
            .filter((p) => p.categoryLabel === activeCategory)
            .slice(0, 4);
    }, [posts, activeCategory]);

    const activeMobileOffer =
        SPECIAL_OFFERS[mobileOfferIndex] ?? SPECIAL_OFFERS[0]!;

    const handleOpenOffer = (offer: SpecialOffer) => {
        reachYmGoal("special_offer_click", {
            offerId: offer.id,
            offerTitle: offer.title,
        });
        setSelectedOffer(offer);
    };
    return (
        <>
            <section className="relative mb-20">
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-10 right-0 -z-10 h-72 w-72 rounded-full bg-[#0070f3]/10 blur-3xl sm:h-96 sm:w-96"
                />

                <div className="mb-6 flex flex-col justify-between gap-2 border-b border-slate-200/70 pb-4 sm:mb-8 lg:flex-row lg:items-end">
                    <div>
                        <span className="mb-1 block text-xs font-bold uppercase tracking-wider text-[#0070f3]">
                            База знаний и спецпредложения
                        </span>
                        <h2 className="text-2xl font-black tracking-tight text-[#1e3a8a] sm:text-4xl">
                            Полезные разборы и акции агентства
                        </h2>
                    </div>

                    <Link
                        href="/blog"
                        className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0070f3] transition-colors hover:text-[#1e3a8a]"
                    >
                        <span>Все статьи и акции</span>
                        <span aria-hidden="true">➔</span>
                    </Link>
                </div>

                {/* МОБИЛЬНАЯ ВЕРСИЯ (< lg): 1) Слайдер спецпредложений на всю ширину + 2) Статьи с пилюлями снизу */}
                <div className="space-y-6 lg:hidden">
                    {/* Полноширинный слайдер 3 спецпредложений */}
                    <div className="relative overflow-hidden rounded-[28px] bg-gradient-to-br from-[#1e3a8a] via-[#1d4ed8] to-[#0070f3] p-6 text-white shadow-[0_18px_42px_rgba(30,58,138,0.22)]">
                        <div
                            aria-hidden="true"
                            className="pointer-events-none absolute -top-12 -right-12 h-40 w-40 rounded-full bg-white/15 blur-2xl"
                        />

                        <div className="mb-3 flex items-center justify-between gap-2">
                            <span className="inline-block rounded-full border border-white/25 bg-white/15 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white">
                                {activeMobileOffer.badge}
                            </span>
                            <span className="text-[11px] font-bold text-blue-100/80">
                                {mobileOfferIndex + 1} / {SPECIAL_OFFERS.length}
                            </span>
                        </div>

                        <h3 className="mb-2 text-lg font-black leading-snug tracking-tight text-white">
                            {activeMobileOffer.title}
                        </h3>

                        <p className="mb-5 text-xs leading-relaxed text-blue-100/95">
                            {activeMobileOffer.description}
                        </p>

                        <button
                            type="button"
                            onClick={() => handleOpenOffer(activeMobileOffer)}
                            className="mb-4 inline-flex h-11 w-full items-center justify-center rounded-full bg-white px-5 text-xs font-black text-[#1e3a8a] shadow-sm transition-all active:scale-95"
                        >
                            {activeMobileOffer.ctaLabel}
                        </button>

                        <div className="flex items-center justify-between border-t border-white/15 pt-3">
                            <div className="flex items-center gap-2">
                                {SPECIAL_OFFERS.map((item, idx) => (
                                    <button
                                        key={item.id}
                                        type="button"
                                        aria-label={`Акция ${idx + 1}`}
                                        onClick={() => setMobileOfferIndex(idx)}
                                        className={`h-2 rounded-full transition-all ${idx === mobileOfferIndex
                                                ? "w-6 bg-white"
                                                : "w-2 bg-white/40"
                                            }`}
                                    />
                                ))}
                            </div>

                            <div className="flex items-center gap-2">
                                <button
                                    type="button"
                                    aria-label="Предыдущая акция"
                                    onClick={() =>
                                        setMobileOfferIndex(
                                            (prev) =>
                                                (prev - 1 + SPECIAL_OFFERS.length) %
                                                SPECIAL_OFFERS.length
                                        )
                                    }
                                    className="flex h-8 w-8 items-center justify-center rounded-full bg-white/15 text-xs font-bold text-white active:scale-95"
                                >
                                    ←
                                </button>
                                <button
                                    type="button"
                                    aria-label="Следующая акция"
                                    onClick={() =>
                                        setMobileOfferIndex(
                                            (prev) => (prev + 1) % SPECIAL_OFFERS.length
                                        )
                                    }
                                    className="flex h-8 w-8 items-center justify-center rounded-full bg-white/15 text-xs font-bold text-white active:scale-95"
                                >
                                    ➔
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* Нижний блок мобильной версии: пилюли рубрик и полноширинные карточки статей */}
                    <div className="rounded-[28px] border border-white/95 bg-white/75 p-4 shadow-[0_14px_36px_rgba(30,58,138,0.06)] backdrop-blur-2xl">
                        <div className="mb-3 flex flex-wrap gap-1.5">
                            <button
                                type="button"
                                onClick={() => setActiveCategory("ALL")}
                                className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition-all ${activeCategory === "ALL"
                                        ? "bg-[#1e3a8a] text-white shadow-2xs"
                                        : "border border-slate-200/80 bg-white/90 text-slate-600"
                                    }`}
                            >
                                Все темы
                            </button>
                            {categories.map((cat) => (
                                <button
                                    key={cat}
                                    type="button"
                                    onClick={() => setActiveCategory(cat)}
                                    className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition-all ${activeCategory === cat
                                            ? "bg-[#1e3a8a] text-white shadow-2xs"
                                            : "border border-slate-200/80 bg-white/90 text-slate-600"
                                        }`}
                                >
                                    {cat}
                                </button>
                            ))}
                        </div>

                        <div className="space-y-3">
                            {filteredPosts.map((post) => (
                                <Link
                                    key={post.slug}
                                    href={`/blog/${post.slug}`}
                                    className="block rounded-[22px] border border-slate-200/75 bg-white/95 p-4 shadow-[0_6px_18px_rgba(30,58,138,0.04)] active:scale-[0.99]"
                                >
                                    <span className="mb-2 inline-block rounded-full bg-[#1e3a8a]/8 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#1e3a8a]">
                                        {post.categoryLabel}
                                    </span>
                                    <h3 className="mb-1.5 text-sm font-black leading-snug text-[#1e3a8a]">
                                        {post.title}
                                    </h3>
                                    <p className="mb-3 line-clamp-2 text-xs leading-relaxed text-slate-600">
                                        {post.excerpt}
                                    </p>
                                    <span className="inline-flex items-center gap-1 text-xs font-bold text-[#0070f3]">
                                        Читать разбор ➔
                                    </span>
                                </Link>
                            ))}
                        </div>
                    </div>
                </div>
                {/* ДЕСКТОПНАЯ ВЕРСИЯ (>= lg): 3 акции слева + выделенная стеклянная панель базы знаний справа */}
                <div className="hidden lg:grid lg:grid-cols-12 lg:items-stretch lg:gap-7">
                    <div className="flex flex-col justify-between gap-4 lg:col-span-5">
                        {SPECIAL_OFFERS.map((offer) => {
                            const isPrimary = offer.variant === "primary";
                            const isAccent = offer.variant === "accent";
                            return (
                                <div
                                    key={offer.id}
                                    className={
                                        isPrimary
                                            ? "relative overflow-hidden rounded-[26px] bg-gradient-to-br from-[#1e3a8a] via-[#1d4ed8] to-[#0070f3] p-5 text-white shadow-[0_16px_38px_rgba(30,58,138,0.2)]"
                                            : isAccent
                                                ? "rounded-[26px] border border-[#0070f3]/25 bg-gradient-to-br from-white/95 to-blue-50/75 p-5 shadow-[0_12px_30px_rgba(0,112,243,0.08),inset_0_1px_0_rgba(255,255,255,1)] backdrop-blur-2xl"
                                                : "rounded-[26px] border border-white/90 bg-white/85 p-5 shadow-[0_12px_30px_rgba(30,58,138,0.05),inset_0_1px_0_rgba(255,255,255,1)] backdrop-blur-2xl"
                                    }
                                >
                                    <div className="mb-2 flex items-center justify-between gap-2">
                                        <span
                                            className={
                                                isPrimary
                                                    ? "inline-block rounded-full border border-white/25 bg-white/15 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white"
                                                    : "inline-block rounded-full border border-[#0070f3]/20 bg-[#0070f3]/10 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#0070f3]"
                                            }
                                        >
                                            {offer.badge}
                                        </span>
                                    </div>

                                    <h3
                                        className={
                                            isPrimary
                                                ? "mb-1.5 text-base font-black leading-snug text-white"
                                                : "mb-1.5 text-base font-black leading-snug text-[#1e3a8a]"
                                        }
                                    >
                                        {offer.title}
                                    </h3>

                                    <p
                                        className={
                                            isPrimary
                                                ? "mb-4 text-xs leading-relaxed text-blue-100/95"
                                                : "mb-4 text-xs leading-relaxed text-slate-600"
                                        }
                                    >
                                        {offer.description}
                                    </p>

                                    <button
                                        type="button"
                                        onClick={() => handleOpenOffer(offer)}
                                        className={
                                            isPrimary
                                                ? "inline-flex h-10 w-full items-center justify-center rounded-full bg-white px-5 text-xs font-black text-[#1e3a8a] shadow-xs transition-all hover:bg-blue-50 active:scale-95"
                                                : "inline-flex h-10 w-full items-center justify-center rounded-full bg-[#1e3a8a] px-5 text-xs font-bold text-white shadow-[0_6px_16px_rgba(30,58,138,0.18)] transition-all hover:bg-[#0070f3] active:scale-95"
                                        }
                                    >
                                        {offer.ctaLabel}
                                    </button>
                                </div>
                            );
                        })}
                    </div>
                    <div className="flex flex-col justify-between rounded-[32px] border border-white/95 bg-white/70 p-6 shadow-[0_18px_45px_rgba(30,58,138,0.07),inset_0_1px_0_rgba(255,255,255,1)] backdrop-blur-2xl lg:col-span-7">
                        <div>
                            <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-slate-200/70 pb-3.5">
                                <span className="text-xs font-black uppercase tracking-wider text-[#1e3a8a]">
                                    Практика и разборы 2026
                                </span>

                                {categories.length > 1 && (
                                    <div className="flex flex-wrap gap-1.5">
                                        <button
                                            type="button"
                                            onClick={() => setActiveCategory("ALL")}
                                            className={`rounded-full px-3 py-1 text-[11px] font-bold transition-all ${activeCategory === "ALL"
                                                    ? "bg-[#1e3a8a] text-white shadow-2xs"
                                                    : "border border-slate-200/80 bg-white/80 text-slate-600 hover:bg-white hover:text-[#1e3a8a]"
                                                }`}
                                        >
                                            Все темы
                                        </button>
                                        {categories.map((cat) => (
                                            <button
                                                key={cat}
                                                type="button"
                                                onClick={() => setActiveCategory(cat)}
                                                className={`rounded-full px-3 py-1 text-[11px] font-bold transition-all ${activeCategory === cat
                                                        ? "bg-[#1e3a8a] text-white shadow-2xs"
                                                        : "border border-slate-200/80 bg-white/80 text-slate-600 hover:bg-white hover:text-[#1e3a8a]"
                                                    }`}
                                            >
                                                {cat}
                                            </button>
                                        ))}
                                    </div>
                                )}
                            </div>

                            <div className="grid grid-cols-2 gap-3.5">
                                {filteredPosts.map((post) => (
                                    <Link
                                        key={post.slug}
                                        href={`/blog/${post.slug}`}
                                        className="group flex flex-col justify-between rounded-[24px] border border-slate-200/75 bg-white/95 p-5 shadow-[0_6px_20px_rgba(30,58,138,0.04)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0070f3]/45 hover:shadow-[0_14px_30px_rgba(0,112,243,0.1)]"
                                    >
                                        <div>
                                            <span className="mb-2.5 inline-block rounded-full bg-[#1e3a8a]/8 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#1e3a8a]">
                                                {post.categoryLabel}
                                            </span>

                                            <h3 className="mb-2 text-sm font-black leading-snug text-[#1e3a8a] transition-colors group-hover:text-[#0070f3] xl:text-base">
                                                {post.title}
                                            </h3>

                                            <p className="mb-4 line-clamp-3 text-xs leading-relaxed text-slate-600">
                                                {post.excerpt}
                                            </p>
                                        </div>

                                        <span className="inline-flex items-center gap-1 text-xs font-bold text-[#0070f3] transition-transform group-hover:translate-x-0.5">
                                            Читать разбор ➔
                                        </span>
                                    </Link>
                                ))}
                            </div>
                        </div>

                        <div className="mt-5 flex items-center justify-between border-t border-slate-200/70 pt-3.5 text-xs">
                            <span className="text-slate-500">
                                Актуальные инструкции по НДС, ЕНС, маркетплейсам и 115-ФЗ
                            </span>
                            <Link
                                href="/blog"
                                className="shrink-0 font-bold text-[#0070f3] hover:text-[#1e3a8a]"
                            >
                                Открыть все статьи ➔
                            </Link>
                        </div>
                    </div>
                </div>
            </section>
            <ConsultationModal
                isOpen={selectedOffer !== null}
                onClose={() => setSelectedOffer(null)}
                calculatorSummary={selectedOffer?.modalSummary}
            />
        </>
    );
}
