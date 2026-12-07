"use client";

import { useState, useEffect, useRef, useMemo } from "react";
import Link from "next/link";
import { api } from "~/trpc/react";
import {
    SERVICE_TASK_CATEGORIES,
    buildUnifiedServicesList,
} from "../(marketing)/services/_data/service-tasks";

interface HeaderSearchModalProps {
    isOpen: boolean;
    onClose: () => void;
}

export function HeaderSearchModal({ isOpen, onClose }: HeaderSearchModalProps) {
    const [query, setQuery] = useState("");
    const inputRef = useRef<HTMLInputElement>(null);

    const { data: dbServices = [] } = api.services.getAll.useQuery(undefined, {
        enabled: isOpen,
        staleTime: 60_000,
    });

    const allUnified = useMemo(
        () => buildUnifiedServicesList(dbServices),
        [dbServices]
    );

    const trimmed = query.trim().toLowerCase();

    const results = useMemo(() => {
        if (!trimmed) return [];
        const words = trimmed.split(/\s+/).filter(Boolean);
        return allUnified
            .filter((item) => {
                const text =
                    `${item.title} ${item.description} ${item.badge} ${item.subCategory}`.toLowerCase();
                return words.every((w) => text.includes(w));
            })
            .slice(0, 8);
    }, [allUnified, trimmed]);
    useEffect(() => {
        if (!isOpen) return;

        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === "Escape") onClose();
        };
        window.addEventListener("keydown", handleKeyDown);
        const timer = setTimeout(() => inputRef.current?.focus(), 60);

        return () => {
            window.removeEventListener("keydown", handleKeyDown);
            clearTimeout(timer);
        };
    }, [isOpen, onClose]);

    if (!isOpen) return null;

    return (
        <div
            role="dialog"
            aria-modal="true"
            aria-label="Поиск по услугам"
            className="fixed inset-0 z-[100] flex items-start justify-center px-4 pt-24"
        >
            <div
                onClick={onClose}
                aria-hidden="true"
                className="fixed inset-0 bg-slate-900/30 backdrop-blur-sm"
            />

            <div className="relative z-10 w-full max-w-2xl overflow-hidden rounded-3xl border border-white/85 bg-white/95 shadow-[0_24px_60px_rgba(15,23,42,0.22),inset_0_1px_0_rgba(255,255,255,1)] backdrop-blur-2xl">
                <div className="flex items-center border-b border-slate-100 px-5">
                    <svg
                        className="h-5 w-5 shrink-0 text-[#0070f3]"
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
                    <input
                        ref={inputRef}
                        type="search"
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        placeholder="Найти услугу: НДС, восстановление учёта, нулевая отчётность, 115-ФЗ..."
                        className="h-14 w-full bg-transparent px-4 text-sm font-medium text-[#0f172a] placeholder:text-slate-400 focus:outline-none"
                    />
                    <button
                        type="button"
                        onClick={onClose}
                        className="rounded-lg border border-slate-200 bg-slate-50 px-2 py-1 text-[11px] font-bold text-slate-400 hover:text-[#1e3a8a]"
                    >
                        ESC
                    </button>
                </div>
                <div className="max-h-[60vh] overflow-y-auto p-4">
                    {!trimmed ? (
                        <div>
                            <div className="mb-2.5 px-2 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                                Базовые разделы по задачам бизнеса
                            </div>
                            <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                                {SERVICE_TASK_CATEGORIES.map((task) => (
                                    <Link
                                        key={task.slug}
                                        href={`/services/${task.slug}`}
                                        onClick={onClose}
                                        className="rounded-2xl border border-slate-100 bg-slate-50/70 p-3 transition-all hover:border-[#0070f3]/30 hover:bg-white hover:shadow-xs"
                                    >
                                        <div className="text-xs font-bold text-[#1e3a8a]">
                                            {task.shortTitle}
                                        </div>
                                        <div className="mt-0.5 line-clamp-1 text-[11px] text-slate-400">
                                            {task.badge}
                                        </div>
                                    </Link>
                                ))}
                            </div>
                        </div>
                    ) : results.length === 0 ? (
                        <div className="py-8 text-center">
                            <p className="mb-3 text-sm text-slate-500">
                                По запросу «{query.trim()}» ничего не найдено.
                            </p>
                            <Link
                                href="/services"
                                onClick={onClose}
                                className="inline-block rounded-xl bg-[#1e3a8a] px-4 py-2 text-xs font-bold text-white"
                            >
                                Перейти ко всем услугам
                            </Link>
                        </div>
                    ) : (
                        <div className="space-y-1.5">
                            <div className="mb-2 px-2 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                                Найденные услуги ({results.length})
                            </div>
                            {results.map((item) => (
                                <Link
                                    key={item.id}
                                    href={item.href}
                                    onClick={onClose}
                                    className="flex items-center justify-between gap-4 rounded-2xl p-3 transition-colors hover:bg-slate-50"
                                >
                                    <div>
                                        <span className="mb-0.5 inline-block text-[10px] font-bold uppercase tracking-wider text-[#0070f3]">
                                            {item.badge}
                                        </span>
                                        <div className="text-sm font-bold text-[#1e3a8a]">
                                            {item.title}
                                        </div>
                                        <div className="line-clamp-1 text-xs text-slate-500">
                                            {item.description}
                                        </div>
                                    </div>
                                    <span className="shrink-0 text-xs font-bold text-[#0070f3]">
                                        ➔
                                    </span>
                                </Link>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
