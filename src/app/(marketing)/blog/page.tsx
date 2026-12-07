import type { Metadata } from "next";
import { api, HydrateClient } from "~/trpc/server";
import {
    BlogCatalogClient,
    type UnifiedBlogCard,
} from "~/app/_components/BlogCatalogClient";
import { ContactForm } from "~/app/_components/ContactForm";
import { EDITORIAL_POSTS } from "./_data/blog-posts";

export const metadata: Metadata = {
    title: "Блог, новости законодательства 2026 и акции — ООО «БАЛТЭКС»",
    description:
        "Практические разборы по налогам, УСН и НДС, защите счетов по 115-ФЗ, учёту на маркетплейсах, свежие новости законодательства 2026 и спецпредложения для бизнеса.",
};

export default async function BlogPage() {
    void api.blog.getAll.prefetch();
    const dbPosts = await api.blog.getAll();

    const editorialCards: UnifiedBlogCard[] = EDITORIAL_POSTS.map((p) => ({
        id: `ed-${p.slug}`,
        slug: p.slug,
        category: p.category,
        categoryLabel: p.categoryLabel,
        badgeTone: p.badgeTone,
        title: p.title,
        excerpt: p.excerpt,
        publishedAt: p.publishedAt,
        readTime: p.readTime,
        isFeatured: p.isFeatured,
    }));

    const existingSlugs = new Set(editorialCards.map((c) => c.slug));

    const dbCards: UnifiedBlogCard[] = dbPosts
        .filter((p) => !existingSlugs.has(p.slug))
        .map((p) => ({
            id: p.id,
            slug: p.slug,
            category: "taxes",
            categoryLabel: "Практика учёта",
            badgeTone: "blue",
            title: p.title,
            excerpt: p.excerpt ?? p.content.slice(0, 180) + "...",
            publishedAt: p.date,
            readTime: "4 мин чтения",
            isFeatured: false,
        }));

    const allUnifiedPosts = [...editorialCards, ...dbCards];

    const blogJsonLd = {
        "@context": "https://schema.org",
        "@type": "Blog",
        name: "Блог и база знаний ООО «БАЛТЭКС»",
        description:
            "Экспертные статьи, новости налогового законодательства и акции бухгалтерского агентства БАЛТЭКС.",
        url: "https://baltexx.ru",
        publisher: {
            "@type": "Organization",
            name: "ООО «БАЛТЭКС»",
            url: "https://baltexx.ru",
        },
        blogPost: allUnifiedPosts.slice(0, 12).map((post) => ({
            "@type": "BlogPosting",
            headline: post.title,
            description: post.excerpt,
            datePublished: post.publishedAt,
            url: `https://baltexx.ru{post.slug}`,
        })),
    };
    return (
        <HydrateClient>
            <div className="min-h-screen bg-slate-50/60 text-[#1e3a8a]">
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{
                        __html: JSON.stringify(blogJsonLd),
                    }}
                />

                <div className="container mx-auto max-w-6xl px-6 pt-4 pb-16 sm:pt-6 sm:pb-20">
                    <div className="mx-auto mb-10 max-w-3xl text-center">
                        <span className="mb-4 inline-block rounded-full border border-[#1e3a8a]/15 bg-[#1e3a8a]/5 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-[#1e3a8a]">
                            База знаний · Новости · Акции
                        </span>
                        <h1 className="mb-4 text-4xl font-black leading-[1.1] tracking-tight text-[#1e3a8a] sm:text-5xl">
                            Блог и налоговая аналитика для бизнеса
                        </h1>
                        <p className="text-lg font-normal leading-snug text-slate-600 sm:text-xl">
                            Разбираем сложные изменения законов простым языком, делимся кейсами защиты от ФНС и публикуем действующие акции для предпринимателей.
                        </p>
                    </div>

                    <BlogCatalogClient posts={allUnifiedPosts} />

                    <section className="mt-20">
                        <ContactForm />
                    </section>
                </div>
            </div>
        </HydrateClient>
    );
}
