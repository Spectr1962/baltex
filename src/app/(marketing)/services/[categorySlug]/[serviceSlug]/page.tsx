import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { api } from "~/trpc/server";
import { ContactForm } from "~/app/_components/ContactForm";
import { UNIVERSAL_SERVICES } from "../../_data/service-tasks";

interface ServiceDetailPageProps {
    params: Promise<{
        categorySlug: string;
        serviceSlug: string;
    }>;
}

export async function generateMetadata({
    params,
}: ServiceDetailPageProps): Promise<Metadata> {
    const { serviceSlug } = await params;

    const universalService = UNIVERSAL_SERVICES.find(
        (s) => s.slug === serviceSlug
    );
    if (universalService) {
        return {
            title: `${universalService.title} — ООО «БАЛТЭКС»`,
            description: universalService.description,
        };
    }

    const service = await api.services.getBySlug({ serviceSlug });

    if (!service) {
        return {
            title: "Услуга не найдена",
        };
    }

    return {
        title: `${service.title} — ${service.categoryName}`,
        description: service.description,
    };
}
export default async function ServiceDetailPage({
    params,
}: ServiceDetailPageProps) {
    const { categorySlug, serviceSlug } = await params;

    const universalService = UNIVERSAL_SERVICES.find(
        (s) => s.slug === serviceSlug
    );

    if (universalService) {
        const relatedUniversal = UNIVERSAL_SERVICES.filter(
            (s) => s.slug !== serviceSlug
        ).slice(0, 3);

        const serviceJsonLd = {
            "@context": "https://schema.org",
            "@type": "Service",
            name: universalService.title,
            description: universalService.description,
            serviceType: universalService.categoryName,
            areaServed: "RU",
            provider: {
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
                        __html: JSON.stringify(serviceJsonLd),
                    }}
                />

                <div className="container mx-auto max-w-6xl px-6 pt-4 pb-16 sm:pt-6 sm:pb-20">
                    <article className="mb-12 rounded-3xl border border-slate-200/80 bg-white p-8 shadow-sm sm:p-12">
                        <div className="mb-6 flex flex-wrap items-center gap-3">
                            <span className="rounded-full bg-[#1e3a8a]/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#1e3a8a]">
                                {universalService.categoryName}
                            </span>
                            <span className="rounded-full bg-slate-100 px-3.5 py-1 text-xs font-semibold text-slate-600">
                                {universalService.subCategory}
                            </span>
                        </div>

                        <h1 className="mb-5 text-3xl font-black leading-[1.15] tracking-tight text-[#1e3a8a] sm:text-4xl">
                            {universalService.title}
                        </h1>

                        <p className="mb-8 text-base leading-snug text-slate-600 sm:text-lg">
                            {universalService.description}
                        </p>

                        <div className="mb-8 rounded-2xl border border-slate-200/70 bg-slate-50/80 p-6">
                            <h2 className="mb-2 text-xs font-bold uppercase tracking-wider text-[#0070f3]">
                                Кому и когда это необходимо
                            </h2>
                            <p className="text-sm leading-snug text-[#0f172a]">
                                {universalService.forWhom}
                            </p>
                        </div>

                        <div className="mb-8">
                            <h2 className="mb-4 text-lg font-black text-[#1e3a8a]">
                                Что конкретно мы сделаем
                            </h2>
                            <ul className="space-y-3">
                                {universalService.deliverables.map((point) => (
                                    <li
                                        key={point}
                                        className="flex items-start gap-3 rounded-2xl border border-slate-100 bg-slate-50/50 p-4 text-sm leading-snug text-[#0f172a]"
                                    >
                                        <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-xs font-bold text-emerald-700">
                                            ✓
                                        </span>
                                        <span>{point}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div className="mb-8 grid grid-cols-1 gap-4 rounded-2xl bg-slate-50 p-6 sm:grid-cols-3">
                            <div>
                                <div className="mb-1 text-xs font-bold uppercase tracking-wider text-[#0070f3]">
                                    Результат для бизнеса
                                </div>
                                <p className="text-sm font-semibold leading-snug text-[#0f172a]">
                                    {universalService.resultSummary}
                                </p>
                            </div>
                            <div>
                                <div className="mb-1 text-xs font-bold uppercase tracking-wider text-[#0070f3]">
                                    Ответственность
                                </div>
                                <p className="text-sm font-semibold leading-snug text-[#0f172a]">
                                    100% финансовая гарантия по договору
                                </p>
                            </div>
                            <div>
                                <div className="mb-1 text-xs font-bold uppercase tracking-wider text-[#0070f3]">
                                    Срок старта
                                </div>
                                <p className="text-sm font-semibold leading-snug text-[#0f172a]">
                                    Подключение и аудит за 1–2 рабочих дня
                                </p>
                            </div>
                        </div>

                        <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                            <Link
                                href="/consultation"
                                className="inline-block rounded-xl bg-[#1e3a8a] px-8 py-4 text-center text-sm font-bold text-white shadow-md transition-all hover:bg-[#172554]"
                            >
                                Обсудить задачу с экспертом
                            </Link>
                            <Link
                                href={`/services/${categorySlug}`}
                                className="inline-block rounded-xl border border-slate-200 bg-white px-6 py-4 text-center text-sm font-bold text-[#1e3a8a] transition-all hover:bg-slate-50"
                            >
                                ← Все услуги раздела
                            </Link>
                        </div>
                    </article>

                    {/* Перелинковка с другими базовыми услугами */}
                    {relatedUniversal.length > 0 && (
                        <section className="mb-16 rounded-3xl border border-slate-200/80 bg-white p-8 shadow-sm">
                            <h2 className="mb-5 text-lg font-black text-[#1e3a8a] sm:text-xl">
                                Другие популярные решения для бизнеса
                            </h2>
                            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                                {relatedUniversal.map((rel) => (
                                    <Link
                                        key={rel.id}
                                        href={`/services/${rel.taskSlug}/${rel.slug}`}
                                        className="group flex flex-col justify-between rounded-2xl border border-slate-200/70 bg-slate-50/50 p-5 transition-all hover:border-[#0070f3]/40 hover:bg-white hover:shadow-sm"
                                    >
                                        <div>
                                            <span className="mb-1.5 inline-block text-[10px] font-bold uppercase tracking-wider text-[#0070f3]">
                                                {rel.categoryName}
                                            </span>
                                            <h3 className="mb-2 text-sm font-bold leading-snug text-[#1e3a8a] group-hover:text-[#0070f3]">
                                                {rel.title}
                                            </h3>
                                        </div>
                                        <span className="mt-3 text-xs font-bold text-[#0070f3]">
                                            Подробнее ➔
                                        </span>
                                    </Link>
                                ))}
                            </div>
                        </section>
                    )}

                    <section>
                        <ContactForm />
                    </section>
                </div>
            </div>
        );
    }
    const [service, allServices] = await Promise.all([
        api.services.getBySlug({ serviceSlug }),
        api.services.getAll(),
    ]);

    if (!service) {
        notFound();
    }

    const relatedIndustryServices = allServices
        .filter(
            (s) =>
                s.categorySlug === service.categorySlug &&
                s.slug !== service.slug
        )
        .slice(0, 3);

    const industryServiceJsonLd = {
        "@context": "https://schema.org",
        "@type": "Service",
        name: service.title,
        description: service.description,
        serviceType: service.categoryName,
        areaServed: "RU",
        provider: {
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
                    __html: JSON.stringify(industryServiceJsonLd),
                }}
            />

            <div className="container mx-auto max-w-6xl px-6 pt-4 pb-16 sm:pt-6 sm:pb-20">
                <article className="mb-12 rounded-3xl border border-slate-200/80 bg-white p-8 shadow-sm sm:p-12">
                    <div className="mb-6 flex flex-wrap items-center gap-3">
                        <span className="rounded-full bg-[#1e3a8a]/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#1e3a8a]">
                            {service.categoryName}
                        </span>
                        <span className="rounded-full bg-slate-100 px-3.5 py-1 text-xs font-semibold text-slate-600">
                            {service.subCategory}
                        </span>
                    </div>

                    <h1 className="mb-5 text-3xl font-black leading-[1.15] tracking-tight text-[#1e3a8a] sm:text-4xl">
                        {service.title}
                    </h1>

                    <p className="mb-8 text-base leading-snug text-slate-600 sm:text-lg">
                        {service.description}
                    </p>

                    <div className="mb-8">
                        <h2 className="mb-4 text-lg font-black text-[#1e3a8a]">
                            Как мы решаем эту задачу для вашего бизнеса
                        </h2>
                        <ul className="space-y-3">
                            <li className="flex items-start gap-3 rounded-2xl border border-slate-100 bg-slate-50/50 p-4 text-sm leading-snug text-[#0f172a]">
                                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-xs font-bold text-emerald-700">
                                    ✓
                                </span>
                                <span>
                                    Проводим экспресс-аудит текущего участка учета и выявляем точки налогового или финансового риска за 1 рабочий день.
                                </span>
                            </li>
                            <li className="flex items-start gap-3 rounded-2xl border border-slate-100 bg-slate-50/50 p-4 text-sm leading-snug text-[#0f172a]">
                                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-xs font-bold text-emerald-700">
                                    ✓
                                </span>
                                <span>
                                    Настраиваем отраслевые регламенты в 1С и берем на себя регулярный контроль документов, расчетов и отчетности.
                                </span>
                            </li>
                            <li className="flex items-start gap-3 rounded-2xl border border-slate-100 bg-slate-50/50 p-4 text-sm leading-snug text-[#0f172a]">
                                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-xs font-bold text-emerald-700">
                                    ✓
                                </span>
                                <span>
                                    Закрепляем 100% финансовую ответственность за корректность расчетов и отсутствие штрафов в договоре с ООО «БАЛТЭКС».
                                </span>
                            </li>
                        </ul>
                    </div>

                    <div className="mb-8 grid grid-cols-1 gap-4 rounded-2xl bg-slate-50 p-6 sm:grid-cols-3">
                        <div>
                            <div className="mb-1 text-xs font-bold uppercase tracking-wider text-[#0070f3]">
                                Ответственность
                            </div>
                            <p className="text-sm font-semibold leading-snug text-[#0f172a]">
                                100% финансовая гарантия по договору
                            </p>
                        </div>
                        <div>
                            <div className="mb-1 text-xs font-bold uppercase tracking-wider text-[#0070f3]">
                                Срок внедрения
                            </div>
                            <p className="text-sm font-semibold leading-snug text-[#0f172a]">
                                Экспресс-аудит и старт за 1–3 рабочих дня
                            </p>
                        </div>
                        <div>
                            <div className="mb-1 text-xs font-bold uppercase tracking-wider text-[#0070f3]">
                                Формат работы
                            </div>
                            <p className="text-sm font-semibold leading-snug text-[#0f172a]">
                                Входит в пакет сопровождения или отдельно
                            </p>
                        </div>
                    </div>

                    <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                        <Link
                            href="/consultation"
                            className="inline-block rounded-xl bg-[#1e3a8a] px-8 py-4 text-center text-sm font-bold text-white shadow-md transition-all hover:bg-[#172554]"
                        >
                            Обсудить задачу с экспертом
                        </Link>
                        <Link
                            href={`/services/${categorySlug}`}
                            className="inline-block rounded-xl border border-slate-200 bg-white px-6 py-4 text-center text-sm font-bold text-[#1e3a8a] transition-all hover:bg-slate-50"
                        >
                            ← Все услуги направления
                        </Link>
                    </div>
                </article>
                {relatedIndustryServices.length > 0 && (
                    <section className="mb-16 rounded-3xl border border-slate-200/80 bg-white p-8 shadow-sm">
                        <h2 className="mb-5 text-lg font-black text-[#1e3a8a] sm:text-xl">
                            Другие услуги направления «{service.categoryName}»
                        </h2>
                        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                            {relatedIndustryServices.map((rel) => (
                                <Link
                                    key={rel.id}
                                    href={`/services/${rel.categorySlug}/${rel.slug}`}
                                    className="group flex flex-col justify-between rounded-2xl border border-slate-200/70 bg-slate-50/50 p-5 transition-all hover:border-[#0070f3]/40 hover:bg-white hover:shadow-sm"
                                >
                                    <div>
                                        <span className="mb-1.5 inline-block text-[10px] font-bold uppercase tracking-wider text-[#0070f3]">
                                            {rel.subCategory}
                                        </span>
                                        <h3 className="mb-2 text-sm font-bold leading-snug text-[#1e3a8a] group-hover:text-[#0070f3]">
                                            {rel.title}
                                        </h3>
                                    </div>
                                    <span className="mt-3 text-xs font-bold text-[#0070f3]">
                                        Подробнее ➔
                                    </span>
                                </Link>
                            ))}
                        </div>
                    </section>
                )}

                <section>
                    <ContactForm />
                </section>
            </div>
        </div>
    );
}
