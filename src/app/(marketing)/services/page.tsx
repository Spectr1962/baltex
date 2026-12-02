import type { Metadata } from "next";
import Link from "next/link";
import { api, HydrateClient } from "~/trpc/server";

export const metadata: Metadata = {
    title: "Отраслевые бухгалтерские услуги",
    description:
        "Пакетное бухгалтерское сопровождение для маркетплейсов, производственных компаний, инфобизнеса и стартапов.",
};

const MARKETPLACE_TIERS = [
    {
        id: "tier-1",
        title: "1 кабинет",
        subtitle: "Старт и стабильный учет",
        badge: "Ozon / WB / Яндекс Маркет",
        desc: "Полное бухгалтерское и налоговое ведение одного селлерского кабинета без расхождений в отчетах и 1С.",
        highlight: false,
    },
    {
        id: "tier-3",
        title: "До 3-х кабинетов",
        subtitle: "Оптимальный выбор",
        badge: "Популярный тариф",
        desc: "Сводный учет по нескольким площадкам или разным ИП/ООО в единой прозрачной системе с контролем реальной прибыли.",
        highlight: true,
    },
    {
        id: "tier-10",
        title: "До 10 кабинетов",
        subtitle: "Масштабирование и холдинги",
        badge: "Максимальный контроль",
        desc: "Комплексное сопровождение группы селлерских аккаунтов, автоматизация выгрузок по API и защита оборотного капитала.",
        highlight: false,
    },
];
export default async function ServicesPage() {
    void api.services.getAll.prefetch();
    const allServices = await api.services.getAll();

    // 1. МАРКЕТПЛЕЙСЫ: первые 3 — доп. услуги, остальные — входят в пакеты кабинетов
    const marketplaceServices = allServices.filter(
        (s) => s.categorySlug === "marketplaces"
    );
    const marketplaceExtraServices = marketplaceServices.slice(0, 3);
    const marketplaceIncludedServices = marketplaceServices.slice(3);

    // 2. ПРОИЗВОДСТВО: 3 пакета (без плашек с номерами подпунктов)
    const mfg = allServices.filter((s) => s.categorySlug === "manufacturing");
    const pickMfg = (indices: number[]) =>
        indices.map((i) => mfg[i]).filter((s): s is NonNullable<typeof s> => Boolean(s));

    const manufacturingPackages = [
        {
            id: "mfg-pack-1",
            title: "Пакет 1. Базовый учет и защита от ФНС",
            subtitle: "Склад, сырье, амортизация и НДС",
            badge: "Базовый контур",
            desc: "Учет сырья по ФИФО и нормирование потерь, амортизация станков, проверка поставщиков на разрывы по НДС и сопровождение проверок ФНС.",
            highlight: false,
            items: pickMfg([3, 4, 10, 12, 13]),
        },
        {
            id: "mfg-pack-2",
            title: "Пакет 2. Кадры, смены и льготный ФОТ",
            subtitle: "Весь кадровый и зарплатный контур",
            badge: "Кадры и зарплата",
            desc: "Расчет сменных графиков и ночных часов, применение пониженных страховых взносов 15%, синхронизация табелей с выработкой и защита от ГИТ.",
            highlight: true,
            items: pickMfg([6, 7, 8, 9]),
        },
        {
            id: "mfg-pack-3",
            title: "Пакет 3. Себестоимость и финансы",
            subtitle: "Калькуляция единицы продукции и НЗП",
            badge: "Управленческий учет",
            desc: "Распределение цеховых расходов, учет незавершенного производства (НЗП), комплексная переработка сырья и расчет реальной прибыли собственника.",
            highlight: false,
            items: pickMfg([0, 1, 2, 5, 11]),
        },
    ];
    // 3. ИНФОБИЗНЕС: 3 возрастающих пакета
    const info = allServices.filter((s) => s.categorySlug === "infobusiness");
    const pickInfo = (indices: number[]) =>
        indices.map((i) => info[i]).filter((s): s is NonNullable<typeof s> => Boolean(s));

    const infobusinessPackages = [
        {
            id: "info-pack-1",
            title: "Пакет 1. Кассы, возвраты и 115-ФЗ",
            subtitle: "Базовая безопасность онлайн-школы",
            badge: "Старт и безопасность",
            desc: "Синхронизация GetCourse, эквайринга и онлайн-касс с 1С, чеки по подпискам, контроль лимитов УСН, учет возвратов ученикам и комплаенс по 115-ФЗ.",
            highlight: false,
            inheritedFrom: null as string | null,
            items: pickInfo([5, 6, 7, 3, 8, 9, 11]),
        },
        {
            id: "info-pack-2",
            title: "Пакет 2. Продюсирование и партнерство",
            subtitle: "Разделение потоков эксперта и школы",
            badge: "Популярный тариф",
            desc: "Полный контур первого пакета плюс безопасная договорная модель разделения выручки продюсера и эксперта и обоснование внутригрупповых переводов.",
            highlight: true,
            inheritedFrom: "Включает всё из «Пакета 1» (7 услуг)",
            items: pickInfo([2, 4]),
        },
        {
            id: "info-pack-3",
            title: "Пакет 3. Команда, трафик и масштаб",
            subtitle: "Защита подрядчиков и рекламных бюджетов",
            badge: "Максимальный контроль",
            desc: "Максимальное сопровождение: всё из Пакета 2 плюс защита договоров с самозанятыми кураторами и закрытие расходов на рекламу, трафик и блогеров.",
            highlight: false,
            inheritedFrom: "Включает всё из «Пакета 2» (9 услуг)",
            items: pickInfo([10, 12]),
        },
    ];

    // 4. СТАРТАПЫ: 3 возрастающих пакета (индексы 0..13)
    const startups = allServices.filter((s) => s.categorySlug === "startups");
    const pickStartups = (indices: number[]) =>
        indices.map((i) => startups[i]).filter((s): s is NonNullable<typeof s> => Boolean(s));

    const startupsPackages = [
        {
            id: "startup-pack-1",
            title: "Пакет 1. Финмодель, юнит-экономика и ДДС",
            subtitle: "Запуск и защита от кассовых разрывов",
            badge: "Старт и проверка гипотез",
            desc: "Финансовый план до запуска, расчет себестоимости продажи, точки безубыточности, CAC и LTV, платежный календарь и контроль Burn Rate.",
            highlight: false,
            inheritedFrom: null as string | null,
            items: pickStartups([0, 1, 2, 3, 4, 5]),
        },
        {
            id: "startup-pack-2",
            title: "Пакет 2. Инвестиции, НМА и эквайринг",
            subtitle: "Оформление долей, ПО и массовых оплат",
            badge: "Рост и инвестиции",
            desc: "Весь контур Пакета 1 плюс разделение денег фаундеров и займов, учет долей, постановка ПО и патентов на баланс (НМА), эквайринг и продажа лицензий.",
            highlight: true,
            inheritedFrom: "Включает всё из «Пакета 1» (6 услуг)",
            items: pickStartups([6, 7, 8, 9, 10, 12, 13]),
        },
        {
            id: "startup-pack-3",
            title: "Пакет 3. Масштабирование и регионы",
            subtitle: "Открытие филиалов и расширение сети",
            badge: "Федеральный масштаб",
            desc: "Полное сопровождение из Пакета 2 плюс налоговый структурированный учет и выбор формы собственности при открытии филиалов и подразделений в регионах.",
            highlight: false,
            inheritedFrom: "Включает всё из «Пакета 2» (13 услуг)",
            items: pickStartups([11]),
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
                            Пакетные решения для маркетплейсов, производственных компаний, инфобизнеса и стартапов.
                        </p>
                    </div>

                    {/* БЛОК 1: ПРОДАВЦЫ НА МАРКЕТПЛЕЙСАХ */}
                    <section className="mb-24">
                        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
                            <div>
                                <span className="text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full border bg-purple-950/50 text-purple-400 border-purple-900/50 inline-block mb-3">
                                    Ozon, Яндекс Маркет, Wildberries
                                </span>
                                <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-white">
                                    Сопровождение продавцов на маркетплейсах
                                </h2>
                            </div>
                            <p className="text-sm text-white/50 max-w-md">
                                Базовый перечень из {marketplaceIncludedServices.length} услуг включен в каждый пакет ведения кабинетов.
                            </p>
                        </div>
                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-10">
                            {MARKETPLACE_TIERS.map((tier) => (
                                <div
                                    key={tier.id}
                                    className={`rounded-3xl p-8 flex flex-col justify-between transition-all duration-300 border ${
                                        tier.highlight
                                            ? "border-[#0070f3]/50 bg-[#0070f3]/[0.04] shadow-[0_0_40px_rgba(0,112,243,0.15)]"
                                            : "border-white/10 bg-white/[0.015] hover:border-purple-500/30"
                                    }`}
                                >
                                    <div>
                                        <div className="flex items-center justify-between gap-2 mb-5">
                                            <span
                                                className={`text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full border ${
                                                    tier.highlight
                                                        ? "bg-[#0070f3]/20 text-[#0070f3] border-[#0070f3]/30"
                                                        : "bg-white/5 text-white/60 border-white/10"
                                                }`}
                                            >
                                                {tier.badge}
                                            </span>
                                        </div>

                                        <h3 className="text-2xl sm:text-3xl font-black tracking-tight text-white mb-1">
                                            {tier.title}
                                        </h3>
                                        <p className="text-xs font-semibold text-purple-400 uppercase tracking-wider mb-4">
                                            {tier.subtitle}
                                        </p>

                                        <p className="text-sm text-white/50 leading-relaxed mb-6 pb-6 border-b border-white/10">
                                            {tier.desc}
                                        </p>

                                        <span className="text-[11px] font-bold uppercase tracking-wider text-white/40 block mb-4">
                                            Что входит в ведение ({marketplaceIncludedServices.length} услуг):
                                        </span>

                                        <ul className="space-y-3 mb-8">
                                            {marketplaceIncludedServices.map((service) => (
                                                <li key={service.id} className="flex items-start gap-2.5 text-sm">
                                                    <span className="text-[#0070f3] font-bold mt-0.5 shrink-0">
                                                        ✓
                                                    </span>
                                                    <Link
                                                        href={`/services/${service.categorySlug}/${service.slug}`}
                                                        className="text-white/75 hover:text-white underline decoration-white/10 hover:decoration-[#0070f3] transition-colors leading-snug"
                                                    >
                                                        {service.title}
                                                    </Link>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>

                                    <div className="pt-4 mt-auto">
                                        <Link
                                            href="/contacts"
                                            className={`w-full block text-center font-semibold text-sm py-3.5 rounded-xl transition-all duration-200 ${
                                                tier.highlight
                                                    ? "bg-[#0070f3] hover:bg-[#0060df] text-white shadow-lg shadow-[#0070f3]/25"
                                                    : "bg-white/5 hover:bg-[#0070f3] text-white border border-white/10 hover:border-[#0070f3]"
                                            }`}
                                        >
                                            Выбрать «{tier.title}»
                                        </Link>
                                    </div>
                                </div>
                            ))}
                        </div>
                        {marketplaceExtraServices.length > 0 && (
                            <div className="rounded-3xl border border-amber-500/20 bg-amber-500/[0.02] p-8">
                                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6 pb-5 border-b border-white/10">
                                    <div>
                                        <span className="text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-amber-500/10 text-amber-400 border border-amber-500/20 inline-block mb-2">
                                            Дополнительные услуги
                                        </span>
                                        <h3 className="text-xl font-black text-white">
                                            Услуги, не включённые в базовые пакеты ведения кабинетов
                                        </h3>
                                    </div>
                                    <span className="text-xs text-white/40">
                                        Подключаются отдельно по запросу
                                    </span>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                    {marketplaceExtraServices.map((service) => (
                                        <Link
                                            key={service.id}
                                            href={`/services/${service.categorySlug}/${service.slug}`}
                                            className="group rounded-2xl border border-white/10 bg-black/40 p-5 hover:border-amber-500/40 transition-all flex flex-col justify-between"
                                        >
                                            <div>
                                                <span className="text-[10px] font-bold uppercase tracking-wider text-amber-400/80 block mb-2">
                                                    Доп. опция
                                                </span>
                                                <h4 className="text-sm font-bold text-white group-hover:text-amber-300 transition-colors leading-snug mb-2">
                                                    {service.title}
                                                </h4>
                                                <p className="text-xs text-white/45 line-clamp-3 leading-relaxed">
                                                    {service.description}
                                                </p>
                                            </div>
                                            <span className="text-xs font-semibold text-amber-400 mt-4 inline-flex items-center gap-1">
                                                Подробнее ➔
                                            </span>
                                        </Link>
                                    ))}
                                </div>
                            </div>
                        )}
                    </section>
                    {/* БЛОК 2: ПРОИЗВОДСТВЕННЫЕ КОМПАНИИ */}
                    <section className="mb-24">
                        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
                            <div>
                                <span className="text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full border bg-amber-950/50 text-amber-400 border-amber-900/50 inline-block mb-3">
                                    Заводы, фабрики, цеха
                                </span>
                                <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-white">
                                    Сопровождение производственных компаний
                                </h2>
                            </div>
                            <p className="text-sm text-white/50 max-w-md">
                                Модульная система: выберите отдельный контур учета (склад и налоги, кадры или себестоимость) или объедините пакеты.
                            </p>
                        </div>
                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                            {manufacturingPackages.map((pkg) => (
                                <div
                                    key={pkg.id}
                                    className={`rounded-3xl p-8 flex flex-col justify-between transition-all duration-300 border ${
                                        pkg.highlight
                                            ? "border-amber-500/40 bg-amber-500/[0.03] shadow-[0_0_40px_rgba(245,158,11,0.12)]"
                                            : "border-white/10 bg-white/[0.015] hover:border-amber-500/30"
                                    }`}
                                >
                                    <div>
                                        <div className="flex items-center justify-between gap-2 mb-5">
                                            <span
                                                className={`text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full border ${
                                                    pkg.highlight
                                                        ? "bg-amber-500/20 text-amber-300 border-amber-500/30"
                                                        : "bg-white/5 text-white/60 border-white/10"
                                                }`}
                                            >
                                                {pkg.badge}
                                            </span>
                                        </div>

                                        <h3 className="text-2xl font-black tracking-tight text-white mb-1">
                                            {pkg.title}
                                        </h3>
                                        <p className="text-xs font-semibold text-amber-400 uppercase tracking-wider mb-4">
                                            {pkg.subtitle}
                                        </p>

                                        <p className="text-sm text-white/50 leading-relaxed mb-6 pb-6 border-b border-white/10">
                                            {pkg.desc}
                                        </p>

                                        <span className="text-[11px] font-bold uppercase tracking-wider text-white/40 block mb-4">
                                            В состав пакета входят ({pkg.items.length} услуг):
                                        </span>

                                        <ul className="space-y-3 mb-8">
                                            {pkg.items.map((service) => (
                                                <li key={service.id} className="flex items-start gap-2.5 text-sm">
                                                    <span className="text-amber-400 font-bold mt-0.5 shrink-0">
                                                        ✓
                                                    </span>
                                                    <Link
                                                        href={`/services/${service.categorySlug}/${service.slug}`}
                                                        className="text-white/75 hover:text-white underline decoration-white/10 hover:decoration-amber-400 transition-colors leading-snug"
                                                    >
                                                        {service.title}
                                                    </Link>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>

                                    <div className="pt-4 mt-auto">
                                        <Link
                                            href="/contacts"
                                            className={`w-full block text-center font-semibold text-sm py-3.5 rounded-xl transition-all duration-200 ${
                                                pkg.highlight
                                                    ? "bg-amber-500 hover:bg-amber-400 text-black font-bold shadow-lg shadow-amber-500/20"
                                                    : "bg-white/5 hover:bg-amber-500 hover:text-black text-white border border-white/10 hover:border-amber-500"
                                            }`}
                                        >
                                            Заказать пакет
                                        </Link>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>
                    {/* БЛОК 3: ИНФОБИЗНЕС И ОНЛАЙН-ШКОЛЫ */}
                    <section className="mb-24">
                        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
                            <div>
                                <span className="text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full border bg-blue-950/50 text-blue-400 border-blue-900/50 inline-block mb-3">
                                    Онлайн-школы, продюсеры, блогеры
                                </span>
                                <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-white">
                                    Сопровождение инфобизнеса и онлайн-школ
                                </h2>
                            </div>
                            <p className="text-sm text-white/50 max-w-md">
                                Прогрессивная линейка: каждый следующий пакет полностью включает все услуги предыдущего уровня.
                            </p>
                        </div>
                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                            {infobusinessPackages.map((pkg) => (
                                <div
                                    key={pkg.id}
                                    className={`rounded-3xl p-8 flex flex-col justify-between transition-all duration-300 border ${
                                        pkg.highlight
                                            ? "border-[#0070f3]/50 bg-[#0070f3]/[0.04] shadow-[0_0_40px_rgba(0,112,243,0.15)]"
                                            : "border-white/10 bg-white/[0.015] hover:border-blue-500/30"
                                    }`}
                                >
                                    <div>
                                        <div className="flex items-center justify-between gap-2 mb-5">
                                            <span
                                                className={`text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full border ${
                                                    pkg.highlight
                                                        ? "bg-[#0070f3]/20 text-[#0070f3] border-[#0070f3]/30"
                                                        : "bg-white/5 text-white/60 border-white/10"
                                                }`}
                                            >
                                                {pkg.badge}
                                            </span>
                                        </div>

                                        <h3 className="text-2xl font-black tracking-tight text-white mb-1">
                                            {pkg.title}
                                        </h3>
                                        <p className="text-xs font-semibold text-blue-400 uppercase tracking-wider mb-4">
                                            {pkg.subtitle}
                                        </p>

                                        <p className="text-sm text-white/50 leading-relaxed mb-6 pb-6 border-b border-white/10">
                                            {pkg.desc}
                                        </p>

                                        {pkg.inheritedFrom && (
                                            <div className="mb-5 rounded-xl bg-[#0070f3]/10 border border-[#0070f3]/25 px-4 py-3 text-xs font-bold text-[#0070f3] flex items-center gap-2">
                                                <span>➕</span>
                                                <span>{pkg.inheritedFrom}</span>
                                            </div>
                                        )}

                                        <span className="text-[11px] font-bold uppercase tracking-wider text-white/40 block mb-4">
                                            {pkg.inheritedFrom
                                                ? `Дополнительно добавляется (${pkg.items.length} услуги):`
                                                : `В состав пакета входят (${pkg.items.length} услуг):`}
                                        </span>

                                        <ul className="space-y-3 mb-8">
                                            {pkg.items.map((service) => (
                                                <li key={service.id} className="flex items-start gap-2.5 text-sm">
                                                    <span className="text-[#0070f3] font-bold mt-0.5 shrink-0">
                                                        ✓
                                                    </span>
                                                    <Link
                                                        href={`/services/${service.categorySlug}/${service.slug}`}
                                                        className="text-white/75 hover:text-white underline decoration-white/10 hover:decoration-[#0070f3] transition-colors leading-snug"
                                                    >
                                                        {service.title}
                                                    </Link>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>

                                    <div className="pt-4 mt-auto">
                                        <Link
                                            href="/contacts"
                                            className={`w-full block text-center font-semibold text-sm py-3.5 rounded-xl transition-all duration-200 ${
                                                pkg.highlight
                                                    ? "bg-[#0070f3] hover:bg-[#0060df] text-white shadow-lg shadow-[#0070f3]/25"
                                                    : "bg-white/5 hover:bg-[#0070f3] text-white border border-white/10 hover:border-[#0070f3]"
                                            }`}
                                        >
                                            Заказать пакет
                                        </Link>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>
                    {/* БЛОК 4: СТАРТАПЫ И СЕРИЙНЫЕ ПРЕДПРИНИМАТЕЛИ */}
                    <section>
                        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
                            <div>
                                <span className="text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full border bg-emerald-950/50 text-emerald-400 border-emerald-900/50 inline-block mb-3">
                                    Серийные предприниматели & Основатели
                                </span>
                                <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-white">
                                    Сопровождение стартапов и IT-проектов
                                </h2>
                            </div>
                            <p className="text-sm text-white/50 max-w-md">
                                От проверки гипотез и юнит-экономики до привлечения инвестиций, учета НМА и выхода в регионы.
                            </p>
                        </div>
                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                            {startupsPackages.map((pkg) => (
                                <div
                                    key={pkg.id}
                                    className={`rounded-3xl p-8 flex flex-col justify-between transition-all duration-300 border ${
                                        pkg.highlight
                                            ? "border-emerald-500/40 bg-emerald-500/[0.03] shadow-[0_0_40px_rgba(16,185,129,0.12)]"
                                            : "border-white/10 bg-white/[0.015] hover:border-emerald-500/30"
                                    }`}
                                >
                                    <div>
                                        <div className="flex items-center justify-between gap-2 mb-5">
                                            <span
                                                className={`text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-full border ${
                                                    pkg.highlight
                                                        ? "bg-emerald-500/20 text-emerald-300 border-emerald-500/30"
                                                        : "bg-white/5 text-white/60 border-white/10"
                                                }`}
                                            >
                                                {pkg.badge}
                                            </span>
                                        </div>

                                        <h3 className="text-2xl font-black tracking-tight text-white mb-1">
                                            {pkg.title}
                                        </h3>
                                        <p className="text-xs font-semibold text-emerald-400 uppercase tracking-wider mb-4">
                                            {pkg.subtitle}
                                        </p>

                                        <p className="text-sm text-white/50 leading-relaxed mb-6 pb-6 border-b border-white/10">
                                            {pkg.desc}
                                        </p>

                                        {pkg.inheritedFrom && (
                                            <div className="mb-5 rounded-xl bg-emerald-500/10 border border-emerald-500/25 px-4 py-3 text-xs font-bold text-emerald-400 flex items-center gap-2">
                                                <span>➕</span>
                                                <span>{pkg.inheritedFrom}</span>
                                            </div>
                                        )}

                                        <span className="text-[11px] font-bold uppercase tracking-wider text-white/40 block mb-4">
                                            {pkg.inheritedFrom
                                                ? `Дополнительно добавляется (${pkg.items.length}):`
                                                : `В состав пакета входят (${pkg.items.length} услуг):`}
                                        </span>

                                        <ul className="space-y-3 mb-8">
                                            {pkg.items.map((service) => (
                                                <li key={service.id} className="flex items-start gap-2.5 text-sm">
                                                    <span className="text-emerald-400 font-bold mt-0.5 shrink-0">
                                                        ✓
                                                    </span>
                                                    <Link
                                                        href={`/services/${service.categorySlug}/${service.slug}`}
                                                        className="text-white/75 hover:text-white underline decoration-white/10 hover:decoration-emerald-400 transition-colors leading-snug"
                                                    >
                                                        {service.title}
                                                    </Link>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>

                                    <div className="pt-4 mt-auto">
                                        <Link
                                            href="/contacts"
                                            className={`w-full block text-center font-semibold text-sm py-3.5 rounded-xl transition-all duration-200 ${
                                                pkg.highlight
                                                    ? "bg-emerald-500 hover:bg-emerald-400 text-black font-bold shadow-lg shadow-emerald-500/20"
                                                    : "bg-white/5 hover:bg-emerald-500 hover:text-black text-white border border-white/10 hover:border-emerald-500"
                                            }`}
                                        >
                                            Заказать пакет
                                        </Link>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>
                </div>
            </div>
        </HydrateClient>
    );
}
