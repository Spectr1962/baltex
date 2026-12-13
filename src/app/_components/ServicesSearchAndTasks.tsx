"use client";

import { useState, useMemo, useEffect } from "react";
import Link from "next/link";
import {
    SERVICE_TASK_CATEGORIES,
    type UnifiedServiceCardItem,
} from "../(marketing)/services/_data/service-tasks";
import { ConsultationModal } from "./ConsultationModal";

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
    const [isQuestionModalOpen, setIsQuestionModalOpen] = useState(false);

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
        <>
            <section className="mb-14 sm:mb-16">
                <div className="mx-auto mb-8 max-w-3xl sm:mb-10">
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
                            className="h-14 w-full rounded-full border border-white/95 bg-white/90 pl-13 pr-12 text-[16px] font-medium text-[#0f172a] shadow-[0_12px_32px_rgba(30,58,138,0.07),inset_0_1px_0_rgba(255,255,255,1)] backdrop-blur-2xl transition-all placeholder:text-slate-400 focus:border-[#0070f3] focus:bg-white focus:outline-none focus:ring-4 focus:ring-[#0070f3]/12 sm:text-sm"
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

                    <div className="mt-3 flex flex-wrap items-center justify-center gap-1.5 sm:gap-2">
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
                                        : "border border-white/90 bg-white/80 text-slate-600 shadow-2xs backdrop-blur-xl hover:border-[#0070f3]/45 hover:bg-white hover:text-[#0070f3]"
                                        }`}
                                >
                                    {tag}
                                </button>
                            );
                        })}
                    </div>
                </div>

                {trimmedQuery ? (
                    <div className="rounded-[28px] border border-white/95 bg-white/85 p-5 shadow-[0_18px_45px_rgba(30,58,138,0.07),inset_0_1px_0_rgba(255,255,255,1)] backdrop-blur-2xl sm:p-7">
                        <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-slate-200/70 pb-3.5">
                            <h2 className="text-lg font-black leading-[1.15] text-[#1e3a8a] sm:text-xl">
                                Результаты поиска по запросу «{query.trim()}»
                            </h2>
                            <span className="rounded-full bg-[#0070f3]/10 px-3 py-1 text-xs font-bold text-[#0070f3]">
                                Найдено: {filteredServices.length}
                            </span>
                        </div>

                        {filteredServices.length === 0 ? (
                            <div className="py-8 text-center">
                                <p className="mx-auto mb-4 max-w-md text-xs font-medium leading-[1.3] text-slate-600 sm:text-sm">
                                    По вашему запросу точных совпадений не найдено. Попробуйте изменить формулировку или опишите задачу напрямую эксперту.
                                </p>
                                <div className="flex flex-wrap justify-center gap-2.5">
                                    <button
                                        type="button"
                                        onClick={() => setQuery("")}
                                        className="inline-flex h-10 items-center justify-center rounded-full border border-slate-200 bg-white px-5 text-xs font-bold text-[#1e3a8a] transition-colors hover:bg-slate-50"
                                    >
                                        Сбросить поиск
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setIsQuestionModalOpen(true)}
                                        className="inline-flex h-10 items-center justify-center rounded-full bg-[#1e3a8a] px-5 text-xs font-bold text-white shadow-sm transition-all hover:bg-[#0070f3]"
                                    >
                                        Задать вопрос эксперту
                                    </button>
                                </div>
                            </div>
                        ) : (
                            <div className="grid grid-cols-1 gap-3.5 md:grid-cols-2 lg:grid-cols-3">
                                {filteredServices.map((service) => (
                                    <Link
                                        key={service.id}
                                        href={service.href}
                                        className="group flex flex-col justify-between rounded-[24px] border border-slate-200/75 bg-white/95 p-4 shadow-[0_4px_14px_rgba(30,58,138,0.03)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0070f3]/45 hover:shadow-[0_12px_26px_rgba(0,112,243,0.09)] sm:p-5"
                                    >
                                        <div>
                                            <span className="mb-1.5 inline-block rounded-full bg-[#1e3a8a]/8 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#1e3a8a]">
                                                {service.badge}
                                            </span>
                                            <h3 className="mb-1.5 text-sm font-black leading-[1.16] text-[#1e3a8a] transition-colors group-hover:text-[#0070f3] sm:text-base">
                                                {service.title}
                                            </h3>
                                            <p className="line-clamp-3 text-xs leading-[1.24] text-slate-600">
                                                {service.description}
                                            </p>
                                        </div>
                                        <span className="mt-3.5 inline-flex items-center gap-1 text-xs font-bold text-[#0070f3] transition-transform group-hover:translate-x-0.5">
                                            Подробнее об услуге ➔
                                        </span>
                                    </Link>
                                ))}
                            </div>
                        )}
                    </div>
                ) : (

                    <div>
                        <div className="mb-5 flex flex-col justify-between gap-1.5 border-b border-slate-200/70 pb-3.5 sm:flex-row sm:items-end">
                            <div>
                                <span className="mb-1 block text-xs font-bold uppercase tracking-wider text-[#0070f3]">
                                    Базовые бизнес-разделы
                                </span>
                                <h2 className="text-2xl font-black leading-[1.1] tracking-tight text-[#1e3a8a] sm:text-3xl">
                                    Выберите задачу, которую нужно решить
                                </h2>
                            </div>
                            <span className="text-xs font-medium leading-tight text-slate-500">
                                Или перейдите к углублённым отраслевым пакетам ниже ↓
                            </span>
                        </div>

                        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-4">
                            {SERVICE_TASK_CATEGORIES.map((task) => {
                                const count = allUnifiedServices.filter((s) =>
                                    s.taskSlugs.includes(task.slug)
                                ).length;
                                return (
                                    <Link
                                        key={task.slug}
                                        href={`/services/${task.slug}`}
                                        className="group flex flex-col justify-between rounded-[26px] border border-white/95 bg-white/85 p-5 shadow-[0_10px_28px_rgba(30,58,138,0.05),inset_0_1px_0_rgba(255,255,255,1)] backdrop-blur-xl transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0070f3]/45 hover:bg-white hover:shadow-[0_16px_36px_rgba(0,112,243,0.1)]"
                                    >
                                        <div>
                                            <div className="mb-2.5 flex items-center justify-between gap-2">
                                                <span className="rounded-full bg-[#1e3a8a]/8 px-3 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#1e3a8a]">
                                                    {task.badge}
                                                </span>
                                                <span className="text-xs font-bold text-slate-400">
                                                    {count} усл.
                                                </span>
                                            </div>

                                            <h3 className="mb-1.5 text-base font-black leading-[1.15] text-[#1e3a8a] transition-colors group-hover:text-[#0070f3] sm:text-lg">
                                                {task.title}
                                            </h3>

                                            <p className="mb-3 text-xs leading-[1.24] text-slate-600">
                                                {task.description}
                                            </p>
                                        </div>

                                        <div>
                                            <p className="mb-2.5 rounded-xl bg-slate-50/90 px-3 py-2 text-[11px] italic leading-[1.22] text-slate-500">
                                                «{task.problemHint}»
                                            </p>
                                            <span className="inline-flex items-center gap-1 text-xs font-bold text-[#0070f3] transition-transform group-hover:translate-x-0.5">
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

            <ConsultationModal
                isOpen={isQuestionModalOpen}
                onClose={() => setIsQuestionModalOpen(false)}
                questionMode
            />
        </>
    );
}

