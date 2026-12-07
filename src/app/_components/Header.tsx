"use client";

import { useState, useEffect, type ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ConsultationModal } from "./ConsultationModal";
import { HeaderSearchModal } from "./HeaderSearchModal";

interface SubMenuLevel2Item {
    href: string;
    label: string;
    desc?: string;
}

interface SubMenuLevel1Item {
    href: string;
    label: string;
    desc: string;
    children?: SubMenuLevel2Item[];
}

interface DesktopNavItem {
    href: string;
    label: string;
    icon: ReactNode;
    dropdown?: SubMenuLevel1Item[];
}

const NAV_ITEMS: DesktopNavItem[] = [
    {
        href: "/",
        label: "Главная",
        icon: (
            <svg className="h-[18px] w-[18px] shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
            </svg>
        ),
    },
    {
        href: "/services",
        label: "Услуги",
        icon: (
            <svg className="h-[18px] w-[18px] shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
        ),
        dropdown: [
            {
                href: "/services",
                label: "По задачам бизнеса",
                desc: "Налоги, отчётность, восстановление",
                children: [
                    { href: "/services/taxes", label: "Налоги и оптимизация", desc: "Выбор режима, УСН, НДС и льготы" },
                    { href: "/services/accounting", label: "Ведение бухгалтерии", desc: "Учет в 1С и первичка под ключ" },
                    { href: "/services/reporting", label: "Сдача отчётности", desc: "Квартальные, годовые и нулевые" },
                    { href: "/services/recovery", label: "Восстановление учёта", desc: "Реанимация базы 1С и сверка ЕНС" },
                    { href: "/services/payroll", label: "Кадры и зарплата", desc: "Штат, смены, взносы 15% и самозанятые" },
                    { href: "/services/compliance", label: "Защита и 115-ФЗ", desc: "Комплаенс и разблокировка счетов" },
                ],
            },
            {
                href: "/services/marketplaces",
                label: "Маркетплейсы",
                desc: "Ozon, Wildberries, Яндекс Маркет",
                children: [
                    { href: "/services#marketplaces", label: "Пакет «1 кабинет»", desc: "Старт и стабильный учет" },
                    { href: "/services#marketplaces", label: "Пакет «До 3-х кабинетов»", desc: "Сводный учет по площадкам" },
                    { href: "/services#marketplaces", label: "Пакет «До 10 кабинетов»", desc: "Автоматизация по API и холдинги" },
                    { href: "/services/marketplaces", label: "Все услуги направления →" },
                ],
            },
            {
                href: "/services/manufacturing",
                label: "Производство",
                desc: "Заводы, фабрики, цеха и склад",
                children: [
                    { href: "/services#manufacturing", label: "Базовый учет и защита от ФНС", desc: "Сырье по ФИФО, станки и НДС" },
                    { href: "/services#manufacturing", label: "Кадры, смены и льготный ФОТ", desc: "Взносы 15% и табели выработки" },
                    { href: "/services#manufacturing", label: "Себестоимость и финансы", desc: "Калькуляция единицы и НЗП" },
                    { href: "/services/manufacturing", label: "Все услуги направления →" },
                ],
            },
            {
                href: "/services/infobusiness",
                label: "Инфобизнес",
                desc: "Онлайн-школы, продюсеры, блогеры",
                children: [
                    { href: "/services#infobusiness", label: "Кассы, возвраты и 115-ФЗ", desc: "GetCourse, эквайринг и УСН" },
                    { href: "/services#infobusiness", label: "Продюсирование и партнерство", desc: "Разделение потоков эксперта" },
                    { href: "/services#infobusiness", label: "Команда, трафик и масштаб", desc: "Самозанятые и рекламный бюджет" },
                    { href: "/services/infobusiness", label: "Все услуги направления →" },
                ],
            },
            {
                href: "/services/startups",
                label: "Стартапы и IT",
                desc: "Юнит-экономика, НМА и инвестиции",
                children: [
                    { href: "/services#startups", label: "Финмодель, юнит-экономика и ДДС", desc: "CAC, LTV и контроль Burn Rate" },
                    { href: "/services#startups", label: "Инвестиции, НМА и эквайринг", desc: "Постановка ПО на баланс и доли" },
                    { href: "/services#startups", label: "Масштабирование и регионы", desc: "Филиалы и структура сети" },
                    { href: "/services/startups", label: "Все услуги направления →" },
                ],
            },
        ],
    },
    {
        href: "/consultation",
        label: "Консультация",
        icon: (
            <svg className="h-[18px] w-[18px] shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
            </svg>
        ),
        dropdown: [
            {
                href: "/consultation",
                label: "Экспресс-разбор бизнеса",
                desc: "Бесплатная встреча 30 минут с экспертом",
                children: [
                    { href: "/consultation", label: "Аудит налоговых рисков", desc: "Проверка УСН, НДС и дробления" },
                    { href: "/consultation", label: "Комплаенс по 115-ФЗ", desc: "Защита счетов от блокировок" },
                    { href: "/consultation", label: "Подбор тарифа сопровождения", desc: "Расчет стоимости под ваши обороты" },
                ],
            },
            {
                href: "/contacts",
                label: "Отправить ТЗ на расчет",
                desc: "Подготовим коммерческое предложение",
            },
        ],
    },
    {
        href: "/blog",
        label: "Блог",
        icon: (
            <svg className="h-[18px] w-[18px] shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
            </svg>
        ),
        dropdown: [
            {
                href: "/blog",
                label: "Все статьи и разборы",
                desc: "База знаний по налогам и учету",
            },
            {
                href: "/blog/novosti-zakonodatelstva-2026-glavnye-izmeneniya-dlya-ip-i-ooo",
                label: "Новости законов 2026",
                desc: "Главные изменения для ИП и ООО",
            },
            {
                href: "/blog/aktsiya-besplatnyy-ekspress-audit-bazy-1s-i-ens",
                label: "Акция: аудит 1С за 0 ₽",
                desc: "Проверка базы и сверка ЕНС за 24 часа",
            },
            {
                href: "/blog/aktsiya-skidka-30-na-pervyy-mesyats-soprovozhdeniya",
                label: "Скидка 30% на первый месяц",
                desc: "Спецпредложение для новых клиентов",
            },
        ],
    },
    {
        href: "/contacts",
        label: "Контакты",
        icon: (
            <svg className="h-[18px] w-[18px] shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" />
            </svg>
        ),
        dropdown: [
            {
                href: "/contacts",
                label: "Реквизиты ООО «БАЛТЭКС»",
                desc: "ИНН, ОГРН, ЭДО и копирование в 1 клик",
            },
            {
                href: "https://t.me",
                label: "Написать в Telegram",
                desc: "Прямой чат с ведущим экспертом",
            },
            {
                href: "tel:+79652083777",
                label: "+7 (965) 208-3-777",
                desc: "Пн–Пт с 10:00 до 20:00 (МСК)",
            },
        ],
    },
];
export function Header() {
    const pathname = usePathname();
    const [isScrolled, setIsScrolled] = useState(false);
    const [openMenuHref, setOpenMenuHref] = useState<string | null>(null);
    const [activeSubIndex, setActiveSubIndex] = useState<number>(0);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isSearchOpen, setIsSearchOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 36);
        };

        handleScroll();
        window.addEventListener("scroll", handleScroll, { passive: true });
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    useEffect(() => {
        const handleGlobalKey = (e: KeyboardEvent) => {
            if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
                e.preventDefault();
                setIsSearchOpen((prev) => !prev);
            }
        };
        window.addEventListener("keydown", handleGlobalKey);
        return () => window.removeEventListener("keydown", handleGlobalKey);
    }, []);

    useEffect(() => {
        setOpenMenuHref(null);
        setActiveSubIndex(0);
    }, [pathname]);

    return (
        <>
            {/* 1. МОБИЛЬНАЯ ВЕРСИЯ */}
            <header className="pointer-events-none fixed inset-x-0 top-0 z-50 flex justify-center px-4 pt-[calc(1.25rem+env(safe-area-inset-top))] md:hidden">
                <div className="pointer-events-auto relative flex h-[62px] w-full max-w-md items-center justify-between rounded-full border border-white/75 bg-white/80 px-2.5 shadow-[0_10px_34px_rgba(15,23,42,0.12),inset_0_1px_0_rgba(255,255,255,0.9)] backdrop-blur-2xl">
                    <Link
                        href="/"
                        aria-label="БАЛТЭКС — На главную"
                        className={`absolute top-1/2 -translate-y-1/2 text-[19px] font-black tracking-tight text-[#1e3a8a] transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${isScrolled
                            ? "left-[50%] -translate-x-1/2"
                            : "left-[5.5%] translate-x-0"
                            }`}
                    >
                        БАЛТЭКС<span className="text-[#0070f3]">.</span>
                    </Link>

                    <button
                        type="button"
                        onClick={() => setIsModalOpen(true)}
                        aria-label="Записаться на консультацию"
                        className={`relative ml-auto flex items-center justify-center rounded-full bg-[#1e3a8a] font-bold text-white shadow-sm transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-95 ${isScrolled ? "h-11 w-11 px-0" : "h-11 px-5 text-xs"
                            }`}
                    >
                        <span
                            aria-hidden="true"
                            className="pointer-events-none absolute -inset-1 animate-ping rounded-full bg-[#0070f3]/30 blur-[6px] [animation-duration:2.8s]"
                        />

                        {isScrolled ? (
                            <svg
                                className="relative z-10 h-[18px] w-[18px] shrink-0"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2.1}
                                    d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"
                                />
                            </svg>
                        ) : (
                            <span className="relative z-10 whitespace-nowrap">
                                Консультация
                            </span>
                        )}
                    </button>
                </div>
            </header>

            <div className="h-[90px] md:hidden" aria-hidden="true" />
            {/* 2. ДЕСКТОПНАЯ ВЕРСИЯ */}
            <header className="pointer-events-none fixed inset-x-0 top-0 z-50 hidden justify-center px-6 pt-5 md:flex">
                <div
                    onMouseLeave={() => setOpenMenuHref(null)}
                    className="pointer-events-auto relative flex h-20 w-full max-w-6xl items-center justify-between rounded-full border border-white/80 bg-white/85 px-4 shadow-[0_14px_44px_rgba(15,23,42,0.11),inset_0_1px_0_rgba(255,255,255,0.95)] backdrop-blur-2xl"
                >
                    {/* Бренд + индикатор онлайн-формата */}
                    <div className="flex items-center gap-2.5 pl-3">
                        <Link
                            href="/"
                            aria-label="БАЛТЭКС — На главную страницу"
                            className="text-2xl font-black tracking-tight text-[#1e3a8a] transition-opacity hover:opacity-85"
                        >
                            БАЛТЭКС<span className="text-[#0070f3]">.</span>
                        </Link>
                        <span className="hidden rounded-full border border-[#0070f3]/20 bg-[#0070f3]/8 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#0070f3] xl:inline-block">
                            Онлайн · РФ
                        </span>
                    </div>

                    {/* Центральная навигация */}
                    <nav aria-label="Основное меню" className="flex items-center gap-1">
                        {NAV_ITEMS.map((item) => {
                            const isActive =
                                item.href === "/"
                                    ? pathname === "/"
                                    : pathname.startsWith(item.href);
                            const isMenuOpen = openMenuHref === item.href;
                            const hasDropdown = Boolean(item.dropdown && item.dropdown.length > 0);
                            const activeLevel1 = item.dropdown?.[activeSubIndex] ?? item.dropdown?.[0];
                            const hasLevel2 = Boolean(activeLevel1?.children && activeLevel1.children.length > 0);

                            return (
                                <div
                                    key={item.href}
                                    onMouseEnter={() => {
                                        if (hasDropdown) {
                                            setOpenMenuHref(item.href);
                                            setActiveSubIndex(0);
                                        } else {
                                            setOpenMenuHref(null);
                                        }
                                    }}
                                    className="relative"
                                >
                                    <Link
                                        href={item.href}
                                        aria-expanded={hasDropdown ? isMenuOpen : undefined}
                                        className={`flex h-11 items-center gap-1.5 rounded-full px-3 text-[13px] font-bold leading-none transition-all duration-200 lg:px-3.5 lg:text-sm ${isActive || isMenuOpen
                                            ? "bg-[#1e3a8a]/10 text-[#1e3a8a] shadow-[inset_0_1px_1px_rgba(255,255,255,0.9)]"
                                            : "text-slate-600 hover:bg-slate-100/80 hover:text-[#1e3a8a]"
                                            }`}
                                    >
                                        <span className={isActive || isMenuOpen ? "text-[#0070f3]" : "text-slate-400"}>
                                            {item.icon}
                                        </span>
                                        <span className="whitespace-nowrap">{item.label}</span>
                                        {hasDropdown && (
                                            <svg
                                                className={`h-3.5 w-3.5 shrink-0 text-slate-400 transition-transform duration-200 ${isMenuOpen ? "rotate-180 text-[#0070f3]" : ""
                                                    }`}
                                                fill="none"
                                                stroke="currentColor"
                                                viewBox="0 0 24 24"
                                            >
                                                <path
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                    strokeWidth={2.4}
                                                    d="M19 9l-7 7-7-7"
                                                />
                                            </svg>
                                        )}
                                    </Link>

                                    {hasDropdown && isMenuOpen && item.dropdown && (
                                        <div className="absolute left-1/2 top-full z-50 -translate-x-1/2 pt-3">
                                            <div
                                                className={`flex overflow-hidden rounded-3xl border border-white/85 bg-white/95 p-2 shadow-[0_20px_50px_rgba(15,23,42,0.16),inset_0_1px_0_rgba(255,255,255,1)] backdrop-blur-2xl ${hasLevel2 ? "w-[580px]" : "w-[310px]"
                                                    }`}
                                            >
                                                <div className={`space-y-1 ${hasLevel2 ? "w-[265px] pr-2" : "w-full"}`}>
                                                    {item.dropdown.map((subItem, idx) => {
                                                        const isSubSelected = idx === activeSubIndex;
                                                        const isExternal =
                                                            subItem.href.startsWith("http") ||
                                                            subItem.href.startsWith("tel:");

                                                        return (
                                                            <Link
                                                                key={subItem.label}
                                                                href={subItem.href}
                                                                target={subItem.href.startsWith("http") ? "_blank" : undefined}
                                                                rel={subItem.href.startsWith("http") ? "noopener noreferrer" : undefined}
                                                                onMouseEnter={() => setActiveSubIndex(idx)}
                                                                onClick={() => setOpenMenuHref(null)}
                                                                className={`flex items-center justify-between rounded-2xl px-3.5 py-2.5 transition-all ${isSubSelected
                                                                    ? "bg-[#1e3a8a]/8 text-[#1e3a8a]"
                                                                    : "text-slate-700 hover:bg-slate-100/70"
                                                                    }`}
                                                            >
                                                                <div>
                                                                    <div className="text-[13px] font-bold leading-snug text-[#1e3a8a]">
                                                                        {subItem.label}
                                                                    </div>
                                                                    <div className="text-[11px] leading-tight text-slate-400">
                                                                        {subItem.desc}
                                                                    </div>
                                                                </div>

                                                                {subItem.children && subItem.children.length > 0 && (
                                                                    <svg
                                                                        className={`h-3.5 w-3.5 shrink-0 transition-transform ${isSubSelected
                                                                            ? "translate-x-0.5 text-[#0070f3]"
                                                                            : "text-slate-300"
                                                                            }`}
                                                                        fill="none"
                                                                        stroke="currentColor"
                                                                        viewBox="0 0 24 24"
                                                                    >
                                                                        <path
                                                                            strokeLinecap="round"
                                                                            strokeLinejoin="round"
                                                                            strokeWidth={2.4}
                                                                            d="M9 5l7 7-7 7"
                                                                        />
                                                                    </svg>
                                                                )}
                                                            </Link>
                                                        );
                                                    })}
                                                </div>

                                                {hasLevel2 && activeLevel1?.children && (
                                                    <div className="flex-1 rounded-2xl border border-slate-100 bg-slate-50/80 p-2.5">
                                                        <div className="mb-1.5 px-2.5 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                                                            {activeLevel1.label}
                                                        </div>
                                                        <div className="space-y-1">
                                                            {activeLevel1.children.map((lvl2) => (
                                                                <Link
                                                                    key={lvl2.label}
                                                                    href={lvl2.href}
                                                                    onClick={() => setOpenMenuHref(null)}
                                                                    className="block rounded-xl px-2.5 py-2 transition-colors hover:bg-white hover:shadow-xs"
                                                                >
                                                                    <div className="text-xs font-bold text-[#1e3a8a]">
                                                                        {lvl2.label}
                                                                    </div>
                                                                    {lvl2.desc && (
                                                                        <div className="text-[11px] text-slate-400">
                                                                            {lvl2.desc}
                                                                        </div>
                                                                    )}
                                                                </Link>
                                                            ))}
                                                        </div>
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                    )}
                                </div>
                            );
                        })}
                    </nav>
                    {/* Правая группа действий: Глобальный поиск по сайту + Консультация */}
                    <div className="flex items-center gap-2">
                        <button
                            type="button"
                            onClick={() => setIsSearchOpen(true)}
                            aria-label="Глобальный поиск по сайту"
                            title="Поиск по всему сайту (⌘K)"
                            className="flex h-11 items-center gap-2 rounded-full border border-slate-200/90 bg-slate-50/90 px-3.5 text-xs font-semibold text-slate-500 shadow-xs transition-all hover:border-[#0070f3]/40 hover:bg-white hover:text-[#1e3a8a] active:scale-95"
                        >
                            <svg className="h-4 w-4 text-[#0070f3]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2.3}
                                    d="M21 21l-4.35-4.35M17 11A6 6 0 115 11a6 6 0 0112 0z"
                                />
                            </svg>
                            <span className="hidden lg:inline">Поиск</span>
                            <kbd className="hidden rounded border border-slate-200 bg-white px-1.5 py-0.5 text-[10px] font-bold text-slate-400 xl:inline">
                                ⌘K
                            </kbd>
                        </button>

                        <button
                            type="button"
                            onClick={() => setIsModalOpen(true)}
                            className="relative inline-flex h-11 items-center justify-center rounded-full bg-[#1e3a8a] px-5 text-xs font-bold leading-none text-white shadow-sm transition-all hover:bg-[#172554] active:scale-[0.98] lg:px-6 lg:text-sm"
                        >
                            <span
                                aria-hidden="true"
                                className="pointer-events-none absolute -inset-1 animate-ping rounded-full bg-[#0070f3]/25 blur-[6px] [animation-duration:3s]"
                            />
                            <span className="relative z-10 whitespace-nowrap">Консультация</span>
                        </button>
                    </div>
                </div>
            </header>

            <div className="hidden h-28 md:block" aria-hidden="true" />

            <HeaderSearchModal
                isOpen={isSearchOpen}
                onClose={() => setIsSearchOpen(false)}
            />

            <ConsultationModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
            />
        </>
    );
}
