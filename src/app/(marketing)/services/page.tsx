import type { Metadata } from "next";
import Link from "next/link";
import { api, HydrateClient } from "~/trpc/server";

export const metadata: Metadata = {
    title: "Отраслевые бухгалтерские услуги",
    description:
        "Комплексное бухгалтерское сопровождение, оптимизация налогов и защита от доначислений ФНС для маркетплейсов, производства, инфобизнеса и стартапов.",
};

export default async function ServicesPage() {
    // Предзагружаем все 52 услуги из tRPC роутера
    void api.services.getAll.prefetch();
    const allServices = await api.services.getAll();

    // Конфигурация 4 сегментов из вашего документа с фирменным свечением
    const segments = [
        {
            slug: "marketplaces",
            name: "Для маркетплейсов",
            badge: "Ozon, Яндекс Маркет, WB от 1 млн/мес",
            desc: "Расчет налогов УСН и НДС со всей суммы продаж до вычета комиссий площадок. Контроль лимитов выручки, учет возвратов, компенсаций и реальной прибыли.",
            glowColor:
                "group-hover:border-purple-500/30 group-hover:shadow-[0_0_30px_rgba(168,85,247,0.15)]",
            badgeStyle: "bg-purple-950/50 text-purple-400 border-purple-900/50",
        },
        {
            slug: "manufacturing",
            name: "Для производства",
            badge: "Заводы, фабрики, цеха",
            desc: "Точная калькуляция себестоимости продукции, учет НЗП и сырья по ФИФО. Сменный кадровый учет, льготные взносы 15% и защита от разрывов по НДС.",
            glowColor:
                "group-hover:border-amber-500/30 group-hover:shadow-[0_0_30px_rgba(245,158,11,0.15)]",
            badgeStyle: "bg-amber-950/50 text-amber-400 border-amber-900/50",
        },
        {
            slug: "infobusiness",
            name: "Для инфобизнеса",
            badge: "Онлайн-школы, продюсеры, блогеры",
            desc: "Налоговая амнистия при отказе от дробления, легальное разделение потоков продюсера и эксперта, интеграция GetCourse, онлайн-касс и защита по 115-ФЗ.",
            glowColor:
                "group-hover:border-blue-500/30 group-hover:shadow-[0_0_30px_rgba(0,112,243,0.2)]",
            badgeStyle: "bg-blue-950/50 text-blue-400 border-blue-900/50",
        },
        {
            slug: "startups",
            name: "Для стартапов",
            badge: "Серийные предприниматели & Основатели",
            desc: "Финансовые модели, юнит-экономика (CAC, LTV), защита от кассовых разрывов. Постановка ПО, сайтов и патентов на баланс в качестве НМА и учет долей.",
            glowColor:
                "group-hover:border-emerald-500/30 group-hover:shadow-[0_0_30px_rgba(16,185,129,0.15)]",
            badgeStyle:
                "bg-emerald-950/50 text-emerald-400 border-emerald-900/50",
        },
    ];
    return (
        <HydrateClient>
            <div className="min-h-screen bg-black text-white selection:bg-[#0070f3]/30 selection:text-white">
                <div className="container mx-auto px-6 py-20 max-w-6xl">
                    {/* Заголовок страницы */}
                    <div className="text-center max-w-3xl mx-auto mb-20">
                        <span className="text-xs font-bold text-[#0070f3] uppercase tracking-widest bg-[#0070f3]/5 px-4 py-2 rounded-full border border-[#0070f3]/10 inline-block mb-4">
                            Экспертный консалтинг
                        </span>
                        <h1 className="text-4xl sm:text-5xl font-black tracking-tight mb-6 leading-[1.1] text-white">
                            Отраслевые бухгалтерские решения
                        </h1>
                        <p className="text-lg sm:text-xl text-white/50 font-normal leading-relaxed">
                            Мы не ведем «абстрактный учет». Наше агентство глубоко специализируется на четырех сложнейших направлениях бизнеса, гарантируя абсолютную налоговую безопасность.
                        </p>
                    </div>

                    {/* Сетка широкоформатных карточек сегментов */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-20">
                        {segments.map((segment) => {
                            const segmentServices = allServices.filter(
                                (s) => s.categorySlug === segment.slug
                            );

                            // Собираем уникальные подразделы (subCategory) внутри сегмента
                            const subCategories = Array.from(
                                new Set(segmentServices.map((s) => s.subCategory))
                            );

                            return (
                                <div
                                    key={segment.slug}
                                    className={`group border border-white/5 bg-white/[0.01] rounded-3xl p-8 flex flex-col justify-between transition-all duration-300 ${segment.glowColor}`}
                                >
                                    <div>
                                        {/* Бейдж и стрелка */}
                                        <div className="flex items-center justify-between mb-6">
                                            <span
                                                className={`text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full border ${segment.badgeStyle}`}
                                            >
                                                {segment.badge}
                                            </span>
                                            <svg
                                                className="w-5 h-5 text-white/20 group-hover:text-[#0070f3] transform group-hover:translate-x-1 group-hover:-translate-y-1 transition-all duration-300"
                                                fill="none"
                                                stroke="currentColor"
                                                viewBox="0 0 24 24"
                                            >
                                                <path
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                    strokeWidth="2"
                                                    d="M14 5l7 7m0 0l-7 7m7-7H3"
                                                />
                                            </svg>
                                        </div>

                                        <h2 className="text-2xl font-black tracking-tight text-white mb-3">
                                            {segment.name}
                                        </h2>

                                        <p className="text-sm text-white/50 leading-relaxed mb-8 border-b border-white/5 pb-6">
                                            {segment.desc}
                                        </p>

                                        {/* Вывод услуг, сгруппированных по подразделам из вашего документа */}
                                        <div className="space-y-6 mb-8">
                                            {subCategories.map((subCat) => {
                                                const items = segmentServices.filter(
                                                    (s) => s.subCategory === subCat
                                                );

                                                return (
                                                    <div key={subCat} className="space-y-3">
                                                        <span className="text-[11px] font-bold uppercase tracking-wider text-white/40 block">
                                                            {subCat}:
                                                        </span>
                                                        <div className="space-y-2.5">
                                                            {items.map((service) => (
                                                                <Link
                                                                    key={service.id}
                                                                    href={`/services/${service.categorySlug}/${service.slug}`}
                                                                    className="flex items-start gap-3 group/item text-sm text-white/75 hover:text-white transition-colors duration-150"
                                                                >
                                                                    <span className="text-[#0070f3] font-bold mt-0.5 group-hover/item:translate-x-0.5 transition-transform duration-150">
                                                                        ➔
                                                                    </span>
                                                                    <span className="underline decoration-white/10 hover:decoration-[#0070f3] transition-colors duration-150 leading-snug">
                                                                        {service.title}
                                                                    </span>
                                                                </Link>
                                                            ))}
                                                        </div>
                                                    </div>
                                                );
                                            })}
                                        </div>
                                    </div>

                                    {/* Кнопка перехода на страницу направления */}
                                    <div className="pt-4 mt-auto">
                                        <Link
                                            href={`/services/${segment.slug}`}
                                            className="w-full block text-center bg-white/5 hover:bg-[#0070f3] text-white font-semibold text-sm py-3.5 rounded-xl border border-white/5 hover:border-[#0070f3] transition-all duration-200 shadow-sm"
                                        >
                                            Посмотреть тарифы направления
                                        </Link>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>
        </HydrateClient>
    );
}
