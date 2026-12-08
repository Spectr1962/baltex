import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { api } from "~/trpc/server";
import { ContactForm } from "~/app/_components/ContactForm";
import { EDITORIAL_POSTS } from "../_data/blog-posts";

interface BlogPostPageProps {
    params: Promise<{
        postSlug: string;
    }>;
}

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

export async function generateMetadata({
    params,
}: BlogPostPageProps): Promise<Metadata> {
    const { postSlug } = await params;

    const editorial = EDITORIAL_POSTS.find((p) => p.slug === postSlug);
    if (editorial) {
        return {
            title: `${editorial.title} — Блог БАЛТЭКС`,
            description: editorial.excerpt,
        };
    }

    const dbPost = await api.blog.getBySlug({ slug: postSlug });
    if (!dbPost) {
        return { title: "Статья не найдена" };
    }

    return {
        title: `${dbPost.title} — Блог БАЛТЭКС`,
        description: dbPost.excerpt ?? dbPost.content.slice(0, 160),
    };
}
export default async function BlogPostPage({ params }: BlogPostPageProps) {
    const { postSlug } = await params;

    const editorial = EDITORIAL_POSTS.find((p) => p.slug === postSlug);

    if (editorial) {
        const otherArticles = EDITORIAL_POSTS.filter(
            (p) => p.slug !== postSlug
        ).slice(0, 3);

        const articleJsonLd = {
            "@context": "https://schema.org",
            "@type": "BlogPosting",
            headline: editorial.title,
            description: editorial.excerpt,
            datePublished: editorial.publishedAt,
            author: {
                "@type": "Person",
                name: "Людмила Куракова",
                jobTitle: "Ведущий налоговый консультант ООО «БАЛТЭКС»",
            },
            publisher: {
                "@type": "Organization",
                name: "ООО «БАЛТЭКС»",
                url: "https://baltexx.ru",
            },
        };

        return (
            <div className="min-h-screen bg-slate-50/60 text-[#1e3a8a]">
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{
                        __html: JSON.stringify(articleJsonLd),
                    }}
                />

                <div className="container mx-auto max-w-6xl px-6 pt-4 pb-16 sm:pt-6 sm:pb-20">
                    <article className="mb-12 rounded-3xl border border-slate-200/80 bg-white p-8 shadow-sm sm:p-12">
                        <div className="mb-5 flex flex-wrap items-center gap-3">
                            <span className="rounded-full bg-[#1e3a8a]/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#1e3a8a]">
                                {editorial.categoryLabel}
                            </span>
                            <span className="text-xs font-semibold text-slate-400">
                                {formatDateRu(editorial.publishedAt)} ·{" "}
                                {editorial.readTime}
                            </span>
                        </div>

                        <h1 className="mb-5 text-3xl font-black leading-[1.15] tracking-tight text-[#1e3a8a] sm:text-4xl">
                            {editorial.title}
                        </h1>

                        <p className="mb-8 text-base leading-snug text-slate-600 sm:text-lg">
                            {editorial.excerpt}
                        </p>

                        <div className="mb-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200/70 bg-slate-50/80 px-5 py-4">
                            <div>
                                <div className="text-xs font-black text-[#1e3a8a]">
                                    Автор: Людмила Куракова
                                </div>
                                <div className="text-xs text-slate-500">
                                    Руководитель налоговой практики ООО «БАЛТЭКС» · Опыт защиты бизнеса с 2010 года
                                </div>
                            </div>
                            <Link
                                href="/consultation"
                                className="rounded-xl bg-[#1e3a8a] px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-[#172554]"
                            >
                                Задать вопрос автору
                            </Link>
                        </div>

                        <div className="mb-10 rounded-2xl border border-blue-200/70 bg-blue-50/50 p-6">
                            <div className="mb-3 text-xs font-black uppercase tracking-wider text-[#0070f3]">
                                Главное за 30 секунд
                            </div>
                            <ul className="space-y-2.5">
                                {editorial.keyTakeaways.map((point) => (
                                    <li
                                        key={point}
                                        className="flex items-start gap-2.5 text-sm leading-snug text-[#0f172a]"
                                    >
                                        <span className="mt-0.5 font-bold text-[#0070f3]">
                                            •
                                        </span>
                                        <span>{point}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <div className="space-y-8">
                            {editorial.sections.map((sec) => (
                                <section key={sec.heading}>
                                    <h2 className="mb-3 text-xl font-black text-[#1e3a8a] sm:text-2xl">
                                        {sec.heading}
                                    </h2>
                                    <div className="space-y-3">
                                        {sec.paragraphs.map((p) => (
                                            <p
                                                key={p}
                                                className="text-sm leading-relaxed text-slate-700 sm:text-base"
                                            >
                                                {p}
                                            </p>
                                        ))}
                                    </div>
                                    {sec.bullets && sec.bullets.length > 0 && (
                                        <ul className="mt-4 space-y-2.5">
                                            {sec.bullets.map((b) => (
                                                <li
                                                    key={b}
                                                    className="flex items-start gap-3 rounded-xl border border-slate-100 bg-slate-50/60 p-3.5 text-sm leading-snug text-[#0f172a]"
                                                >
                                                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-xs font-bold text-emerald-700">
                                                        ✓
                                                    </span>
                                                    <span>{b}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    )}
                                </section>
                            ))}
                        </div>

                        <div className="mt-10 rounded-2xl border border-[#0070f3]/25 bg-gradient-to-r from-[#1e3a8a] to-[#0070f3] p-6 text-white sm:p-8">
                            <div className="mb-1.5 text-xs font-bold uppercase tracking-wider text-blue-100">
                                Рекомендуемое решение по теме статьи
                            </div>
                            <div className="mb-4 text-lg font-black sm:text-xl">
                                {editorial.relatedServiceTitle}
                            </div>
                            <div className="flex flex-wrap gap-3">
                                <Link
                                    href={editorial.relatedServiceHref}
                                    className="rounded-xl bg-white px-6 py-3 text-xs font-black text-[#1e3a8a] shadow-sm transition-transform hover:scale-[1.02]"
                                >
                                    Перейти к услуге ➔
                                </Link>
                                <Link
                                    href="/blog"
                                    className="rounded-xl border border-white/30 bg-white/10 px-5 py-3 text-xs font-bold text-white transition-colors hover:bg-white/20"
                                >
                                    ← Все материалы блога
                                </Link>
                            </div>
                        </div>
                    </article>

                    <section className="mb-16 rounded-3xl border border-slate-200/80 bg-white p-8 shadow-sm">
                        <h2 className="mb-5 text-lg font-black text-[#1e3a8a] sm:text-xl">
                            Читайте также в базе знаний
                        </h2>
                        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                            {otherArticles.map((art) => (
                                <Link
                                    key={art.slug}
                                    href={`/blog/${art.slug}`}
                                    className="group flex flex-col justify-between rounded-2xl border border-slate-200/70 bg-slate-50/50 p-5 transition-all hover:border-[#0070f3]/40 hover:bg-white hover:shadow-sm"
                                >
                                    <div>
                                        <span className="mb-1.5 inline-block text-[10px] font-bold uppercase tracking-wider text-[#0070f3]">
                                            {art.categoryLabel}
                                        </span>
                                        <h3 className="mb-2 text-sm font-bold leading-snug text-[#1e3a8a] group-hover:text-[#0070f3]">
                                            {art.title}
                                        </h3>
                                    </div>
                                    <span className="mt-3 text-xs font-bold text-[#0070f3]">
                                        Читать ➔
                                    </span>
                                </Link>
                            ))}
                        </div>
                    </section>

                    <section>
                        <ContactForm />
                    </section>
                </div>
            </div>
        );
    }
    const dbPost = await api.blog.getBySlug({ slug: postSlug });

    if (!dbPost) {
        notFound();
    }

    return (
        <div className="min-h-screen bg-slate-50/60 text-[#1e3a8a]">
            <div className="container mx-auto max-w-6xl px-6 pt-4 pb-16 sm:pt-6 sm:pb-20">
                <article className="mb-16 rounded-3xl border border-slate-200/80 bg-white p-8 shadow-sm sm:p-12">
                    <div className="mb-4 flex items-center gap-3">
                        <span className="rounded-full bg-[#1e3a8a]/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#1e3a8a]">
                            Практика учёта
                        </span>
                        <span className="text-xs font-semibold text-slate-400">
                            {formatDateRu(dbPost.date)}
                        </span>
                    </div>

                    <h1 className="mb-6 text-3xl font-black leading-[1.15] tracking-tight text-[#1e3a8a] sm:text-4xl">
                        {dbPost.title}
                    </h1>

                    <div className="space-y-4 text-sm leading-relaxed text-slate-700 sm:text-base">
                        {dbPost.content.split("\n").map((paragraph, i) =>
                            paragraph.trim() ? (
                                <p key={i}>{paragraph}</p>
                            ) : null
                        )}
                    </div>

                    <div className="mt-10 flex flex-wrap gap-4 border-t border-slate-100 pt-6">
                        <Link
                            href="/consultation"
                            className="rounded-xl bg-[#1e3a8a] px-7 py-3.5 text-sm font-bold text-white shadow-sm hover:bg-[#172554]"
                        >
                            Обсудить вопрос с экспертом
                        </Link>
                        <Link
                            href="/blog"
                            className="rounded-xl border border-slate-200 bg-white px-6 py-3.5 text-sm font-bold text-[#1e3a8a] hover:bg-slate-50"
                        >
                            ← Все статьи блога
                        </Link>
                    </div>
                </article>

                <section>
                    <ContactForm />
                </section>
            </div>
        </div>
    );
}
