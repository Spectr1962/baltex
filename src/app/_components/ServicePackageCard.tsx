"use client";

import { useState } from "react";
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
    inheritedFrom?: string | null;
    inheritedBadgeTone?: "blue" | "emerald";
    items: PackageServiceItem[];
    listLabel?: string;
    buttonLabel: string;
    buttonHref?: string;
}

export function ServicePackageCard({
    badge,
    title,
    subtitle,
    desc,
    highlight = false,
    inheritedFrom = null,
    inheritedBadgeTone = "blue",
    items,
    listLabel,
    buttonLabel,
    buttonHref = "/consultation",
}: ServicePackageCardProps) {
    const [isOpen, setIsOpen] = useState(false);

    const inheritedClasses =
        inheritedBadgeTone === "emerald"
            ? "border-emerald-200 bg-emerald-50 text-emerald-900"
            : "border-blue-200 bg-blue-50 text-[#1e3a8a]";

    const defaultListTitle = inheritedFrom
        ? `Дополнительно добавляется (${items.length})`
        : `Что входит в пакет (${items.length})`;

    return (
        <div
            className={`flex h-full flex-col justify-between rounded-3xl bg-white p-7 sm:p-8 transition-all duration-300 ${
                highlight
                    ? "border-2 border-[#1e3a8a] shadow-lg shadow-[#1e3a8a]/10"
                    : "border border-slate-200/80 shadow-sm hover:shadow-md"
            }`}
        >
            <div>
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

                <h3 className="mb-1 text-2xl font-black tracking-tight text-[#1e3a8a]">
                    {title}
                </h3>
                <p className="mb-4 text-xs font-bold uppercase tracking-wider text-[#0070f3]">
                    {subtitle}
                </p>

                <p className="mb-5 text-sm leading-relaxed text-slate-600">
                    {desc}
                </p>

                {inheritedFrom && (
                    <div
                        className={`mb-4 flex items-center gap-2 rounded-xl border px-3.5 py-2.5 text-xs font-bold ${inheritedClasses}`}
                    >
                        <span>➕</span>
                        <span>{inheritedFrom}</span>
                    </div>
                )}

                <div className="mb-6 border-t border-slate-100 pt-4">
                    <button
                        type="button"
                        onClick={() => setIsOpen((prev) => !prev)}
                        aria-expanded={isOpen}
                        className="flex w-full items-center justify-between rounded-xl bg-slate-50 px-4 py-3 text-left text-xs font-bold uppercase tracking-wider text-[#1e3a8a] transition-colors hover:bg-slate-100"
                    >
                        <span>{listLabel ?? defaultListTitle}</span>
                        <span
                            className={`ml-2 text-sm text-[#0070f3] transition-transform duration-200 ${
                                isOpen ? "rotate-180" : ""
                            }`}
                        >
                            ▾
                        </span>
                    </button>

                    {isOpen && (
                        <ul className="mt-4 space-y-2.5 pl-1">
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
            </div>

            <div className="mt-auto">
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
            </div>
        </div>
    );
}
