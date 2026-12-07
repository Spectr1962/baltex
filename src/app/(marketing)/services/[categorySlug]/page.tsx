import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { api } from "~/trpc/server";
import { ContactForm } from "~/app/_components/ContactForm";
import {
    SERVICE_TASK_CATEGORIES,
    buildUnifiedServicesList,
} from "../_data/service-tasks";
import { getCategorySeoBlock } from "../_data/category-seo-content";

interface CategoryPageProps {
    params: Promise<{
        categorySlug: string;
    }>;
}

const CATEGORY_META: Record<
    string,
    { badge: string; title: string; subtitle: string }
> = {
    marketplaces: {
        badge: "Ozon, Яндекс Маркет, Wildberries",
        title: "Бухгалтерское сопровождение для маркетплейсов",
        subtitle:
            "Учет продаж до вычета комиссий площадок, контроль лимитов УСН и НДС, сверка отчетов и работа с «Честным ЗНАКом».",
    },
    manufacturing: {
        badge: "Заводы, фабрики, цеха",
        title: "Бухгалтерский и управленческий учет для производства",
        subtitle:
            "Точная калькуляция себестоимости продукции, учет сырья по ФИФО и НЗП, сменный кадровый учет и защита от разрывов по НДС.",
    },
    infobusiness: {
        badge: "Онлайн-школы, продюсеры, блогеры",
        title: "Налоговая безопасность и учет для инфобизнеса",
        subtitle:
            "Интеграция GetCourse и онлайн-касс с 1С, безопасное разделение потоков продюсера и эксперта, учет возвратов и защита по 115-ФЗ.",
    },
    startups: {
        badge: "Серийные предприниматели & Основатели",
        title: "Финансовый и налоговый консалтинг для стартапов",
        subtitle:
            "Финмодели, юнит-экономика (CAC, LTV), защита от кассовых разрывов, постановка ПО и патентов на баланс НМА и учет долей.",
    },
};

