"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

export interface PackageServiceItem {
    id: string;
    categorySlug: string;
    slug: string;
    title: string;
}

interface ServicePackageCardProps {
    badge: string;
    title: string;
    subtitle: string;
    desc: string;
    highlight?: boolean;
    inheritedNote?: string | null;
    items: PackageServiceItem[];
    listLabel?: string;
    buttonLabel: string;
    buttonHref?: string;
    collapseSignal?: number;
}

export function ServicePackageCard({
    badge,
    title,
    subtitle,
    desc,
    highlight = false,
    inheritedNote = null,
    items,
    listLabel,
    buttonLabel,
    buttonHref = "/consultation",
    collapseSignal = 0,
}: ServicePackageCardProps) {
    const [isOpen, setIsOpen] = useState(false);

    // Автоматически сворачиваем аккордеон при поступлении сигнала перелистывания
    useEffect(() => {
        if (collapseSignal > 0) {
            setIsOpen(false);
        }
    }, [collapseSignal]);

    return (
        <div className="flex h-full flex-col justify-between rounded-3xl border border-slate-200/80 bg-white p-7 shadow-sm transition-all duration-300 hover:shadow-md sm:p-8">
            {/* Верхний блок с фиксированными зонами для строгого выравнивания в ряд */}
            <div>
                {/* 1. Бейдж */}
                <div className="mb-4 flex items-center justify-between gap-2">
                    <span
                        className={`rounded-full px-3 py-1 text-[10px] font-bold uppercase tracking-wider ${
                            highlight
                                ? "bg-[#1e3a8a] text-white"
                                : "bg-slate-100 text-slate-700"
                        }`}
                    >
                        {badge}
                    </span>
                </div>

                {/* 2. Заголовок */}
                <h3 className="mb-2 text-2xl font-black leading-[1.12] tracking-tight text-[#1e3a8a] lg:min-h-[3.6rem]">
                    {title}
                </h3>

                {/* 3. Подзаголовок */}
                <p className="mb-4 text-xs font-bold uppercase leading-tight tracking-wider text-[#0070f3] lg:min-h-[2rem]">
                    {subtitle}
                </p>

                {/* 4. Описание */}
                <p className="mb-5 text-sm leading-[1.35] text-slate-600 lg:min-h-[4.8rem]">
                    {desc}
                </p>
            </div>

            {/* Нижний блок: аккордеон, кнопка действия и подпись о включённых услугах */}
            <div className="mt-auto">
                <div className="mb-3 border-t border-slate-100 pt-3">
                    <button
                        type="button"
                        onClick={() => setIsOpen((prev) => !prev)}
                        aria-expanded={isOpen}
                        className="flex w-full items-center justify-between rounded-xl bg-slate-50 px-4 py-3 text-left text-xs font-bold uppercase tracking-wider text-[#1e3a8a] transition-colors hover:bg-slate-100"
                    >
                        <span>{listLabel ?? "Услуги пакета"}</span>
                        <span
                            className={`ml-2 text-sm text-[#0070f3] transition-transform duration-200 ${
                                isOpen ? "rotate-180" : ""
                            }`}
                        >
                            ▾
                        </span>
                    </button>

                    {isOpen && (
                        <ul className="mt-3 space-y-2 pb-1 pl-1">
                            {items.map((service) => (
                                <li
                                    key={service.id}
                                    className="flex items-start gap-2.5 text-sm"
                                >
                                    <span className="mt-0.5 shrink-0 font-bold text-[#0070f3]">
                                        ✓
                                    </span>
                                    <Link
                                        href={`/services/${service.categorySlug}/${service.slug}`}
                                        className="leading-snug text-[#0f172a] underline decoration-slate-300 transition-colors hover:text-[#0070f3] hover:decoration-[#0070f3]"
                                    >
                                        {service.title}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    )}
                </div>

                {/* Кнопка действия */}
                <Link
                    href={buttonHref}
                    className={`block w-full rounded-xl py-3.5 text-center text-sm font-bold transition-all duration-200 ${
                        highlight
                            ? "bg-[#1e3a8a] text-white shadow-md hover:bg-[#172554]"
                            : "bg-slate-100 text-[#1e3a8a] hover:bg-[#1e3a8a] hover:text-white"
                    }`}
                >
                    {buttonLabel}
                </Link>

                {/* Подпись под кнопкой действия */}
                <div className="mt-2.5 flex items-center justify-center text-center lg:min-h-[1.25rem]">
                    {inheritedNote && (
                        <p className="text-xs font-semibold leading-tight text-slate-500">
                            {inheritedNote}
                        </p>
                    )}
                </div>
            </div>
        </div>
    );
}
