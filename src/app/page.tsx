import type { Metadata } from "next";
import Link from "next/link";
import { api, HydrateClient } from "~/trpc/server";
import {
    GlobalSiteSearch,
    type GlobalSearchEntry,
} from "~/app/_components/GlobalSiteSearch";
import { ContactForm } from "~/app/_components/ContactForm";
import {
    SERVICE_TASK_CATEGORIES,
    buildUnifiedServicesList,
} from "./(marketing)/services/_data/service-tasks";
import { EDITORIAL_POSTS } from "./(marketing)/blog/_data/blog-posts";
import { ServicePriceCalculator } from "~/app/_components/ServicePriceCalculator";

export const metadata: Metadata = {
    title: "БАЛТЭКС — Онлайн-бухгалтерия и налоговая безопасность бизнеса по всей России",
    description:
        "Бухгалтерский аутсорсинг, законная оптимизация налогов, защита счетов по 115-ФЗ, сопровождение маркетплейсов, производства, инфобизнеса и стартапов с 100% финансовой гарантией.",
};

const INDUSTRY_CARDS = [
    {
        slug: "marketplaces",
        badge: "Ozon · Wildberries · Яндекс Маркет",
        title: "Продавцам на маркетплейсах",
        desc: "Учет продаж до вычета комиссий площадок, сверка по API с 1С, контроль порогов НДС на УСН и работа с «Честным ЗНАКом».",
    },
    {
        slug: "manufacturing",
        badge: "Заводы · Фабрики · Цеха",
        title: "Производственным компаниям",
        desc: "Калькуляция себестоимости, учет сырья по ФИФО и НЗП, сменный кадровый учет со взносами 15% и защита вычетов по НДС.",
    },
    {
        slug: "infobusiness",
        badge: "Онлайн-школы · Продюсеры · Блогеры",
        title: "Инфобизнесу и онлайн-школам",
        desc: "Интеграция GetCourse и онлайн-касс, безопасное разделение потоков эксперта и продюсера, учет возвратов и комплаенс по 115-ФЗ.",
    },
    {
        slug: "startups",
        badge: "IT-проекты · SaaS · Основатели",
        title: "Стартапам и IT-компаниям",
        desc: "Финмодели, юнит-экономика (CAC, LTV), контроль Burn Rate, постановка ПО на баланс НМА, IT-льготы и отчетность для инвесторов.",
    },
];

const BUSINESS_CASES = [
    {
        niche: "Селлер на Wildberries и Ozon",
        result: "Экономия 1,4 млн ₽/год на налогах",
        desc: "Провели аудит 3 кабинетов, перевели бизнес на льготный региональный УСН, настроили автозагрузку отчетов агента и исключили переплату налога с комиссий площадки.",
    },
    {
        niche: "Онлайн-школа (оборот 18 млн ₽/мес)",
        result: "Снятие блокировки по 115-ФЗ за 2 дня",
        desc: "Подготовили экономическое обоснование для банка, разделили финансовые потоки продюсера и экспертов и перевели 24 кураторов на безопасные договоры.",
    },
    {
        niche: "Производственный цех в СПб",
        result: "Восстановление учёта за 3 квартала",
        desc: "Навели порядок в складских остатках и НЗП, провели сверку ЕНС, подали уточненные декларации без штрафов и снизили страховые взносы до 15%.",
    },
];

