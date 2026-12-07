"use client";

import { useState, useMemo, useEffect } from "react";
import Link from "next/link";
import {
    SERVICE_TASK_CATEGORIES,
    type UnifiedServiceCardItem,
} from "../(marketing)/services/_data/service-tasks";

interface ServicesSearchAndTasksProps {
    allUnifiedServices: UnifiedServiceCardItem[];
}

const QUICK_TAGS = [
    "НДС",
    "УСН",
    "115-ФЗ",
    "Восстановление",
    "Нулевая отчётность",
    "Самозанятые",
    "Себестоимость",
    "ЕНС",
];

const PLACEHOLDER_PHRASES = [
    "налоги",
    "ведение бухгалтерии",
    "нулевая отчётность",
    "восстановление учёта",
    "защита по 115-ФЗ",
    "оптимизация НДС",
];

export function ServicesSearchAndTasks({
    allUnifiedServices,
}: ServicesSearchAndTasksProps) {
    const [query, setQuery] = useState("");
    const [isFocused, setIsFocused] = useState(false);
    const [phraseIndex, setPhraseIndex] = useState(0);
    const [typedText, setTypedText] = useState("");
    const [isDeleting, setIsDeleting] = useState(false);

    useEffect(() => {
        if (query || isFocused) return;

        const currentPhrase =
            PLACEHOLDER_PHRASES[phraseIndex % PLACEHOLDER_PHRASES.length] ?? "";

        let timeout: ReturnType<typeof setTimeout>;

        if (!isDeleting && typedText.length < currentPhrase.length) {
            timeout = setTimeout(() => {
                setTypedText(currentPhrase.slice(0, typedText.length + 1));
            }, 85);
        } else if (!isDeleting && typedText.length === currentPhrase.length) {
            timeout = setTimeout(() => {
                setIsDeleting(true);
            }, 1500);
        } else if (isDeleting && typedText.length > 0) {
            timeout = setTimeout(() => {
                setTypedText(currentPhrase.slice(0, typedText.length - 1));
            }, 45);
        } else if (isDeleting && typedText.length === 0) {
            setIsDeleting(false);
            setPhraseIndex((prev) => (prev + 1) % PLACEHOLDER_PHRASES.length);
        }

        return () => clearTimeout(timeout);
    }, [query, isFocused, phraseIndex, typedText, isDeleting]);

    const trimmedQuery = query.trim().toLowerCase();

    const filteredServices = useMemo(() => {
        if (!trimmedQuery) return [];
        const words = trimmedQuery.split(/\s+/).filter(Boolean);

        return allUnifiedServices.filter((item) => {
            const haystack =
                `${item.title} ${item.description} ${item.badge} ${item.subCategory}`.toLowerCase();
            return words.every((w) => haystack.includes(w));
        });
    }, [allUnifiedServices, trimmedQuery]);
    const dynamicPlaceholder = isFocused
        ? "Введите запрос: например, НДС или восстановление..."
        : `Поиск: ${typedText}|`;

    return (
        <section className="mb-20">
            <div className="mx-auto mb-10 max-w-3xl">
                <div className="relative flex items-center">
                    <span className="pointer-events-none absolute left-5 text-slate-400">
                        <svg
                            className="h-5 w-5"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2.2}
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
                        placeholder={dynamicPlaceholder}
                        aria-label="Поиск по услугам"
                        className="h-14 w-full rounded-full border border-slate-200/90 bg-white pl-13 pr-12 text-base font-medium text-[#0f172a] shadow-sm transition-all placeholder:text-slate-400 focus:border-[#0070f3] focus:outline-none focus:ring-4 focus:ring-[#0070f3]/10 sm:text-sm"
                    />

                    {query && (
                        <button
                            type="button"
                            onClick={() => setQuery("")}
                            aria-label="Очистить поиск"
                            className="absolute right-4 flex h-8 w-8 items-center justify-center rounded-full bg-slate-100 text-slate-500 transition-colors hover:bg-slate-200 hover:text-[#1e3a8a]"
                        >
                            <svg
                                className="h-4 w-4"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2.4}
                                    d="M6 18L18 6M6 6l12 12"
                                />
                            </svg>
                        </button>
                    )}
                </div>

                <div className="mt-3.5 flex flex-wrap items-center justify-center gap-2">
                    <span className="text-xs font-semibold text-slate-400">
                        Часто ищут:
                    </span>
                    {QUICK_TAGS.map((tag) => {
                        const isSelected = trimmedQuery === tag.toLowerCase();
                        return (
                            <button
                                key={tag}
                                type="button"
                                onClick={() => setQuery(isSelected ? "" : tag)}
                                className={`rounded-full px-3 py-1 text-xs font-bold transition-all ${isSelected
                                        ? "bg-[#1e3a8a] text-white shadow-xs"
                                        : "border border-slate-200/80 bg-white text-slate-600 hover:border-[#0070f3]/40 hover:text-[#0070f3]"
                                    }`}
                            >
                                {tag}
                            </button>
                        );
                    })}
                </div>
            </div>
            {trimmedQuery ? (
                <div className="rounded-3xl border border-slate-200/80 bg-white p-6 shadow-sm sm:p-8">
                    <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
                        <h2 className="text-lg font-black text-[#1e3a8a] sm:text-xl">
                            Результаты поиска по запросу «{query.trim()}»
                        </h2>
                        <span className="rounded-full bg-[#0070f3]/10 px-3 py-1 text-xs font-bold text-[#0070f3]">
                            Найдено: {filteredServices.length}
                        </span>
                    </div>

                    {filteredServices.length === 0 ? (
                        <div className="py-10 text-center">
                            <p className="mb-4 text-sm font-medium leading-snug text-slate-600">
                                По вашему запросу точных совпадений не найдено. Попробуйте изменить формулировку или опишите задачу на бесплатной консультации.
                            </p>
                            <div className="flex flex-wrap justify-center gap-3">
                                <button
                                    type="button"
                                    onClick={() => setQuery("")}
                                    className="rounded-xl border border-slate-200 bg-slate-50 px-5 py-2.5 text-xs font-bold text-[#1e3a8a] hover:bg-slate-100"
                                >
                                    Сбросить поиск
                                </button>
                                <Link
                                    href="/consultation"
                                    className="rounded-xl bg-[#1e3a8a] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#172554]"
                                >
                                    Задать вопрос эксперту
                                </Link>
                            </div>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                            {filteredServices.map((service) => (
                                <Link
                                    key={service.id}
                                    href={service.href}
                                    className="group flex flex-col justify-between rounded-2xl border border-slate-200/70 bg-slate-50/50 p-5 transition-all hover:border-[#0070f3]/40 hover:bg-white hover:shadow-md"
                                >
                                    <div>
                                        <span className="mb-2 inline-block rounded-full bg-[#1e3a8a]/8 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#1e3a8a]">
                                            {service.badge}
                                        </span>
                                        <h3 className="mb-2 text-base font-bold leading-snug text-[#1e3a8a] transition-colors group-hover:text-[#0070f3]">
                                            {service.title}
                                        </h3>
                                        <p className="line-clamp-3 text-xs leading-snug text-slate-600">
                                            {service.description}
                                        </p>
                                    </div>
                                    <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-[#0070f3]">
                                        Подробнее об услуге ➔
                                    </span>
                                </Link>
                            ))}
                        </div>
                    )}
                </div>
            ) : (
                <div>
                    <div className="mb-6 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
                        <div>
                            <span className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#0070f3]">
                                Базовые бизнес-разделы
                            </span>
                            <h2 className="text-2xl font-black tracking-tight text-[#1e3a8a] sm:text-3xl">
                                Выберите задачу, которую нужно решить
                            </h2>
                        </div>
                        <span className="text-xs font-medium text-slate-500">
                            Или перейдите к углублённым отраслевым пакетам ниже ↓
                        </span>
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                        {SERVICE_TASK_CATEGORIES.map((task) => {
                            const count = allUnifiedServices.filter((s) =>
                                s.taskSlugs.includes(task.slug)
                            ).length;

                            return (
                                <Link
                                    key={task.slug}
                                    href={`/services/${task.slug}`}
                                    className="group flex flex-col justify-between rounded-3xl border border-slate-200/80 bg-white p-6 shadow-sm transition-all duration-200 hover:border-[#0070f3]/40 hover:shadow-md"
                                >
                                    <div>
                                        <div className="mb-3 flex items-center justify-between gap-2">
                                            <span className="rounded-full bg-[#1e3a8a]/8 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-[#1e3a8a]">
                                                {task.badge}
                                            </span>
                                            <span className="text-xs font-bold text-slate-400">
                                                {count} усл.
                                            </span>
                                        </div>

                                        <h3 className="mb-2 text-lg font-black leading-snug text-[#1e3a8a] transition-colors group-hover:text-[#0070f3]">
                                            {task.title}
                                        </h3>

                                        <p className="mb-4 text-xs leading-snug text-slate-600">
                                            {task.description}
                                        </p>
                                    </div>

                                    <div>
                                        <p className="mb-3 text-[11px] italic leading-snug text-slate-400">
                                            «{task.problemHint}»
                                        </p>
                                        <span className="inline-flex items-center gap-1 text-xs font-bold text-[#0070f3]">
                                            Открыть раздел ➔
                                        </span>
                                    </div>
                                </Link>
                            );
                        })}
                    </div>
                </div>
            )}
        </section>
    );
}
