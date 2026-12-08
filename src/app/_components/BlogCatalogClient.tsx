"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import {
    BLOG_CATEGORIES,
    type BlogCategoryId,
} from "../(marketing)/blog/_data/blog-posts";

export interface UnifiedBlogCard {
    id: string;
    slug: string;
    category: Exclude<BlogCategoryId, "all">;
    categoryLabel: string;
    badgeTone: "blue" | "purple" | "amber" | "emerald" | "rose";
    title: string;
    excerpt: string;
    publishedAt: string;
    readTime: string;
    isFeatured?: boolean;
}

interface BlogCatalogClientProps {
    posts: UnifiedBlogCard[];
}

const BADGE_STYLES: Record<UnifiedBlogCard["badgeTone"], string> = {
    blue: "bg-blue-100/80 text-blue-800",
    purple: "bg-purple-100/80 text-purple-800",
    amber: "bg-amber-100/80 text-amber-800",
    emerald: "bg-emerald-100/80 text-emerald-800",
    rose: "bg-rose-100/90 text-rose-800",
};

function formatDateRu(isoDate: string): string {
    if (!isoDate?.trim()) return "2026 г.";
    const parsed = new Date(isoDate);
    if (Number.isNaN(parsed.getTime())) {
        return isoDate;
    }
    return parsed.toLocaleDateString("ru-RU", {
        day: "numeric",
        month: "long",
        year: "numeric",
    });
}

