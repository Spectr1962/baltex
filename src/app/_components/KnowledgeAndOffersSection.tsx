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
    variant: "primary" | "glass";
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
];
interface KnowledgeAndOffersSectionProps {
    posts: KnowledgePostItem[];
}

export function KnowledgeAndOffersSection({
    posts,
}: KnowledgeAndOffersSectionProps) {
    const [activeCategory, setActiveCategory] = useState<string>("ALL");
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

                <div className="mb-6 flex flex-col justify-between gap-3 border-b border-slate-200/70 pb-4 sm:mb-8 lg:flex-row lg:items-end">
                    <div>
                        <span className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#0070f3]">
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
                        <span>Перейти в полный каталог статей</span>
                        <span aria-hidden="true">➔</span>
                    </Link>
                </div>

                <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12 lg:gap-8">
                    <div className="space-y-4 lg:col-span-5">
                        {SPECIAL_OFFERS.map((offer) => {
                            const isPrimary = offer.variant === "primary";
                            return (
                                <div
                                    key={offer.id}
                                    className={
                                        isPrimary
                                            ? "relative overflow-hidden rounded-[28px] bg-gradient-to-br from-[#1e3a8a] via-[#1d4ed8] to-[#0070f3] p-6 text-white shadow-[0_18px_42px_rgba(30,58,138,0.22)] sm:p-7"
                                            : "rounded-[28px] border border-white/90 bg-white/85 p-6 shadow-[0_14px_36px_rgba(30,58,138,0.06),inset_0_1px_0_rgba(255,255,255,1)] backdrop-blur-2xl sm:p-7"
                                    }
                                >
                                    {isPrimary && (
                                        <div
                                            aria-hidden="true"
                                            className="pointer-events-none absolute -top-12 -right-12 h-40 w-40 rounded-full bg-white/15 blur-2xl"
                                        />
                                    )}

                                    <span
                                        className={
                                            isPrimary
                                                ? "mb-3 inline-block rounded-full border border-white/25 bg-white/15 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white backdrop-blur-md"
                                                : "mb-3 inline-block rounded-full border border-[#0070f3]/20 bg-[#0070f3]/10 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-[#0070f3]"
                                        }
                                    >
                                        {offer.badge}
                                    </span>

                                    <h3
                                        className={
                                            isPrimary
                                                ? "mb-2 text-lg font-black leading-snug tracking-tight text-white sm:text-xl"
                                                : "mb-2 text-lg font-black leading-snug tracking-tight text-[#1e3a8a] sm:text-xl"
                                        }
                                    >
                                        {offer.title}
                                    </h3>

                                    <p
                                        className={
                                            isPrimary
                                                ? "mb-5 text-xs leading-relaxed text-blue-100/95 sm:text-sm"
                                                : "mb-5 text-xs leading-relaxed text-slate-600 sm:text-sm"
                                        }
                                    >
                                        {offer.description}
                                    </p>

                                    <button
                                        type="button"
                                        onClick={() => handleOpenOffer(offer)}
                                        className={
                                            isPrimary
                                                ? "inline-flex h-11 w-full items-center justify-center rounded-full bg-white px-5 text-xs font-black text-[#1e3a8a] shadow-sm transition-all hover:bg-blue-50 active:scale-95 sm:text-sm"
                                                : "inline-flex h-11 w-full items-center justify-center rounded-full bg-[#1e3a8a] px-5 text-xs font-bold text-white shadow-[0_8px_20px_rgba(30,58,138,0.2)] transition-all hover:bg-[#0070f3] active:scale-95 sm:text-sm"
                                        }
                                    >
                                        {offer.ctaLabel}
                                    </button>
                                </div>
                            );
                        })}
                    </div>
                    <div className="lg:col-span-7">
                        {categories.length > 1 && (
                            <div className="mb-4 flex flex-wrap gap-2">
                                <button
                                    type="button"
                                    onClick={() => setActiveCategory("ALL")}
                                    className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition-all ${
                                        activeCategory === "ALL"
                                            ? "bg-[#1e3a8a] text-white shadow-xs"
                                            : "border border-white/90 bg-white/75 text-slate-600 backdrop-blur-xl hover:bg-white hover:text-[#1e3a8a]"
                                    }`}
                                >
                                    Все темы
                                </button>
                                {categories.map((cat) => (
                                    <button
                                        key={cat}
                                        type="button"
                                        onClick={() => setActiveCategory(cat)}
                                        className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition-all ${
                                            activeCategory === cat
                                                ? "bg-[#1e3a8a] text-white shadow-xs"
                                                : "border border-white/90 bg-white/75 text-slate-600 backdrop-blur-xl hover:bg-white hover:text-[#1e3a8a]"
                                        }`}
                                    >
                                        {cat}
                                    </button>
                                ))}
                            </div>
                        )}

                        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                            {filteredPosts.map((post) => (
                                <Link
                                    key={post.slug}
                                    href={`/blog/${post.slug}`}
                                    className="group flex flex-col justify-between rounded-[26px] border border-white/90 bg-white/80 p-5 shadow-[0_10px_30px_rgba(30,58,138,0.05),inset_0_1px_0_rgba(255,255,255,1)] backdrop-blur-xl transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0070f3]/40 hover:bg-white hover:shadow-[0_16px_38px_rgba(0,112,243,0.1)]"
                                >
                                    <div>
                                        <div className="mb-2.5 flex items-center justify-between gap-2">
                                            <span className="inline-block rounded-full bg-[#1e3a8a]/8 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#1e3a8a]">
                                                {post.categoryLabel}
                                            </span>
                                            <span className="text-[10px] font-semibold text-slate-400">
                                                Разбор 2026
                                            </span>
                                        </div>

                                        <h3 className="mb-2 text-base font-black leading-snug text-[#1e3a8a] transition-colors group-hover:text-[#0070f3]">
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