const HOME_FAQS = [
    {
        question: "Чем онлайн-агентство ООО «БАЛТЭКС» отличается от штатного бухгалтера?",
        answer: "Вместо одного специалиста, который может заболеть или уволиться в разгар отчетности, на вас работает команда из главного бухгалтера, специалиста по первичке и налогового юриста. При этом стоимость обслуживания до 60% ниже содержания штата, а в договоре закреплена 100% финансовая гарантия от штрафов.",
    },
    {
        question: "Как быстро вы подключаете компанию и забираете дела у прошлого бухгалтера?",
        answer: "Подключение занимает 1 рабочий день. Мы сами запрашиваем выгрузку базы 1С и отчетность у прежнего специалиста, проводим бесплатную сверку с налоговой (ЕНС) и мягко принимаем учет без остановки платежей.",
    },
    {
        question: "Работаете ли вы с компаниями из регионов России?",
        answer: "Да, мы работаем полностью онлайн с ИП и ООО по всей России. Обмен документами идет через официальный ЭДО (Диадок, СБИС), учет ведется в облачной 1С, а связь с командой поддерживается в оперативном чате Telegram.",
    },
    {
        question: "Помогаете ли вы с НДС на УСН и защитой счетов по 115-ФЗ?",
        answer: "Да, наши налоговые консультанты рассчитывают выгодную ставку НДС (5%, 7% или 22%) под вашу структуру закупок и выстраивают прозрачную платежную дисциплину, чтобы расчетные счета оставались в «зеленой зоне» банковского контроля.",
    },
];
export default async function HomePage() {
    void api.services.getAll.prefetch();
    void api.blog.getAll.prefetch();

    const [dbServices, dbPosts] = await Promise.all([
        api.services.getAll(),
        api.blog.getAll(),
    ]);

    const unifiedServices = buildUnifiedServicesList(dbServices);

    const searchEntries: GlobalSearchEntry[] = [
        ...unifiedServices.map((s) => ({
            id: `srv-${s.id}`,
            kind: "service" as const,
            badge: s.badge,
            title: s.title,
            description: s.description,
            href: s.href,
        })),
        ...EDITORIAL_POSTS.map((p) => ({
            id: `ed-${p.slug}`,
            kind: "article" as const,
            badge: p.categoryLabel,
            title: p.title,
            description: p.excerpt,
            href: `/blog/${p.slug}`,
        })),
        ...dbPosts.map((p) => ({
            id: `dbp-${p.id}`,
            kind: "article" as const,
            badge: "Блог БАЛТЭКС",
            title: p.title,
            description: p.excerpt ?? p.content.slice(0, 140),
            href: `/blog/${p.slug}`,
        })),
    ];

    const latestPosts = EDITORIAL_POSTS.slice(0, 3);

    const homeJsonLd = [
        {
            "@context": "https://schema.org",
            "@type": "WebSite",
            name: "ООО «БАЛТЭКС»",
            url: "https://baltexx.ru",
            potentialAction: {
                "@type": "SearchAction",
                target: "https://baltexx.ru{search_term_string}",
                "query-input": "required name=search_term_string",
            },
        },
        {
            "@context": "https://schema.org",
            "@type": "AccountingService",
            name: "ООО «БАЛТЭКС»",
            url: "https://baltexx.ru",
            telephone: "+7-965-208-37-77",
            email: "baltex.ru@gmail.com",
            foundingDate: "2010",
            taxID: "7816490602",
            areaServed: "RU",
        },
        {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: HOME_FAQS.map((f) => ({
                "@type": "Question",
                name: f.question,
                acceptedAnswer: { "@type": "Answer", text: f.answer },
            })),
        },
    ];
    return (
        <HydrateClient>
            <div className="min-h-screen bg-slate-50/60 text-[#1e3a8a]">
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{
                        __html: JSON.stringify(homeJsonLd),
                    }}
                />

                <div className="container mx-auto max-w-6xl px-6 pt-6 pb-16 sm:pt-10 sm:pb-24">
                    {/* 1. HERO + ГЛОБАЛЬНЫЙ ПОИСК ПО ВСЕМУ ПРИЛОЖЕНИЮ */}
                    <section className="mb-20 rounded-[2rem] border border-slate-200/80 bg-white p-8 text-center shadow-sm sm:p-14">
                        <span className="mb-5 inline-block rounded-full border border-[#1e3a8a]/15 bg-[#1e3a8a]/5 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-[#1e3a8a]">
                            Онлайн-агентство · Работаем по всей России с 2010 года
                        </span>

                        <h1 className="mx-auto mb-5 max-w-4xl text-3xl font-black leading-[1.08] tracking-tight text-[#1e3a8a] sm:text-5xl lg:text-[54px]">
                            Бухгалтерский аутсорсинг и налоговая безопасность вашего бизнеса
                        </h1>

                        <p className="mx-auto mb-8 max-w-2xl text-base font-normal leading-snug text-slate-600 sm:text-xl">
                            Берём на себя 1С, расчёт налогов, сдачу отчётности и защиту счетов по 115-ФЗ с полной финансовой гарантией по договору.
                        </p>

                        {/* Глобальный поисковик по услугам, новостям и акциям */}
                        <div className="mb-8">
                            <GlobalSiteSearch entries={searchEntries} />
                        </div>

                        <div className="mb-10 flex flex-col justify-center gap-3.5 sm:flex-row">
                            <Link
                                href="/consultation"
                                className="rounded-xl bg-[#1e3a8a] px-8 py-4 text-sm font-bold text-white shadow-md transition-all hover:bg-[#172554]"
                            >
                                Получить бесплатный экспресс-разбор
                            </Link>
                            <Link
                                href="/services"
                                className="rounded-xl border border-slate-200 bg-slate-50/80 px-8 py-4 text-sm font-bold text-[#1e3a8a] transition-all hover:bg-slate-100"
                            >
                                Смотреть все услуги и тарифы
                            </Link>
                        </div>

                        {/* 4 фактора доверия (E-E-A-T) */}
                        <div className="grid grid-cols-2 gap-4 border-t border-slate-100 pt-8 sm:grid-cols-4">
                            <div>
                                <div className="text-2xl font-black text-[#1e3a8a] sm:text-3xl">
                                    16 лет
                                </div>
                                <div className="mt-1 text-xs font-medium text-slate-500">
                                    опыта защиты бизнеса с 2010 г.
                                </div>
                            </div>
                            <div>
                                <div className="text-2xl font-black text-[#0070f3] sm:text-3xl">
                                    100%
                                </div>
                                <div className="mt-1 text-xs font-medium text-slate-500">
                                    финансовая гарантия от штрафов
                                </div>
                            </div>
                            <div>
                                <div className="text-2xl font-black text-[#1e3a8a] sm:text-3xl">
                                    1 день
                                </div>
                                <div className="mt-1 text-xs font-medium text-slate-500">
                                    подключение и экспресс-аудит 1С
                                </div>
                            </div>
                            <div>
                                <div className="text-2xl font-black text-[#0070f3] sm:text-3xl">
                                    15 мин
                                </div>
                                <div className="mt-1 text-xs font-medium text-slate-500">
                                    среднее время ответа эксперта
                                </div>
                            </div>
                        </div>
                    </section>
                    {/* 2. БАЗОВЫЕ БИЗНЕС-РАЗДЕЛЫ ПО ЗАДАЧАМ */}
                    <section className="mb-20">
                        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                            <div>
                                <span className="mb-2 block text-xs font-bold uppercase tracking-wider text-[#0070f3]">
                                    Понятные решения для собственника
                                </span>
                                <h2 className="text-2xl font-black tracking-tight text-[#1e3a8a] sm:text-4xl">
                                    Какую задачу нужно решить прямо сейчас?
                                </h2>
                            </div>
                            <Link
                                href="/services"
                                className="text-sm font-bold text-[#0070f3] hover:text-[#1e3a8a]"
                            >
                                Все услуги и поиск ➔
                            </Link>
                        </div>

                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                            {SERVICE_TASK_CATEGORIES.map((task) => (
                                <Link
                                    key={task.slug}
                                    href={`/services/${task.slug}`}
                                    className="group flex flex-col justify-between rounded-3xl border border-slate-200/80 bg-white p-6 shadow-sm transition-all hover:border-[#0070f3]/40 hover:shadow-md"
                                >
                                    <div>
                                        <span className="mb-3 inline-block rounded-full bg-[#1e3a8a]/8 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-[#1e3a8a]">
                                            {task.badge}
                                        </span>
                                        <h3 className="mb-2 text-lg font-black leading-snug text-[#1e3a8a] group-hover:text-[#0070f3]">
                                            {task.title}
                                        </h3>
                                        <p className="mb-4 text-xs leading-snug text-slate-600">
                                            {task.description}
                                        </p>
                                    </div>
                                    <span className="text-xs font-bold text-[#0070f3]">
                                        Перейти к услугам ➔
                                    </span>
                                </Link>
                            ))}
                        </div>
                    </section>

                    {/* 3. ОТРАСЛЕВАЯ СПЕЦИАЛИЗАЦИЯ */}
                    <section className="mb-20">
                        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                            <div>
                                <span className="mb-2 block text-xs font-bold uppercase tracking-wider text-[#0070f3]">
                                    Углублённая экспертиза в нишах
                                </span>
                                <h2 className="text-2xl font-black tracking-tight text-[#1e3a8a] sm:text-4xl">
                                    Отраслевые пакеты сопровождения
                                </h2>
                            </div>
                            <Link
                                href="/services#marketplaces"
                                className="text-sm font-bold text-[#0070f3] hover:text-[#1e3a8a]"
                            >
                                Сравнить тарифы ➔
                            </Link>
                        </div>

                        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                            {INDUSTRY_CARDS.map((ind) => (
                                <Link
                                    key={ind.slug}
                                    href={`/services/${ind.slug}`}
                                    className="group flex flex-col justify-between rounded-3xl border border-slate-200/80 bg-white p-7 shadow-sm transition-all hover:border-[#0070f3]/40 hover:shadow-md"
                                >
                                    <div>
                                        <span className="mb-3 inline-block rounded-full bg-blue-50 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#0070f3]">
                                            {ind.badge}
                                        </span>
                                        <h3 className="mb-2.5 text-xl font-black text-[#1e3a8a] group-hover:text-[#0070f3]">
                                            {ind.title}
                                        </h3>
                                        <p className="mb-5 text-sm leading-snug text-slate-600">
                                            {ind.desc}
                                        </p>
                                    </div>
                                    <span className="text-xs font-bold text-[#0070f3]">
                                        Открыть отраслевые решения ➔
                                    </span>
                                </Link>
                            ))}
                        </div>
                    </section>
                    
                    {/* Калькулятор */}
                    <ServicePriceCalculator />

                    {/* 4. РЕАЛЬНЫЕ КЕЙСЫ И РЕЗУЛЬТАТЫ КЛИЕНТОВ */}
                    <section className="mb-20 rounded-3xl border border-slate-200/80 bg-white p-8 shadow-sm sm:p-12">
                        <div className="mb-8 max-w-3xl">
                            <span className="mb-2 block text-xs font-bold uppercase tracking-wider text-[#0070f3]">
                                Практика ООО «БАЛТЭКС»
                            </span>
                            <h2 className="text-2xl font-black tracking-tight text-[#1e3a8a] sm:text-4xl">
                                Примеры задач, которые мы уже решили для бизнеса
                            </h2>
                        </div>

                        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                            {BUSINESS_CASES.map((item) => (
                                <div
                                    key={item.result}
                                    className="rounded-2xl border border-slate-200/70 bg-slate-50/70 p-6"
                                >
                                    <div className="mb-2 text-xs font-bold uppercase tracking-wider text-slate-400">
                                        {item.niche}
                                    </div>
                                    <div className="mb-3 text-lg font-black text-emerald-700">
                                        {item.result}
                                    </div>
                                    <p className="text-xs leading-snug text-slate-600 sm:text-sm">
                                        {item.desc}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* 5. АКТУАЛЬНЫЕ СТАТЬИ, НОВОСТИ 2026 И АКЦИИ */}
                    <section className="mb-20">
                        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                            <div>
                                <span className="mb-2 block text-xs font-bold uppercase tracking-wider text-[#0070f3]">
                                    База знаний и спецпредложения
                                </span>
                                <h2 className="text-2xl font-black tracking-tight text-[#1e3a8a] sm:text-4xl">
                                    Полезные разборы и акции агентства
                                </h2>
                            </div>
                            <Link
                                href="/blog"
                                className="text-sm font-bold text-[#0070f3] hover:text-[#1e3a8a]"
                            >
                                Все статьи и акции ➔
                            </Link>
                        </div>

                        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                            {latestPosts.map((post) => (
                                <Link
                                    key={post.slug}
                                    href={`/blog/${post.slug}`}
                                    className="group flex flex-col justify-between rounded-3xl border border-slate-200/80 bg-white p-6 shadow-sm transition-all hover:border-[#0070f3]/40 hover:shadow-md"
                                >
                                    <div>
                                        <span className="mb-3 inline-block rounded-full bg-[#1e3a8a]/8 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-[#1e3a8a]">
                                            {post.categoryLabel}
                                        </span>
                                        <h3 className="mb-2.5 text-base font-black leading-snug text-[#1e3a8a] group-hover:text-[#0070f3]">
                                            {post.title}
                                        </h3>
                                        <p className="mb-4 line-clamp-3 text-xs leading-snug text-slate-600">
                                            {post.excerpt}
                                        </p>
                                    </div>
                                    <span className="text-xs font-bold text-[#0070f3]">
                                        Читать материал ➔
                                    </span>
                                </Link>
                            ))}
                        </div>
                    </section>

                    {/* 6. ЧАСТЫЕ ВОПРОСЫ (FAQ) */}
                    <section className="mb-20 rounded-3xl border border-slate-200/80 bg-white p-8 shadow-sm sm:p-12">
                        <h2 className="mb-6 text-2xl font-black tracking-tight text-[#1e3a8a] sm:text-4xl">
                            Частые вопросы предпринимателей
                        </h2>
                        <div className="space-y-4">
                            {HOME_FAQS.map((faq) => (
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

                    {/* 7. ФОРМА ЗАЯВКИ */}
                    <section>
                        <ContactForm />
                    </section>
                </div>
            </div>
        </HydrateClient>
    );
}
