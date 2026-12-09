"use client";

import { useState, useMemo, useEffect } from "react";
import Link from "next/link";

export interface GlobalSearchEntry {
    id: string;
    kind: "service" | "article";
    badge: string;
    title: string;
    description: string;
    href: string;
}

interface GlobalSiteSearchProps {
    entries: GlobalSearchEntry[];
}

const QUICK_SEARCH_TAGS = [
    "НДС на УСН",
    "115-ФЗ",
    "Wildberries",
    "Восстановление учёта",
    "Сдача отчётности",
    "Акция",
    "Самозанятые",
];

const TYPEWRITER_EXAMPLES = [
    "получить консультацию",
    "экспресс-аудит",
    "налоги и оптимизация УСН",
    "учёт продаж на Wildberries и Ozon",
    "разблокировка счёта по 115-ФЗ",
    "восстановление базы 1С",
    "скидка 30% на первый месяц",
];

export function GlobalSiteSearch({ entries }: GlobalSiteSearchProps) {
    const [query, setQuery] = useState("");
    const [isFocused, setIsFocused] = useState(false);
    const [phraseIdx, setPhraseIdx] = useState(0);
    const [typed, setTyped] = useState("");
    const [deleting, setDeleting] = useState(false);

    useEffect(() => {
        if (query || isFocused) return;

        const current =
            TYPEWRITER_EXAMPLES[phraseIdx % TYPEWRITER_EXAMPLES.length] ?? "";
        let timer: ReturnType<typeof setTimeout>;

        if (!deleting && typed.length < current.length) {
            timer = setTimeout(() => {
                setTyped(current.slice(0, typed.length + 1));
            }, 75);
        } else if (!deleting && typed.length === current.length) {
            timer = setTimeout(() => setDeleting(true), 1500);
        } else if (deleting && typed.length > 0) {
            timer = setTimeout(() => {
                setTyped(current.slice(0, typed.length - 1));
            }, 40);
        } else if (deleting && typed.length === 0) {
            setDeleting(false);
            setPhraseIdx((prev) => (prev + 1) % TYPEWRITER_EXAMPLES.length);
        }

        return () => clearTimeout(timer);
    }, [query, isFocused, phraseIdx, typed, deleting]);

    const trimmed = query.trim().toLowerCase();

    const matchedEntries = useMemo(() => {
        if (!trimmed) return [];
        const words = trimmed.split(/\s+/).filter(Boolean);

        return entries
            .filter((item) => {
                const text =
                    `${item.title} ${item.description} ${item.badge}`.toLowerCase();
                return words.every((w) => text.includes(w));
            })
            .slice(0, 9);
    }, [entries, trimmed]);
    const placeholderText = isFocused
        ? "Введите любой вопрос, услугу или статью..."
        : ` ${typed}|`;

    return (
        <div className="mx-auto w-full max-w-3xl">
            <div className="relative flex items-center">
                <span className="pointer-events-none absolute left-5 text-[#0070f3]">
                    <svg
                        className="h-5 w-5"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2.3}
                            d="M21 21l-4.35-4.35M17 11A6 6 0 115 11a6 6 0 0112 0z"
                        />
                    </svg>
                </span>

                <input
                    type="search"
                    value={query}
                    onFocus={() => setIsFocused(true)}
                    onBlur={() => setIsFocused(false)}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder={placeholderText}
                    aria-label="Глобальный поиск по услугам, новостям и статьям"
                    className="h-14 w-full rounded-full border border-slate-200/90 bg-white pl-13 pr-12 text-base font-medium text-[#0f172a] shadow-[0_10px_30px_rgba(15,23,42,0.06)] transition-all placeholder:text-slate-400 focus:border-[#0070f3] focus:outline-none focus:ring-4 focus:ring-[#0070f3]/12 sm:h-15 sm:text-sm"
                />

                {query && (
                    <button
                        type="button"
                        onClick={() => setQuery("")}
                        aria-label="Очистить поиск"
                        className="absolute right-4 flex h-8 w-8 items-center justify-center rounded-full bg-slate-100 text-slate-500 transition-colors hover:bg-slate-200 hover:text-[#1e3a8a]"
                    >
                        ✕
                    </button>
                )}
            </div>

            <div className="mt-3.5 flex flex-wrap items-center justify-center gap-2">
                <span className="text-xs font-semibold text-slate-400">
                    Популярные запросы:
                </span>
                {QUICK_SEARCH_TAGS.map((tag) => {
                    const active = trimmed === tag.toLowerCase();
                    return (
                        <button
                            key={tag}
                            type="button"
                            onClick={() => setQuery(active ? "" : tag)}
                            className={`rounded-full px-3 py-1 text-xs font-bold transition-all ${
                                active
                                    ? "bg-[#1e3a8a] text-white shadow-xs"
                                    : "border border-slate-200/80 bg-white/90 text-slate-600 hover:border-[#0070f3]/40 hover:text-[#0070f3]"
                            }`}
                        >
                            {tag}
                        </button>
                    );
                })}
            </div>
            {trimmed && (
                <div className="mt-6 rounded-3xl border border-slate-200/90 bg-white p-6 text-left shadow-lg sm:p-8">
                    <div className="mb-5 flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-4">
                        <div className="text-base font-black text-[#1e3a8a] sm:text-lg">
                            Результаты поиска по всему сайту: «{query.trim()}»
                        </div>
                        <span className="rounded-full bg-[#0070f3]/10 px-3 py-1 text-xs font-bold text-[#0070f3]">
                            Найдено: {matchedEntries.length}
                        </span>
                    </div>

                    {matchedEntries.length === 0 ? (
                        <div className="py-6 text-center">
                            <p className="mb-4 text-sm text-slate-600">
                                По вашему запросу точных совпадений не найдено. Опишите задачу — эксперт подберёт решение бесплатно.
                            </p>
                            <div className="flex flex-wrap justify-center gap-3">
                                <button
                                    type="button"
                                    onClick={() => setQuery("")}
                                    className="rounded-xl border border-slate-200 bg-slate-50 px-5 py-2.5 text-xs font-bold text-[#1e3a8a]"
                                >
                                    Очистить поиск
                                </button>
                                <Link
                                    href="/consultation"
                                    className="rounded-xl bg-[#1e3a8a] px-5 py-2.5 text-xs font-bold text-white"
                                >
                                    Задать вопрос эксперту
                                </Link>
                            </div>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                            {matchedEntries.map((item) => (
                                <Link
                                    key={item.id}
                                    href={item.href}
                                    className="group flex flex-col justify-between rounded-2xl border border-slate-200/70 bg-slate-50/50 p-4 transition-all hover:border-[#0070f3]/40 hover:bg-white hover:shadow-md"
                                >
                                    <div>
                                        <div className="mb-2 flex items-center justify-between gap-2">
                                            <span className="rounded-full bg-[#1e3a8a]/8 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#1e3a8a]">
                                                {item.badge}
                                            </span>
                                            <span className="text-[10px] font-bold text-slate-400">
                                                {item.kind === "service"
                                                    ? "Услуга"
                                                    : "Статья"}
                                            </span>
                                        </div>
                                        <h3 className="mb-1.5 text-sm font-bold leading-snug text-[#1e3a8a] group-hover:text-[#0070f3]">
                                            {item.title}
                                        </h3>
                                        <p className="line-clamp-2 text-xs leading-snug text-slate-600">
                                            {item.description}
                                        </p>
                                    </div>
                                    <span className="mt-3 text-xs font-bold text-[#0070f3]">
                                        Перейти ➔
                                    </span>
                                </Link>
                            ))}
                        </div>
                    )}
                </div>
            )}
        </div>
    );
}
