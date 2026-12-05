import type { Metadata } from "next";
import Link from "next/link";
import { api, HydrateClient } from "~/trpc/server";
import { ServicePackageCard } from "~/app/_components/ServicePackageCard";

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
        inheritedNote: null as string | null,
    },
    {
        id: "tier-3",
        title: "До 3-х кабинетов",
        subtitle: "Оптимальный выбор",
        badge: "Популярный тариф",
        desc: "Сводный учет по нескольким площадкам или разным ИП/ООО в единой прозрачной системе с контролем реальной прибыли.",
        highlight: true,
        inheritedNote: "* Включает все услуги пакета «1 кабинет»",
    },
    {
        id: "tier-10",
        title: "До 10 кабинетов",
        subtitle: "Масштабирование и холдинги",
        badge: "Максимальный контроль",
        desc: "Комплексное сопровождение группы селлерских аккаунтов, автоматизация выгрузок по API и защита оборотного капитала.",
        highlight: false,
        inheritedNote: "* Включает все услуги пакета «До 3-х кабинетов»",
    },
];

export default async function ServicesPage() {
    void api.services.getAll.prefetch();
    const allServices = await api.services.getAll();

    // 1. МАРКЕТПЛЕЙСЫ
    const marketplaceServices = allServices.filter(
        (s) => s.categorySlug === "marketplaces"
    );
    const marketplaceExtraServices = marketplaceServices.slice(0, 3);
    const marketplaceIncludedServices = marketplaceServices.slice(3);

    // 2. ПРОИЗВОДСТВО
    const mfg = allServices.filter((s) => s.categorySlug === "manufacturing");
    const pickMfg = (indices: number[]) =>
        indices.map((i) => mfg[i]).filter((s): s is NonNullable<typeof s> => Boolean(s));

    const manufacturingPackages = [
        {
            id: "mfg-pack-1",
            title: "Базовый учет и защита от ФНС",
            subtitle: "Склад, сырье, амортизация и НДС",
            badge: "Базовый контур",
            desc: "Учет сырья по ФИФО и нормирование потерь, амортизация станков, проверка поставщиков на разрывы по НДС и сопровождение проверок ФНС.",
            highlight: false,
            inheritedNote: null as string | null,
            items: pickMfg([3, 4, 10, 12, 13]),
        },
        {
            id: "mfg-pack-2",
            title: "Кадры, смены и льготный ФОТ",
            subtitle: "Весь кадровый и зарплатный контур",
            badge: "Кадры и зарплата",
            desc: "Расчет сменных графиков и ночных часов, применение пониженных страховых взносов 15%, синхронизация табелей с выработкой и защита от ГИТ.",
            highlight: true,
            inheritedNote: "* Включает все услуги пакета «Базовый учет и защита от ФНС»",
            items: pickMfg([6, 7, 8, 9]),
        },
        {
            id: "mfg-pack-3",
            title: "Себестоимость и финансы",
            subtitle: "Калькуляция единицы продукции и НЗП",
            badge: "Управленческий учет",
            desc: "Распределение цеховых расходов, учет незавершенного производства (НЗП), комплексная переработка сырья и расчет реальной прибыли собственника.",
            highlight: false,
            inheritedNote: "* Включает все услуги пакета «Кадры, смены и льготный ФОТ»",
            items: pickMfg([0, 1, 2, 5, 11]),
        },
    ];

    // 3. ИНФОБИЗНЕС
    const info = allServices.filter((s) => s.categorySlug === "infobusiness");
    const pickInfo = (indices: number[]) =>
        indices.map((i) => info[i]).filter((s): s is NonNullable<typeof s> => Boolean(s));

    const infobusinessPackages = [
        {
            id: "info-pack-1",
            title: "Кассы, возвраты и 115-ФЗ",
            subtitle: "Базовая безопасность онлайн-школы",
            badge: "Старт и безопасность",
            desc: "Синхронизация GetCourse, эквайринга и онлайн-касс с 1С, чеки по подпискам, контроль лимитов УСН, учет возвратов ученикам и комплаенс по 115-ФЗ.",
            highlight: false,
            inheritedNote: null as string | null,
            items: pickInfo([5, 6, 7, 3, 8, 9, 11]),
        },
        {
            id: "info-pack-2",
            title: "Продюсирование и партнерство",
            subtitle: "Разделение потоков эксперта и школы",
            badge: "Популярный тариф",
            desc: "Полный контур первого пакета плюс безопасная договорная модель разделения выручки продюсера и эксперта и обоснование внутригрупповых переводов.",
            highlight: true,
            inheritedNote: "* Включает все услуги пакета «Кассы, возвраты и 115-ФЗ»",
            items: pickInfo([2, 4]),
        },
        {
            id: "info-pack-3",
            title: "Команда, трафик и масштаб",
            subtitle: "Защита подрядчиков и рекламных бюджетов",
            badge: "Максимальный контроль",
            desc: "Максимальное сопровождение: всё из Пакета 2 плюс защита договоров с самозанятыми кураторами и закрытие расходов на рекламу, трафик и блогеров.",
            highlight: false,
            inheritedNote: "* Включает все услуги пакета «Продюсирование и партнерство»",
            items: pickInfo([10, 12]),
        },
    ];

    // 4. СТАРТАПЫ
    const startups = allServices.filter((s) => s.categorySlug === "startups");
    const pickStartups = (indices: number[]) =>
        indices.map((i) => startups[i]).filter((s): s is NonNullable<typeof s> => Boolean(s));

    const startupsPackages = [
        {
            id: "startup-pack-1",
            title: "Финмодель, юнит-экономика и ДДС",
            subtitle: "Запуск и защита от кассовых разрывов",
            badge: "Старт и проверка гипотез",
            desc: "Финансовый план до запуска, расчет себестоимости продажи, точки безубыточности, CAC и LTV, платежный календарь и контроль Burn Rate.",
            highlight: false,
            inheritedNote: null as string | null,
            items: pickStartups([0, 1, 2, 3, 4, 5]),
        },
        {
            id: "startup-pack-2",
            title: "Инвестиции, НМА и эквайринг",
            subtitle: "Оформление долей, ПО и массовых оплат",
            badge: "Рост и инвестиции",
            desc: "Весь контур Пакета 1 плюс разделение денег фаундеров и займов, учет долей, постановка ПО и патентов на баланс (НМА), эквайринг и продажа лицензий.",
            highlight: true,
            inheritedNote: "* Включает все услуги пакета «Финмодель, юнит-экономика и ДДС»",
            items: pickStartups([6, 7, 8, 9, 10, 12, 13]),
        },
        {
            id: "startup-pack-3",
            title: "Масштабирование и регионы",
            subtitle: "Открытие филиалов и расширение сети",
            badge: "Федеральный масштаб",
            desc: "Полное сопровождение из Пакета 2 плюс налоговый структурированный учет и выбор формы собственности при открытии филиалов и подразделений в регионах.",
            highlight: false,
            inheritedNote: "* Включает все услуги пакета «Инвестиции, НМА и эквайринг»",
            items: pickStartups([11]),
        },
    ];
    return (
        <HydrateClient>
            <div className="min-h-screen bg-slate-50/60 text-[#1e3a8a]">
                <div className="container mx-auto max-w-6xl px-6 py-20">
                    <div className="mx-auto mb-20 max-w-3xl text-center">
                        <span className="mb-4 inline-block rounded-full border border-[#1e3a8a]/15 bg-[#1e3a8a]/5 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-[#1e3a8a]">
                            Экспертный консалтинг
                        </span>
                        <h1 className="mb-6 text-4xl font-black leading-[1.1] tracking-tight text-[#1e3a8a] sm:text-5xl">
                            Отраслевые бухгалтерские решения
                        </h1>
                        <p className="text-lg font-normal leading-relaxed text-slate-600 sm:text-xl">
                            Пакетные решения для маркетплейсов, производственных компаний, инфобизнеса и стартапов. Нажмите на состав пакета, чтобы посмотреть полный список услуг.
                        </p>
                    </div>

                    {/* БЛОК 1: МАРКЕТПЛЕЙСЫ */}
                    <section className="mb-24">
                        <div className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
                            <div className="max-w-2xl">
                                <span className="mb-3 inline-block rounded-full bg-purple-100 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-purple-800">
                                    Ozon, Яндекс Маркет, Wildberries
                                </span>
                                <h2 className="mb-3 text-3xl font-black tracking-tight text-[#1e3a8a] sm:text-4xl">
                                    Сопровождение продавцов на маркетплейсах
                                </h2>
                                <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
                                    Освободите время для масштабирования продаж и поиска новых товаров — мы возьмем на себя идеальную сверку отчетов площадок с 1С, защиту от блокировок и контроль реальной чистой прибыли.
                                </p>
                            </div>
                            <Link
                                href="/services/marketplaces"
                                className="inline-flex shrink-0 items-center gap-1.5 text-sm font-bold text-[#0070f3] transition-colors hover:text-[#1e3a8a]"
                            >
                                <span>Все услуги направления</span>
                                <span>➔</span>
                            </Link>
                        </div>

                        <div className="mb-10 grid grid-cols-1 items-stretch gap-8 lg:grid-cols-3">
                            {MARKETPLACE_TIERS.map((tier) => (
                                <ServicePackageCard
                                    key={tier.id}
                                    badge={tier.badge}
                                    title={tier.title}
                                    subtitle={tier.subtitle}
                                    desc={tier.desc}
                                    highlight={tier.highlight}
                                    inheritedNote={tier.inheritedNote}
                                    items={marketplaceIncludedServices}
                                    buttonLabel={`Выбрать «${tier.title}»`}
                                />
                            ))}
                        </div>

                        {marketplaceExtraServices.length > 0 && (
                            <div className="rounded-3xl border border-amber-200 bg-amber-50/60 p-8 shadow-sm">
                                <div className="mb-6 flex flex-col justify-between gap-3 border-b border-amber-200/80 pb-5 sm:flex-row sm:items-center">
                                    <div>
                                        <span className="mb-2 inline-block rounded-full bg-amber-200/70 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-amber-900">
                                            Дополнительные услуги
                                        </span>
                                        <h3 className="text-xl font-black text-[#1e3a8a]">
                                            Услуги, не включённые в базовые пакеты ведения кабинетов
                                        </h3>
                                    </div>
                                    <span className="text-xs font-medium text-slate-600">
                                        Подключаются отдельно по запросу
                                    </span>
                                </div>

                                <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                                    {marketplaceExtraServices.map((service) => (
                                        <Link
                                            key={service.id}
                                            href={`/services/${service.categorySlug}/${service.slug}`}
                                            className="group flex flex-col justify-between rounded-2xl border border-amber-200/70 bg-white p-5 shadow-sm transition-all hover:border-amber-400 hover:shadow-md"
                                        >
                                            <div>
                                                <span className="mb-2 block text-[10px] font-bold uppercase tracking-wider text-amber-700">
                                                    Доп. опция
                                                </span>
                                                <h4 className="mb-2 text-sm font-bold leading-snug text-[#1e3a8a] transition-colors group-hover:text-[#0070f3]">
                                                    {service.title}
                                                </h4>
                                                <p className="line-clamp-3 text-xs leading-relaxed text-slate-600">
                                                    {service.description}
                                                </p>
                                            </div>
                                            <span className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-[#0070f3]">
                                                Подробнее ➔
                                            </span>
                                        </Link>
                                    ))}
                                </div>
                            </div>
                        )}
                    </section>
                    {/* БЛОК 2: ПРОИЗВОДСТВО */}
                    <section className="mb-24">
                        <div className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
                            <div className="max-w-2xl">
                                <span className="mb-3 inline-block rounded-full bg-amber-100 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-amber-800">
                                    Заводы, фабрики, цеха
                                </span>
                                <h2 className="mb-3 text-3xl font-black tracking-tight text-[#1e3a8a] sm:text-4xl">
                                    Сопровождение производственных компаний
                                </h2>
                                <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
                                    Управляйте рентабельностью каждого цеха на основе точных цифр: наведем порядок в складских остатках, защитим вычеты по НДС и сделаем себестоимость продукции прозрачной.
                                </p>
                            </div>
                            <Link
                                href="/services/manufacturing"
                                className="inline-flex shrink-0 items-center gap-1.5 text-sm font-bold text-[#0070f3] transition-colors hover:text-[#1e3a8a]"
                            >
                                <span>Все услуги направления</span>
                                <span>➔</span>
                            </Link>
                        </div>

                        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-3">
                            {manufacturingPackages.map((pkg) => (
                                <ServicePackageCard
                                    key={pkg.id}
                                    badge={pkg.badge}
                                    title={pkg.title}
                                    subtitle={pkg.subtitle}
                                    desc={pkg.desc}
                                    highlight={pkg.highlight}
                                    inheritedNote={pkg.inheritedNote}
                                    items={pkg.items}
                                    buttonLabel="Заказать пакет"
                                />
                            ))}
                        </div>
                    </section>

                    {/* БЛОК 3: ИНФОБИЗНЕС */}
                    <section className="mb-24">
                        <div className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
                            <div className="max-w-2xl">
                                <span className="mb-3 inline-block rounded-full bg-blue-100 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-blue-800">
                                    Онлайн-школы, продюсеры, блогеры
                                </span>
                                <h2 className="mb-3 text-3xl font-black tracking-tight text-[#1e3a8a] sm:text-4xl">
                                    Сопровождение инфобизнеса и онлайн-школ
                                </h2>
                                <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
                                    Запускайте новые потоки и масштабируйте рекламные бюджеты без страха перед налоговыми проверками и блокировками счетов по 115-ФЗ — мы выстроим легальную архитектуру вашего проекта.
                                </p>
                            </div>
                            <Link
                                href="/services/infobusiness"
                                className="inline-flex shrink-0 items-center gap-1.5 text-sm font-bold text-[#0070f3] transition-colors hover:text-[#1e3a8a]"
                            >
                                <span>Все услуги направления</span>
                                <span>➔</span>
                            </Link>
                        </div>

                        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-3">
                            {infobusinessPackages.map((pkg) => (
                                <ServicePackageCard
                                    key={pkg.id}
                                    badge={pkg.badge}
                                    title={pkg.title}
                                    subtitle={pkg.subtitle}
                                    desc={pkg.desc}
                                    highlight={pkg.highlight}
                                    inheritedNote={pkg.inheritedNote}
                                    items={pkg.items}
                                    buttonLabel="Заказать пакет"
                                />
                            ))}
                        </div>
                    </section>
                    {/* БЛОК 4: СТАРТАПЫ */}
                    <section>
                        <div className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
                            <div className="max-w-2xl">
                                <span className="mb-3 inline-block rounded-full bg-emerald-100 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-emerald-800">
                                    Серийные предприниматели & Основатели
                                </span>
                                <h2 className="mb-3 text-3xl font-black tracking-tight text-[#1e3a8a] sm:text-4xl">
                                    Сопровождение стартапов и IT-проектов
                                </h2>
                                <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
                                    Превращайте смелые идеи в устойчивый и инвестиционно привлекательный бизнес: держите под контролем Burn Rate, защищайте права на код и растите без кассовых разрывов.
                                </p>
                            </div>
                            <Link
                                href="/services/startups"
                                className="inline-flex shrink-0 items-center gap-1.5 text-sm font-bold text-[#0070f3] transition-colors hover:text-[#1e3a8a]"
                            >
                                <span>Все услуги направления</span>
                                <span>➔</span>
                            </Link>
                        </div>

                        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-3">
                            {startupsPackages.map((pkg) => (
                                <ServicePackageCard
                                    key={pkg.id}
                                    badge={pkg.badge}
                                    title={pkg.title}
                                    subtitle={pkg.subtitle}
                                    desc={pkg.desc}
                                    highlight={pkg.highlight}
                                    inheritedNote={pkg.inheritedNote}
                                    items={pkg.items}
                                    buttonLabel="Заказать пакет"
                                />
                            ))}
                        </div>
                    </section>
                </div>
            </div>
        </HydrateClient>
    );
}