export function BlogCatalogClient({ posts }: BlogCatalogClientProps) {
    const [activeCategory, setActiveCategory] = useState<BlogCategoryId>("all");
    const [query, setQuery] = useState("");

    const trimmedQuery = query.trim().toLowerCase();

    const filteredPosts = useMemo(() => {
        return posts.filter((post) => {
            const matchesCategory =
                activeCategory === "all" || post.category === activeCategory;
            if (!matchesCategory) return false;

            if (!trimmedQuery) return true;
            const words = trimmedQuery.split(/\s+/).filter(Boolean);
            const haystack =
                `${post.title} ${post.excerpt} ${post.categoryLabel}`.toLowerCase();
            return words.every((w) => haystack.includes(w));
        });
    }, [posts, activeCategory, trimmedQuery]);

    const featuredPosts = useMemo(
        () =>
            activeCategory === "all" && !trimmedQuery
                ? filteredPosts.filter((p) => p.isFeatured)
                : [],
        [filteredPosts, activeCategory, trimmedQuery]
    );

    const regularPosts = useMemo(() => {
        if (featuredPosts.length === 0) return filteredPosts;
        const featuredIds = new Set(featuredPosts.map((f) => f.id));
        return filteredPosts.filter((p) => !featuredIds.has(p.id));
    }, [filteredPosts, featuredPosts]);

    return (
        <div>
            {/* Поле поиска по статьям, новостям и акциям */}
            <div className="mx-auto mb-8 max-w-2xl">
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
                        onChange={(e) => setQuery(e.target.value)}
                        placeholder="Поиск по базе знаний: НДС, 115-ФЗ, Wildberries, акция..."
                        aria-label="Поиск по блогу"
                        className="h-13 w-full rounded-full border border-slate-200/90 bg-white pl-13 pr-12 text-base font-medium text-[#0f172a] shadow-sm transition-all placeholder:text-slate-400 focus:border-[#0070f3] focus:outline-none focus:ring-4 focus:ring-[#0070f3]/10 sm:text-sm"
                    />
                    {query && (
                        <button
                            type="button"
                            onClick={() => setQuery("")}
                            aria-label="Очистить поиск"
                            className="absolute right-4 flex h-7 w-7 items-center justify-center rounded-full bg-slate-100 text-slate-500 hover:bg-slate-200 hover:text-[#1e3a8a]"
                        >
                            ✕
                        </button>
                    )}
                </div>
            </div>

            {/* Переключатель рубрик */}
            <div className="mb-12 flex flex-wrap items-center justify-center gap-2">
                {BLOG_CATEGORIES.map((cat) => {
                    const isSelected = activeCategory === cat.id;
                    const count =
                        cat.id === "all"
                            ? posts.length
                            : posts.filter((p) => p.category === cat.id).length;

                    return (
                        <button
                            key={cat.id}
                            type="button"
                            onClick={() => setActiveCategory(cat.id)}
                            className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-bold transition-all ${
                                isSelected
                                    ? "bg-[#1e3a8a] text-white shadow-sm"
                                    : "border border-slate-200/80 bg-white text-slate-600 hover:border-[#0070f3]/40 hover:text-[#0070f3]"
                            }`}
                        >
                            <span>{cat.label}</span>
                            <span
                                className={`rounded-full px-1.5 py-0.5 text-[10px] ${
                                    isSelected
                                        ? "bg-white/20 text-white"
                                        : "bg-slate-100 text-slate-500"
                                }`}
                            >
                                {count}
                            </span>
                        </button>
                    );
                })}
            </div>
            {filteredPosts.length === 0 ? (
                <div className="rounded-3xl border border-slate-200/80 bg-white p-12 text-center shadow-sm">
                    <p className="mb-4 text-base font-medium text-slate-600">
                        По вашему запросу публикаций пока нет. Попробуйте выбрать другую рубрику или сбросить фильтр.
                    </p>
                    <button
                        type="button"
                        onClick={() => {
                            setQuery("");
                            setActiveCategory("all");
                        }}
                        className="rounded-xl bg-[#1e3a8a] px-6 py-3 text-xs font-bold text-white hover:bg-[#172554]"
                    >
                        Показать все материалы
                    </button>
                </div>
            ) : (
                <div className="space-y-10">
                    {featuredPosts.length > 0 && (
                        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                            {featuredPosts.map((post) => {
                                const isPromo = post.category === "promo";
                                return (
                                    <Link
                                        key={post.id}
                                        href={`/blog/${post.slug}`}
                                        className={`group flex flex-col justify-between rounded-3xl border p-8 shadow-sm transition-all duration-200 hover:shadow-md ${
                                            isPromo
                                                ? "border-rose-200/90 bg-gradient-to-br from-rose-50/70 via-white to-amber-50/40 hover:border-rose-300"
                                                : "border-blue-200/80 bg-gradient-to-br from-blue-50/60 via-white to-slate-50/50 hover:border-[#0070f3]/40"
                                        }`}
                                    >
                                        <div>
                                            <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                                                <span
                                                    className={`rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-wider ${
                                                        BADGE_STYLES[post.badgeTone]
                                                    }`}
                                                >
                                                    {post.categoryLabel}
                                                </span>
                                                <span className="text-xs font-semibold text-slate-400">
                                                    {formatDateRu(post.publishedAt)} · {post.readTime}
                                                </span>
                                            </div>

                                            <h2 className="mb-3 text-xl font-black leading-snug text-[#1e3a8a] transition-colors group-hover:text-[#0070f3] sm:text-2xl">
                                                {post.title}
                                            </h2>

                                            <p className="mb-6 text-sm leading-snug text-slate-600">
                                                {post.excerpt}
                                            </p>
                                        </div>

                                        <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0070f3]">
                                            {isPromo ? "Узнать условия акции" : "Читать полный разбор"} ➔
                                        </span>
                                    </Link>
                                );
                            })}
                        </div>
                    )}
                    {regularPosts.length > 0 && (
                        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                            {regularPosts.map((post) => {
                                const isPromo = post.category === "promo";
                                return (
                                    <Link
                                        key={post.id}
                                        href={`/blog/${post.slug}`}
                                        className={`group flex flex-col justify-between rounded-3xl border p-6 shadow-sm transition-all duration-200 hover:shadow-md ${
                                            isPromo
                                                ? "border-rose-200/80 bg-rose-50/30 hover:border-rose-300 hover:bg-white"
                                                : "border-slate-200/80 bg-white hover:border-[#0070f3]/40"
                                        }`}
                                    >
                                        <div>
                                            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                                                <span
                                                    className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider ${
                                                        BADGE_STYLES[post.badgeTone]
                                                    }`}
                                                >
                                                    {post.categoryLabel}
                                                </span>
                                                <span className="text-[11px] font-medium text-slate-400">
                                                    {post.readTime}
                                                </span>
                                            </div>

                                            <h3 className="mb-2.5 text-lg font-black leading-snug text-[#1e3a8a] transition-colors group-hover:text-[#0070f3]">
                                                {post.title}
                                            </h3>

                                            <p className="mb-4 line-clamp-3 text-xs leading-snug text-slate-600">
                                                {post.excerpt}
                                            </p>
                                        </div>

                                        <div className="flex items-center justify-between border-t border-slate-100 pt-3">
                                            <span className="text-[11px] text-slate-400">
                                                {formatDateRu(post.publishedAt)}
                                            </span>
                                            <span className="text-xs font-bold text-[#0070f3]">
                                                Читать ➔
                                            </span>
                                        </div>
                                    </Link>
                                );
                            })}
                        </div>
                    )}
                </div>
            )}
        </div>
    );
}
