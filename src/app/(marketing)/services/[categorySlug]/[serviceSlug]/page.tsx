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
            title: universalService.title,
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
        title: service.title,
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
        return (
            <div className="min-h-screen bg-slate-50/60 text-[#1e3a8a]">
                <div className="container mx-auto max-w-6xl px-6 pt-4 pb-16 sm:pt-6 sm:pb-20">
                    <article className="mb-16 rounded-3xl border border-slate-200/80 bg-white p-8 shadow-sm sm:p-12">
                        <div className="mb-6 flex flex-wrap items-center gap-3">
                            <span className="rounded-full bg-[#1e3a8a]/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#1e3a8a]">
                                {universalService.categoryName}
                            </span>
                            <span className="rounded-full bg-slate-100 px-3.5 py-1 text-xs font-semibold text-slate-600">
                                {universalService.subCategory}
                            </span>
                        </div>

                        <h1 className="mb-6 text-3xl font-black leading-[1.15] tracking-tight text-[#1e3a8a] sm:text-4xl">
                            {universalService.title}
                        </h1>

                        <p className="mb-8 text-base leading-relaxed text-slate-600 sm:text-lg">
                            {universalService.description}
                        </p>

                        <div className="mb-8 rounded-2xl border border-slate-200/70 bg-slate-50/80 p-6">
                            <h2 className="mb-2 text-xs font-bold uppercase tracking-wider text-[#0070f3]">
                                Кому и когда это необходимо
                            </h2>
                            <p className="text-sm leading-relaxed text-[#0f172a]">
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
                                        className="flex items-start gap-3 rounded-2xl border border-slate-100 bg-slate-50/50 p-4 text-sm text-[#0f172a]"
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
                                <p className="text-sm font-semibold text-[#0f172a]">
                                    {universalService.resultSummary}
                                </p>
                            </div>
                            <div>
                                <div className="mb-1 text-xs font-bold uppercase tracking-wider text-[#0070f3]">
                                    Ответственность
                                </div>
                                <p className="text-sm font-semibold text-[#0f172a]">
                                    100% финансовая гарантия по договору
                                </p>
                            </div>
                            <div>
                                <div className="mb-1 text-xs font-bold uppercase tracking-wider text-[#0070f3]">
                                    Срок старта
                                </div>
                                <p className="text-sm font-semibold text-[#0f172a]">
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

                    <section>
                        <ContactForm />
                    </section>
                </div>
            </div>
        );
    }
    const service = await api.services.getBySlug({ serviceSlug });

    if (!service) {
        notFound();
    }

    return (
        <div className="min-h-screen bg-slate-50/60 text-[#1e3a8a]">
            <div className="container mx-auto max-w-6xl px-6 pt-4 pb-16 sm:pt-6 sm:pb-20">
                <article className="mb-16 rounded-3xl border border-slate-200/80 bg-white p-8 shadow-sm sm:p-12">
                    <div className="mb-6 flex flex-wrap items-center gap-3">
                        <span className="rounded-full bg-[#1e3a8a]/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#1e3a8a]">
                            {service.categoryName}
                        </span>
                        <span className="rounded-full bg-slate-100 px-3.5 py-1 text-xs font-semibold text-slate-600">
                            {service.subCategory}
                        </span>
                    </div>

                    <h1 className="mb-6 text-3xl font-black leading-[1.15] tracking-tight text-[#1e3a8a] sm:text-4xl">
                        {service.title}
                    </h1>

                    <p className="mb-8 text-base leading-relaxed text-slate-600 sm:text-lg">
                        {service.description}
                    </p>

                    <div className="mb-8 grid grid-cols-1 gap-4 rounded-2xl bg-slate-50 p-6 sm:grid-cols-3">
                        <div>
                            <div className="mb-1 text-xs font-bold uppercase tracking-wider text-[#0070f3]">
                                Ответственность
                            </div>
                            <p className="text-sm font-semibold text-[#0f172a]">
                                100% финансовая гарантия по договору
                            </p>
                        </div>
                        <div>
                            <div className="mb-1 text-xs font-bold uppercase tracking-wider text-[#0070f3]">
                                Срок внедрения
                            </div>
                            <p className="text-sm font-semibold text-[#0f172a]">
                                Экспресс-аудит и старт за 1–3 рабочих дня
                            </p>
                        </div>
                        <div>
                            <div className="mb-1 text-xs font-bold uppercase tracking-wider text-[#0070f3]">
                                Формат работы
                            </div>
                            <p className="text-sm font-semibold text-[#0f172a]">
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

                <section>
                    <ContactForm />
                </section>
            </div>
        </div>
    );
}