export async function generateMetadata({
    params,
}: CategoryPageProps): Promise<Metadata> {
    const { categorySlug } = await params;

    const taskCategory = SERVICE_TASK_CATEGORIES.find(
        (c) => c.slug === categorySlug
    );
    if (taskCategory) {
        return {
            title: taskCategory.title,
            description: taskCategory.description,
        };
    }

    const allServices = await api.services.getAll();
    const categoryServices = allServices.filter(
        (s) => s.categorySlug === categorySlug
    );

    const firstService = categoryServices[0];
    if (!firstService) {
        return { title: "Направление не найдено" };
    }

    const meta = CATEGORY_META[categorySlug];

    return {
        title: meta?.title ?? firstService.categoryName,
        description:
            meta?.subtitle ??
            `Комплексные бухгалтерские и налоговые услуги в направлении «${firstService.categoryName}».`,
    };
}
export default async function CategoryPage({ params }: CategoryPageProps) {
    const { categorySlug } = await params;
    const allServices = await api.services.getAll();
    const seoBlock = getCategorySeoBlock(categorySlug);

    const taskCategory = SERVICE_TASK_CATEGORIES.find(
        (c) => c.slug === categorySlug
    );

    if (taskCategory) {
        const allUnified = buildUnifiedServicesList(allServices);
        const matchingServices = allUnified.filter((item) =>
            item.taskSlugs.includes(categorySlug)
        );
        const otherTasks = SERVICE_TASK_CATEGORIES.filter(
            (c) => c.slug !== categorySlug
        );

        const jsonLd = {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: seoBlock.faqs.map((f) => ({
                "@type": "Question",
                name: f.question,
                acceptedAnswer: { "@type": "Answer", text: f.answer },
            })),
        };

        return (
            <div className="min-h-screen bg-slate-50/60 text-[#1e3a8a]">
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
                />

                <div className="container mx-auto max-w-6xl px-6 pt-4 pb-16 sm:pt-6 sm:pb-20">
                    <div className="mb-12 rounded-3xl border border-slate-200/80 bg-white p-8 shadow-sm sm:p-12">
                        <span className="mb-4 inline-block rounded-full bg-[#1e3a8a]/10 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#1e3a8a]">
                            {taskCategory.badge}
                        </span>
                        <h1 className="mb-4 text-3xl font-black leading-[1.12] tracking-tight text-[#1e3a8a] sm:text-5xl">
                            {taskCategory.title}
                        </h1>
                        <p className="mb-8 max-w-3xl text-base leading-snug text-slate-600 sm:text-lg">
                            {taskCategory.description}
                        </p>

                        <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                            <Link
                                href="/consultation"
                                className="inline-block rounded-xl bg-[#1e3a8a] px-8 py-4 text-center text-sm font-bold text-white shadow-md transition-all hover:bg-[#172554]"
                            >
                                Обсудить задачу с экспертом
                            </Link>
                            <Link
                                href="/services"
                                className="inline-block rounded-xl border border-slate-200 bg-white px-6 py-4 text-center text-sm font-bold text-[#1e3a8a] transition-all hover:bg-slate-50"
                            >
                                ← Все разделы и поиск
                            </Link>
                        </div>
                    </div>

                    <section className="mb-12 rounded-3xl border border-slate-200/80 bg-white p-8 shadow-sm">
                        <h2 className="mb-6 text-xl font-black text-[#1e3a8a] sm:text-2xl">
                            {seoBlock.risksTitle}
                        </h2>
                        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
                            {seoBlock.risks.map((item) => (
                                <div
                                    key={item.problem}
                                    className="rounded-2xl border border-slate-200/70 bg-slate-50/60 p-5"
                                >
                                    <div className="mb-2 text-xs font-bold uppercase tracking-wider text-amber-700">
                                        Риск бизнеса
                                    </div>
                                    <h3 className="mb-2.5 text-sm font-black leading-snug text-[#1e3a8a]">
                                        {item.problem}
                                    </h3>
                                    <p className="text-xs leading-snug text-slate-600">
                                        {item.solution}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </section>
                    <section className="mb-12 rounded-3xl border border-slate-200/80 bg-white p-8 shadow-sm">
                        <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
                            <h2 className="text-xl font-black text-[#1e3a8a] sm:text-2xl">
                                Решения и услуги в этом направлении
                            </h2>
                            <span className="rounded-full bg-[#0070f3]/10 px-3.5 py-1 text-xs font-bold text-[#0070f3]">
                                Доступно услуг: {matchingServices.length}
                            </span>
                        </div>

                        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                            {matchingServices.map((service) => (
                                <Link
                                    key={service.id}
                                    href={service.href}
                                    className="group flex flex-col justify-between rounded-2xl border border-slate-200/70 bg-slate-50/50 p-6 transition-all hover:border-[#0070f3]/40 hover:bg-white hover:shadow-md"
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
                    </section>

                    <section className="mb-12 rounded-3xl border border-slate-200/80 bg-white p-8 shadow-sm">
                        <h2 className="mb-6 text-xl font-black text-[#1e3a8a] sm:text-2xl">
                            Частые вопросы по теме «{taskCategory.shortTitle}»
                        </h2>
                        <div className="space-y-4">
                            {seoBlock.faqs.map((faq) => (
                                <div
                                    key={faq.question}
                                    className="rounded-2xl border border-slate-100 bg-slate-50/60 p-5"
                                >
                                    <h3 className="mb-2 text-sm font-black text-[#1e3a8a] sm:text-base">
                                        {faq.question}
                                    </h3>
                                    <p className="text-xs leading-relaxed text-slate-600 sm:text-sm">
                                        {faq.answer}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </section>

                    <section className="mb-16 rounded-3xl border border-slate-200/80 bg-white p-6 shadow-xs sm:p-8">
                        <div className="mb-4 text-xs font-black uppercase tracking-wider text-slate-400">
                            Другие задачи бизнеса
                        </div>
                        <div className="flex flex-wrap gap-2.5">
                            {otherTasks.map((t) => (
                                <Link
                                    key={t.slug}
                                    href={`/services/${t.slug}`}
                                    className="rounded-full border border-slate-200 bg-slate-50/80 px-4 py-2 text-xs font-bold text-[#1e3a8a] transition-all hover:border-[#0070f3]/40 hover:bg-[#0070f3]/10 hover:text-[#0070f3]"
                                >
                                    {t.title} ➔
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
    const categoryServices = allServices.filter(
        (s) => s.categorySlug === categorySlug
    );

    const firstService = categoryServices[0];
    if (!firstService) {
        notFound();
    }

    const meta = CATEGORY_META[categorySlug] ?? {
        badge: "Отраслевая экспертиза",
        title: firstService.categoryName,
        subtitle:
            "Профильное бухгалтерское и налоговое сопровождение с полной финансовой ответственностью по договору.",
    };

    const subCategories = Array.from(
        new Set(categoryServices.map((s) => s.subCategory))
    );

    const industryJsonLd = {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: seoBlock.faqs.map((f) => ({
            "@type": "Question",
            name: f.question,
            acceptedAnswer: { "@type": "Answer", text: f.answer },
        })),
    };

    return (
        <div className="min-h-screen bg-slate-50/60 text-[#1e3a8a]">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify(industryJsonLd),
                }}
            />

            <div className="container mx-auto max-w-6xl px-6 pt-4 pb-16 sm:pt-6 sm:pb-20">
                <div className="mb-12 rounded-3xl border border-slate-200/80 bg-white p-8 shadow-sm sm:p-12">
                    <span className="mb-4 inline-block rounded-full bg-[#1e3a8a]/10 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#1e3a8a]">
                        {meta.badge}
                    </span>
                    <h1 className="mb-4 text-3xl font-black leading-[1.12] tracking-tight text-[#1e3a8a] sm:text-5xl">
                        {meta.title}
                    </h1>
                    <p className="mb-8 max-w-3xl text-base leading-snug text-slate-600 sm:text-lg">
                        {meta.subtitle}
                    </p>

                    <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                        <Link
                            href="/consultation"
                            className="inline-block rounded-xl bg-[#1e3a8a] px-8 py-4 text-center text-sm font-bold text-white shadow-md transition-all hover:bg-[#172554]"
                        >
                            Получить консультацию по направлению
                        </Link>
                        <Link
                            href="/services"
                            className="inline-block rounded-xl border border-slate-200 bg-white px-6 py-4 text-center text-sm font-bold text-[#1e3a8a] transition-all hover:bg-slate-50"
                        >
                            ← Все пакеты услуг
                        </Link>
                    </div>
                </div>

                <section className="mb-12 rounded-3xl border border-slate-200/80 bg-white p-8 shadow-sm">
                    <h2 className="mb-6 text-xl font-black text-[#1e3a8a] sm:text-2xl">
                        {seoBlock.risksTitle}
                    </h2>
                    <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
                        {seoBlock.risks.map((item) => (
                            <div
                                key={item.problem}
                                className="rounded-2xl border border-slate-200/70 bg-slate-50/60 p-5"
                            >
                                <div className="mb-2 text-xs font-bold uppercase tracking-wider text-amber-700">
                                    Риск ниши
                                </div>
                                <h3 className="mb-2.5 text-sm font-black leading-snug text-[#1e3a8a]">
                                    {item.problem}
                                </h3>
                                <p className="text-xs leading-snug text-slate-600">
                                    {item.solution}
                                </p>
                            </div>
                        ))}
                    </div>
                </section>
                <div className="mb-12 space-y-10">
                    {subCategories.map((subCat) => {
                        const items = categoryServices.filter(
                            (s) => s.subCategory === subCat
                        );

                        return (
                            <section
                                key={subCat}
                                className="rounded-3xl border border-slate-200/80 bg-white p-8 shadow-sm"
                            >
                                <h2 className="mb-6 border-b border-slate-100 pb-4 text-xl font-black text-[#1e3a8a] sm:text-2xl">
                                    {subCat}
                                </h2>

                                <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                                    {items.map((service) => (
                                        <Link
                                            key={service.id}
                                            href={`/services/${service.categorySlug}/${service.slug}`}
                                            className="group flex flex-col justify-between rounded-2xl border border-slate-200/70 bg-slate-50/50 p-6 transition-all hover:border-[#1e3a8a]/30 hover:bg-white hover:shadow-md"
                                        >
                                            <div>
                                                <h3 className="mb-2 text-base font-bold leading-snug text-[#1e3a8a] transition-colors group-hover:text-[#0070f3]">
                                                    {service.title}
                                                </h3>
                                                <p className="line-clamp-2 text-xs leading-snug text-slate-600">
                                                    {service.description}
                                                </p>
                                            </div>
                                            <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-[#0070f3]">
                                                Подробнее об услуге ➔
                                            </span>
                                        </Link>
                                    ))}
                                </div>
                            </section>
                        );
                    })}
                </div>

                <section className="mb-16 rounded-3xl border border-slate-200/80 bg-white p-8 shadow-sm">
                    <h2 className="mb-6 text-xl font-black text-[#1e3a8a] sm:text-2xl">
                        Частые вопросы по направлению «{firstService.categoryName}»
                    </h2>
                    <div className="space-y-4">
                        {seoBlock.faqs.map((faq) => (
                            <div
                                key={faq.question}
                                className="rounded-2xl border border-slate-100 bg-slate-50/60 p-5"
                            >
                                <h3 className="mb-2 text-sm font-black text-[#1e3a8a] sm:text-base">
                                    {faq.question}
                                </h3>
                                <p className="text-xs leading-relaxed text-slate-600 sm:text-sm">
                                    {faq.answer}
                                </p>
                            </div>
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
