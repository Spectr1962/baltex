"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV_ITEMS = [
    {
        href: "/",
        label: "Главная",
        subtitle: "Обзор агентства и гарантии",
    },
    {
        href: "/services",
        label: "Услуги",
        subtitle: "Пакеты и отраслевые решения",
    },
    {
        href: "/consultation",
        label: "Консультация",
        subtitle: "Экспресс-разбор с экспертом",
    },
    {
        href: "/blog",
        label: "Блог",
        subtitle: "Аналитика, налоги и право",
    },
    {
        href: "/contacts",
        label: "Контакты",
        subtitle: "Связь и реквизиты ООО «БАЛТЭКС»",
    },
];

export function MobileBottomNav() {
    const pathname = usePathname();
    const [isOpen, setIsOpen] = useState(false);

    // Закрываем выпадающее меню при переходе на другую страницу
    useEffect(() => {
        setIsOpen(false);
    }, [pathname]);

    // Блокируем прокрутку фона, когда меню открыто
    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "";
        }
        return () => {
            document.body.style.overflow = "";
        };
    }, [isOpen]);

    const currentItem =
        NAV_ITEMS.find((item) =>
            item.href === "/" ? pathname === "/" : pathname.startsWith(item.href)
        ) ?? NAV_ITEMS[0];

    return (
        <div className="md:hidden">
            {/* Липкая верхняя навигационная полоса в стиле Apple HIG */}
            <div className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/85 backdrop-blur-xl">
                <button
                    type="button"
                    onClick={() => setIsOpen((prev) => !prev)}
                    aria-expanded={isOpen}
                    aria-label="Открыть навигацию по разделам"
                    className="flex h-12 w-full items-center justify-between px-5 text-left transition-colors active:bg-slate-100/70"
                >
                    <div className="flex items-center gap-2">
                        <span className="text-xs font-medium text-slate-400">Раздел:</span>
                        <span className="text-sm font-bold tracking-tight text-[#1e3a8a]">
                            {currentItem?.label ?? "Главная"}
                        </span>
                    </div>

                    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-slate-100/90 text-[#1e3a8a] transition-colors">
                        <svg
                            className={`h-4 w-4 transition-transform duration-300 ease-out ${isOpen ? "rotate-180" : ""
                                }`}
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2.2}
                                d="M19 9l-7 7-7-7"
                            />
                        </svg>
                    </span>
                </button>

                {/* Выпадающая шторка со списком разделов */}
                <div
                    className={`overflow-hidden border-t border-slate-100 bg-white/95 transition-all duration-300 ease-out ${isOpen ? "max-h-[420px] opacity-100" : "max-h-0 border-t-0 opacity-0"
                        }`}
                >
                    <nav aria-label="Разделы сайта" className="divide-y divide-slate-100 px-5 py-2">
                        {NAV_ITEMS.map((item) => {
                            const isActive =
                                item.href === "/"
                                    ? pathname === "/"
                                    : pathname.startsWith(item.href);

                            return (
                                <Link
                                    key={item.href}
                                    href={item.href}
                                    onClick={() => setIsOpen(false)}
                                    className="flex items-center justify-between py-3.5 transition-colors active:opacity-70"
                                >
                                    <div>
                                        <div
                                            className={`text-[15px] tracking-tight ${isActive
                                                    ? "font-bold text-[#0070f3]"
                                                    : "font-semibold text-[#1e3a8a]"
                                                }`}
                                        >
                                            {item.label}
                                        </div>
                                        <div className="text-xs text-slate-400">{item.subtitle}</div>
                                    </div>

                                    {isActive && (
                                        <svg
                                            className="h-4 w-4 shrink-0 text-[#0070f3]"
                                            fill="none"
                                            stroke="currentColor"
                                            viewBox="0 0 24 24"
                                        >
                                            <path
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                strokeWidth={2.4}
                                                d="M5 13l4 4L19 7"
                                            />
                                        </svg>
                                    )}
                                </Link>
                            );
                        })}
                    </nav>
                </div>
            </div>

            {/* Полупрозрачное затемнение страницы под открытым меню */}
            {isOpen && (
                <div
                    onClick={() => setIsOpen(false)}
                    aria-hidden="true"
                    className="fixed inset-0 z-40 bg-slate-900/25 backdrop-blur-[2px] transition-opacity"
                />
            )}
        </div>
    );
}
