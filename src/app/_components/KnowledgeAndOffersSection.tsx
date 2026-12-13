"use client";

import { useState, useMemo, useRef, useEffect } from "react";
import Link from "next/link";
import { ConsultationModal, type OfferSummary } from "./ConsultationModal";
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
    bullets: string[];
    iconSrc: string;
    ctaLabel: string;
    modalSummary: OfferSummary;
}
const SLIDE_DURATION_MS = 5500;

const SPECIAL_OFFERS: SpecialOffer[] = [
    {
        id: "audit_1c_free",
        badge: "Бесплатно · За 24 часа",
        title: "Экспресс-аудит базы 1С и налоговых рисков",
        description:
            "Проверим корректность расчёта налогов за 4 квартала, сверим остатки по ЕНС и выявим скрытые переплаты до сдачи отчётности.",
        bullets: [
            "Сверка сальдо ЕНС и налоговых регистров",
            "Поиск переплат и ошибок в проводках 1С",
            "Письменный отчёт с планом исправлений",
        ],
        iconSrc: "/icons-3d/offers/offer-audit.png",
        ctaLabel: "Заказать аудит 1С",
        modalSummary: {
            badge: "Бесплатно · За 24 часа",
            modalTitle: "Заявка на аудит 1С",
            title: "Экспресс-аудит базы 1С и налоговых рисков",
            subtitle: "Проверим 4 квартала, сальдо ЕНС и подготовим отчёт за 24 часа.",
            benefits: [
                "Сверка сальдо ЕНС и налоговых регистров",
                "Поиск переплат и ошибок в проводках 1С",
                "Письменный отчёт с планом исправлений",
            ],
            submitLabel: "Заказать бесплатный аудит 1С",
        },
    },
    {
        id: "switch_accountant_50",
        badge: "Переход без стресса · −50%",
        title: "Безболезненный переезд от текущего бухгалтера",
        description:
            "Сами заберём базу 1С, восстановим недостающую первичку за квартал и закрепим скидку 50% на первый месяц обслуживания.",
        bullets: [
            "Аккуратный забор базы 1С и ЭДО без пауз в работе",
            "Восстановление недостающей первички за квартал",
            "Скидка 50% на первый месяц сопровождения",
        ],
        iconSrc: "/icons-3d/offers/offer-migration.png",
        ctaLabel: "Обсудить переезд",
        modalSummary: {
            badge: "Переход без стресса · −50%",
            modalTitle: "Переезд в БАЛТЭКС (−50%)",
            title: "Безболезненный переезд от текущего бухгалтера",
            subtitle: "Перенесём базу 1С, проверим квартал и закрепим скидку 50%.",
            benefits: [
                "Аккуратный забор базы 1С и ЭДО без пауз в работе",
                "Восстановление недостающей первички за квартал",
                "Скидка 50% на первый месяц сопровождения",
            ],
            submitLabel: "Закрепить скидку 50% на переезд",
        },
    },
    {
        id: "year_end_closing",
        badge: "Итоги года · Без штрафов",
        title: "Закрытие года под ключ и годовая отчётность",
        description:
            "Проведём сверку с контрагентами и ФНС, закроем год без расхождений в 1С и зафиксируем тариф обслуживания на 2027 год.",
        bullets: [
            "Акт сверки со всеми поставщиками и покупателями",
            "Сдача годовых деклараций и баланса без штрафов",
            "Фиксация стоимости обслуживания на 2027 год",
        ],
        iconSrc: "/icons-3d/offers/offer-yearend.png",
        ctaLabel: "Закрыть год без рисков",
        modalSummary: {
            badge: "Итоги года · Без штрафов",
            modalTitle: "Закрытие года без рисков",
            title: "Закрытие года под ключ и годовая отчётность",
            subtitle: "Сверим контрагентов и ЕНС, сдадим отчётность и зафиксируем цену.",
            benefits: [
                "Акт сверки со всеми поставщиками и покупателями",
                "Сдача годовых деклараций и баланса без штрафов",
                "Фиксация стоимости обслуживания на 2027 год",
            ],
            submitLabel: "Оставить заявку на закрытие года",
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
    const [activeOfferIndex, setActiveOfferIndex] = useState<number>(0);
    const [isPaused, setIsPaused] = useState<boolean>(false);
    const [selectedOffer, setSelectedOffer] = useState<SpecialOffer | null>(null);
    const touchStartXRef = useRef<number | null>(null);
    const elapsedRef = useRef<number>(0);
    const mobileBarRef = useRef<HTMLSpanElement>(null);
    const desktopBarRef = useRef<HTMLSpanElement>(null);

    const knowledgePosts = useMemo(() => {
        return posts.filter(
            (p) => !p.categoryLabel.toLowerCase().includes("акци")
        );
    }, [posts]);

    const categories = useMemo(() => {
        return Array.from(
            new Set(knowledgePosts.map((p) => p.categoryLabel).filter(Boolean))
        );
    }, [knowledgePosts]);

    const filteredPosts = useMemo(() => {
        if (activeCategory === "ALL") return knowledgePosts.slice(0, 4);
        return knowledgePosts
            .filter((p) => p.categoryLabel === activeCategory)
            .slice(0, 4);
    }, [knowledgePosts, activeCategory]);

    const syncBars = (ratio: number) => {
        const clamped = Math.min(1, Math.max(0, ratio));
        const transformValue = `scaleX(${clamped})`;
        if (mobileBarRef.current) {
            mobileBarRef.current.style.transform = transformValue;
        }
        if (desktopBarRef.current) {
            desktopBarRef.current.style.transform = transformValue;
        }
    };

    const goToOffer = (idx: number) => {
        const normalized =
            ((idx % SPECIAL_OFFERS.length) + SPECIAL_OFFERS.length) %
            SPECIAL_OFFERS.length;
        elapsedRef.current = 0;
        syncBars(0);
        setActiveOfferIndex(normalized);
    };

    useEffect(() => {
        if (isPaused || selectedOffer !== null) return;
        let rafId: number;
        let lastTime = performance.now();

        const tick = (now: number) => {
            const delta = now - lastTime;
            lastTime = now;
            elapsedRef.current += delta;

            if (elapsedRef.current >= SLIDE_DURATION_MS) {
                elapsedRef.current = 0;
                syncBars(0);
                setActiveOfferIndex((curr) => (curr + 1) % SPECIAL_OFFERS.length);
            } else {
                syncBars(elapsedRef.current / SLIDE_DURATION_MS);
            }

            rafId = requestAnimationFrame(tick);
        };

        rafId = requestAnimationFrame(tick);
        return () => cancelAnimationFrame(rafId);
    }, [isPaused, selectedOffer]);

    const activeOffer = SPECIAL_OFFERS[activeOfferIndex] ?? SPECIAL_OFFERS[0]!;

    const handleOpenOffer = (offer: SpecialOffer) => {
        reachYmGoal("special_offer_click", {
            offerId: offer.id,
            offerTitle: offer.title,
        });
        setSelectedOffer(offer);
    };

    const handleTouchStart = (e: React.TouchEvent) => {
        touchStartXRef.current = e.touches[0]?.clientX ?? null;
    };

    const handleTouchEnd = (e: React.TouchEvent) => {
        if (touchStartXRef.current === null) return;
        const endX = e.changedTouches[0]?.clientX ?? touchStartXRef.current;
        const diff = touchStartXRef.current - endX;
        if (Math.abs(diff) > 40) {
            if (diff > 0) {
                goToOffer(activeOfferIndex + 1);
            } else {
                goToOffer(activeOfferIndex - 1);
            }
        }
        touchStartXRef.current = null;
    };
    return (
        <>
            <section className="relative mb-14 sm:mb-16">
                <div aria-hidden="true" className="hidden">
                    {SPECIAL_OFFERS.map((o) => (
                        /* eslint-disable-next-line @next/next/no-img-element */
                        <img key={o.id} src={o.iconSrc} alt="" decoding="async" />
                    ))}
                </div>

                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-10 right-0 -z-10 h-72 w-72 rounded-full bg-[#0070f3]/10 blur-3xl sm:h-96 sm:w-96"
                />

                <div className="mb-4 flex flex-col justify-between gap-1.5 border-b border-slate-200/70 pb-3 sm:mb-5 lg:flex-row lg:items-end">
                    <div>
                        <span className="mb-1 block text-xs font-bold uppercase tracking-wider text-[#0070f3]">
                            База знаний и спецпредложения
                        </span>
                        <h2 className="text-2xl font-black leading-[1.12] tracking-tight text-[#1e3a8a] sm:text-3xl">
                            Полезные разборы и акции агентства
                        </h2>
                    </div>

                    <Link
                        href="/blog"
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0070f3] transition-colors hover:text-[#1e3a8a] sm:text-sm"
                    >
                        <span>Все статьи и акции</span>
                        <span aria-hidden="true">➔</span>
                    </Link>
                </div>

                {/* МОБИЛЬНАЯ ВЕРСИЯ (< lg) */}
                <div className="space-y-5 lg:hidden">
                    <div
                        onTouchStart={handleTouchStart}
                        onTouchEnd={handleTouchEnd}
                        className="relative overflow-hidden rounded-[28px] bg-gradient-to-br from-[#1e3a8a] via-[#1d4ed8] to-[#0070f3] p-5 text-white shadow-[0_14px_34px_rgba(30,58,138,0.2)]"
                    >
                        <div className="mb-2 flex items-center justify-between gap-2">
                            <span className="inline-block rounded-full border border-white/25 bg-white/15 px-3 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">
                                {activeOffer.badge}
                            </span>
                        </div>

                        <h3 className="mb-1 text-lg font-black leading-[1.15] tracking-tight text-white">
                            {activeOffer.title}
                        </h3>

                        <div className="my-1 flex justify-center">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                                src={activeOffer.iconSrc}
                                alt=""
                                decoding="async"
                                className="h-64 w-64 max-w-full object-contain"
                            />
                        </div>

                        <p className="mb-3 text-xs leading-[1.28] text-blue-100/95">
                            {activeOffer.description}
                        </p>

                        <ul className="mb-4 space-y-1.5 text-xs leading-[1.22] text-white/95">
                            {activeOffer.bullets.map((bullet) => (
                                <li key={bullet} className="flex items-start gap-2">
                                    <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-white/20 text-[10px] font-black text-white">
                                        ✓
                                    </span>
                                    <span>{bullet}</span>
                                </li>
                            ))}
                        </ul>

                        <button
                            type="button"
                            onClick={() => handleOpenOffer(activeOffer)}
                            className="mb-3.5 inline-flex h-10 w-full items-center justify-center rounded-full bg-white px-5 text-xs font-black text-[#1e3a8a] shadow-sm transition-all active:scale-95"
                        >
                            {activeOffer.ctaLabel}
                        </button>

                        <div className="flex items-center justify-center gap-1.5 pt-0.5">
                            {SPECIAL_OFFERS.map((item, idx) => {
                                const isSelected = idx === activeOfferIndex;
                                return (
                                    <button
                                        key={item.id}
                                        type="button"
                                        aria-label={`Акция ${idx + 1}`}
                                        onClick={() => goToOffer(idx)}
                                        className={`relative h-2 overflow-hidden rounded-full transition-[width] duration-300 ${isSelected
                                                ? "w-10 bg-white/30"
                                                : "w-2 bg-white/35"
                                            }`}
                                    >
                                        {isSelected && (
                                            <span
                                                ref={mobileBarRef}
                                                className="absolute inset-0 origin-left rounded-full bg-white will-change-transform"
                                                style={{ transform: "scaleX(0)" }}
                                            />
                                        )}
                                    </button>
                                );
                            })}
                        </div>
                    </div>

                    <div>
                        <div className="mb-3 flex flex-wrap gap-1.5">
                            <button
                                type="button"
                                onClick={() => setActiveCategory("ALL")}
                                className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition-all ${activeCategory === "ALL"
                                        ? "bg-[#1e3a8a] text-white shadow-xs"
                                        : "border border-white/90 bg-white/85 text-slate-600 shadow-2xs backdrop-blur-xl"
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
                                            ? "bg-[#1e3a8a] text-white shadow-xs"
                                            : "border border-white/90 bg-white/85 text-slate-600 shadow-2xs backdrop-blur-xl"
                                        }`}
                                >
                                    {cat}
                                </button>
                            ))}
                        </div>

                        <div className="space-y-2.5">
                            {filteredPosts.map((post) => (
                                <Link
                                    key={post.slug}
                                    href={`/blog/${post.slug}`}
                                    className="block rounded-[22px] border border-white/90 bg-white/85 p-4 shadow-[0_8px_22px_rgba(30,58,138,0.05),inset_0_1px_0_rgba(255,255,255,1)] backdrop-blur-xl active:scale-[0.99]"
                                >
                                    <span className="mb-1.5 inline-block rounded-full bg-[#1e3a8a]/8 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#1e3a8a]">
                                        {post.categoryLabel}
                                    </span>
                                    <h3 className="mb-1 text-sm font-black leading-[1.18] text-[#1e3a8a]">
                                        {post.title}
                                    </h3>
                                    <p className="mb-2.5 line-clamp-2 text-xs leading-[1.28] text-slate-600">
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
                {/* ДЕСКТОПНАЯ ВЕРСИЯ (>= lg) */}
                <div className="hidden lg:grid lg:grid-cols-12 lg:items-stretch lg:gap-6">
                    <div
                        onMouseEnter={() => setIsPaused(true)}
                        onMouseLeave={() => setIsPaused(false)}
                        className="relative flex flex-col justify-between overflow-hidden rounded-[28px] bg-gradient-to-br from-[#1e3a8a] via-[#1d4ed8] to-[#0070f3] p-5 text-white shadow-[0_12px_30px_rgba(30,58,138,0.16)] lg:col-span-5"
                    >
                        <div className="flex-1 overflow-hidden">
                            <div
                                className="flex h-full transition-transform duration-500 ease-out will-change-transform"
                                style={{
                                    transform: `translate3d(-${activeOfferIndex * 100}%, 0, 0)`,
                                }}
                            >
                                {SPECIAL_OFFERS.map((offer) => (
                                    <div
                                        key={offer.id}
                                        className="flex h-full w-full shrink-0 flex-col justify-between pr-1"
                                    >
                                        <div>
                                            <span className="mb-1.5 inline-block rounded-full border border-white/25 bg-white/15 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">
                                                {offer.badge}
                                            </span>

                                            <h3 className="text-lg font-black leading-[1.15] tracking-tight text-white">
                                                {offer.title}
                                            </h3>
                                        </div>

                                        <div className="my-auto flex items-center justify-center py-1">
                                            {/* eslint-disable-next-line @next/next/no-img-element */}
                                            <img
                                                src={offer.iconSrc}
                                                alt=""
                                                decoding="async"
                                                className="h-72 w-72 object-contain transition-transform duration-300 hover:scale-105"
                                            />
                                        </div>

                                        <div className="mt-auto">
                                            <p className="mb-2.5 text-xs leading-[1.25] text-blue-100/95">
                                                {offer.description}
                                            </p>

                                            <ul className="mb-3.5 space-y-1.5 text-xs leading-[1.2] text-white">
                                                {offer.bullets.map((bullet) => (
                                                    <li
                                                        key={bullet}
                                                        className="flex items-center gap-2 rounded-xl bg-white/10 px-3 py-1.5"
                                                    >
                                                        <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-white text-[10px] font-black text-[#1e3a8a]">
                                                            ✓
                                                        </span>
                                                        <span className="font-semibold">
                                                            {bullet}
                                                        </span>
                                                    </li>
                                                ))}
                                            </ul>

                                            <button
                                                type="button"
                                                onClick={() => handleOpenOffer(offer)}
                                                className="inline-flex h-10 w-full items-center justify-center rounded-full bg-white px-5 text-xs font-black text-[#1e3a8a] shadow-sm transition-all hover:bg-blue-50 active:scale-95"
                                            >
                                                {offer.ctaLabel}
                                            </button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="mt-3.5 flex items-center justify-center gap-2 border-t border-white/15 pt-3">
                            {SPECIAL_OFFERS.map((item, idx) => {
                                const isSelected = idx === activeOfferIndex;
                                return (
                                    <button
                                        key={item.id}
                                        type="button"
                                        aria-label={`Акция ${idx + 1}`}
                                        onClick={() => goToOffer(idx)}
                                        className={`relative h-2 overflow-hidden rounded-full transition-[width] duration-300 ${isSelected
                                                ? "w-12 bg-white/30"
                                                : "w-2 bg-white/35 hover:bg-white/60"
                                            }`}
                                    >
                                        {isSelected && (
                                            <span
                                                ref={desktopBarRef}
                                                className="absolute inset-0 origin-left rounded-full bg-white will-change-transform"
                                                style={{ transform: "scaleX(0)" }}
                                            />
                                        )}
                                    </button>
                                );
                            })}
                        </div>
                    </div>
                    <div className="flex flex-col justify-between rounded-[28px] border border-white/95 bg-white/70 p-5 shadow-[0_12px_30px_rgba(30,58,138,0.05),inset_0_1px_0_rgba(255,255,255,1)] backdrop-blur-2xl lg:col-span-7">
                        <div>
                            <div className="mb-3.5 flex flex-wrap items-center justify-between gap-2 border-b border-slate-200/70 pb-3">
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

                            <div className="grid grid-cols-2 gap-3">
                                {filteredPosts.map((post) => (
                                    <Link
                                        key={post.slug}
                                        href={`/blog/${post.slug}`}
                                        className="group flex flex-col justify-between rounded-[22px] border border-slate-200/75 bg-white/95 p-4 shadow-[0_4px_14px_rgba(30,58,138,0.03)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0070f3]/45 hover:shadow-[0_10px_24px_rgba(0,112,243,0.08)]"
                                    >
                                        <div>
                                            <span className="mb-1.5 inline-block rounded-full bg-[#1e3a8a]/8 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#1e3a8a]">
                                                {post.categoryLabel}
                                            </span>

                                            <h3 className="mb-1.5 text-sm font-black leading-[1.18] text-[#1e3a8a] transition-colors group-hover:text-[#0070f3]">
                                                {post.title}
                                            </h3>

                                            <p className="mb-2.5 line-clamp-3 text-xs leading-[1.25] text-slate-600">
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

                        <div className="mt-3.5 flex items-center justify-between border-t border-slate-200/70 pt-2.5 text-xs">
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
                offerSummary={selectedOffer?.modalSummary}
            />
        </>
    );
}
