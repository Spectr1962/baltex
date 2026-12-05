"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const ROUTE_LABELS: Record<string, string> = {
    services: "Услуги",
    marketplaces: "Продавцы на маркетплейсах",
    manufacturing: "Производственные компании",
    infobusiness: "Инфобизнес и онлайн-школы",
    startups: "Стартапы и IT-проекты",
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

    // На главной странице хлебные крошки не показываем
    if (!pathname || pathname === "/") {
        return null;
    }

    const segments = pathname.split("/").filter(Boolean);

    const crumbs = segments.map((segment, index) => {
        const href = "/" + segments.slice(0, index + 1).join("/");
        const isLast = index === segments.length - 1;

        let label = ROUTE_LABELS[segment];
        if (!label) {
            if (isLast && currentTitle) {
                label = currentTitle;
            } else {
                label = decodeURIComponent(segment).replace(/-/g, " ");
            }
        }

        return { href, label, isLast };
    });

    const allItems = [{ href: "/", label: "Главная", isLast: false }, ...crumbs];
    const parentItem = allItems[allItems.length - 2] ?? allItems[0]!;

    return (
        <div className="w-full pt-4 pb-2 sm:pt-6">
            <div className="container mx-auto max-w-6xl px-6">
                {/* Мобильная версия: компактная кнопка возврата на уровень выше (стиль iOS) */}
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
                        <span className="truncate max-w-[280px]">{parentItem.label}</span>
                    </Link>
                </div>

                {/* Десктопная версия: полная аккуратная цепочка */}
                <nav
                    aria-label="Хлебные крошки"
                    className="hidden sm:flex flex-wrap items-center gap-2 text-xs font-semibold text-slate-400"
                >
                    {allItems.map((item, idx) => (
                        <div key={item.href} className="flex items-center gap-2">
                            {idx > 0 && <span className="text-slate-300">/</span>}
                            {item.isLast ? (
                                <span className="max-w-[340px] truncate font-bold text-[#1e3a8a]">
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
