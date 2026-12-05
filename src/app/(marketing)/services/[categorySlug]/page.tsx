import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { api } from "~/trpc/server";
import { ContactForm } from "~/app/_components/ContactForm";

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

    return (
        <div className="min-h-screen bg-slate-50/60 text-[#1e3a8a]">
            <div className="container mx-auto max-w-6xl px-6 py-16 sm:py-20">
                <nav
                    aria-label="Хлебные крошки"
                    className="mb-8 flex flex-wrap items-center gap-2 text-xs font-bold text-slate-500"
                >
                    <Link
                        href="/"
                        className="transition-colors hover:text-[#1e3a8a]"
                    >
                        Главная
                    </Link>
                    <span>/</span>
                    <Link
                        href="/services"
                        className="transition-colors hover:text-[#1e3a8a]"
                    >
                        Услуги
                    </Link>
                    <span>/</span>
                    <span className="text-[#1e3a8a]">
                        {firstService.categoryName}
                    </span>
                </nav>

                <div className="mb-14 rounded-3xl border border-slate-200/80 bg-white p-8 shadow-sm sm:p-12">
                    <span className="mb-4 inline-block rounded-full bg-[#1e3a8a]/10 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#1e3a8a]">
                        {meta.badge}
                    </span>
                    <h1 className="mb-4 text-3xl font-black leading-[1.12] tracking-tight text-[#1e3a8a] sm:text-5xl">
                        {meta.title}
                    </h1>
                    <p className="mb-8 max-w-3xl text-base leading-relaxed text-slate-600 sm:text-lg">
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

                <div className="mb-20 space-y-10">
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
                                                <p className="line-clamp-2 text-xs leading-relaxed text-slate-600">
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

                <section>
                    <ContactForm />
                </section>
            </div>
        </div>
    );
}
