"use client";

import { useMemo } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { api } from "~/trpc/react";

const ROUTE_LABELS: Record<string, string> = {
    services: "Услуги",
    taxes: "Налоги и оптимизация",
    accounting: "Ведение бухгалтерии",
    reporting: "Сдача отчётности",
    recovery: "Восстановление учёта",
    payroll: "Кадры и зарплата",
    compliance: "Защита и 115-ФЗ",
    marketplaces: "Продавцы на маркетплейсах",
    manufacturing: "Производственные компании",
    infobusiness: "Инфобизнес и онлайн-школы",
    startups: "Стартапы и IT-проекты",
    "vosstanovlenie-buhgalterskogo-ucheta":
        "Восстановление бухгалтерского и налогового учёта с нуля",
    "sverka-ens-i-otvet-na-trebovaniya-fns":
        "Сверка с ЕНС и подготовка ответов на требования ФНС",
    "sdacha-nulevoy-otchetnosti-ip-ooo":
        "Подготовка и сдача нулевой отчётности для ИП и ООО",
    "podgotovka-i-sdacha-kvartalnoy-otchetnosti":
        "Подготовка и сдача квартальной и годовой отчётности",
    "vybor-i-smena-sistemy-nalogooblozheniya":
        "Выбор и безопасная смена системы налогообложения",
    "kompleksnoe-buhgalterskoe-soprovozhdenie":
        "Комплексное ведение бухгалтерии ИП и ООО под ключ",
    consultation: "Консультация",
    blog: "Блог и аналитика",
    contacts: "Контакты",
    privacy: "Политика конфиденциальности",
    "personal-data": "Правила обработки персональных данных",
};

interface BreadcrumbsProps {
    currentTitle?: string;
}
export function Breadcrumbs({ currentTitle }: BreadcrumbsProps) {
    const pathname = usePathname();

    const isServiceDetail =
        Boolean(pathname?.startsWith("/services/")) &&
        (pathname?.split("/").filter(Boolean).length ?? 0) >= 3;
    const isBlogDetail =
        Boolean(pathname?.startsWith("/blog/")) &&
        (pathname?.split("/").filter(Boolean).length ?? 0) >= 2;

    const { data: dbServices = [] } = api.services.getAll.useQuery(undefined, {
        enabled: isServiceDetail,
        staleTime: 60_000,
    });

    const { data: dbPosts = [] } = api.blog.getAll.useQuery(undefined, {
        enabled: isBlogDetail,
        staleTime: 60_000,
    });

    const dynamicSlugMap = useMemo(() => {
        const map: Record<string, string> = {};
        for (const s of dbServices) {
            map[s.slug] = s.title;
        }
        for (const p of dbPosts) {
            map[p.slug] = p.title;
        }
        return map;
    }, [dbServices, dbPosts]);

    if (!pathname || pathname === "/") {
        return null;
    }

    const rawSegments = pathname.split("/").filter(Boolean);

    const visibleSegments = rawSegments
        .map((segment, index) => ({
            segment,
            href: "/" + rawSegments.slice(0, index + 1).join("/"),
        }))
        .filter((item) => item.segment !== "tasks");

    const crumbs = visibleSegments.map((item, index) => {
        const isLast = index === visibleSegments.length - 1;
        let label = ROUTE_LABELS[item.segment] ?? dynamicSlugMap[item.segment];
        if (!label) {
            if (isLast && currentTitle) {
                label = currentTitle;
            } else {
                label = decodeURIComponent(item.segment).replace(/-/g, " ");
            }
        }
        return { href: item.href, label, isLast };
    });

    const allItems = [{ href: "/", label: "Главная", isLast: false }, ...crumbs];
    const parentItem = allItems[allItems.length - 2] ?? allItems[0]!;
    return (
        <div className="w-full pt-4 pb-2 sm:pt-6">
            <div className="container mx-auto max-w-6xl px-6">
                {/* Мобильная версия */}
                <div className="sm:hidden">
                    <Link
                        href={parentItem.href}
                        className="inline-flex items-center gap-1 text-xs font-bold text-[#0070f3] transition-opacity active:opacity-70"
                    >
                        <svg
                            className="h-3.5 w-3.5 shrink-0"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2.5}
                                d="M15 19l-7-7 7-7"
                            />
                        </svg>
                        <span className="max-w-[280px] truncate">{parentItem.label}</span>
                    </Link>
                </div>

                {/* Десктопная версия */}
                <nav
                    aria-label="Хлебные крошки"
                    className="hidden flex-wrap items-center gap-2 text-xs font-semibold text-slate-400 sm:flex"
                >
                    {allItems.map((item, idx) => (
                        <div key={item.href} className="flex items-center gap-2">
                            {idx > 0 && <span className="text-slate-300">/</span>}
                            {item.isLast ? (
                                <span className="max-w-[420px] truncate font-bold text-[#1e3a8a]">
                                    {item.label}
                                </span>
                            ) : (
                                <Link
                                    href={item.href}
                                    className="transition-colors hover:text-[#0070f3]"
                                >
                                    {item.label}
                                </Link>
                            )}
                        </div>
                    ))}
                </nav>
            </div>
        </div>
    );
}
