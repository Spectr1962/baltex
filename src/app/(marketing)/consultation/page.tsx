import type { Metadata } from "next";
import { ContactForm } from "~/app/_components/ContactForm";

export const metadata: Metadata = {
    title: "Бесплатная консультация налогового эксперта и бухгалтера | БАЛТЭКС",
    description:
        "Запишитесь на 30-минутный онлайн-разбор бизнеса с ведущим налоговым консультантом ООО «БАЛТЭКС». Аудит рисков УСН и НДС, защита по 115-ФЗ и пошаговый план действий.",
};

const CONSULTATION_TOPICS = [
    {
        badge: "Налоги и режимы",
        title: "Выбор между УСН 6%, 15%, АУСН и НДС",
        desc: "Рассчитаем налоговую нагрузку на цифрах вашего бизнеса и подскажем, как не потерять рентабельность при росте оборотов.",
    },
    {
        badge: "Банковский контроль",
        title: "Запрос банка или блокировка по 115-ФЗ",
        desc: "Разберем причины ограничений по счету, проверим структуру платежей и составим план защиты бизнеса.",
    },
    {
        badge: "Налоговые проверки",
        title: "Пришло требование из ФНС или спор по ЕНС",
        desc: "Оценим реальные риски доначислений и объясним, какие пояснения и документы нужно предоставить инспектору.",
    },
    {
        badge: "Маркетплейсы",
        title: "Учет продаж на Wildberries, Ozon и Яндекс Маркете",
        desc: "Покажем, как правильно считать налог с полной цены выкупа до вычета комиссий и сверять отчеты площадок с 1С.",
    },
    {
        badge: "Реанимация базы",
        title: "Хаос в 1С или ушел прошлый бухгалтер",
        desc: "Определим объем работ по восстановлению учета и проверим, все ли декларации сданы без штрафов.",
    },
    {
        badge: "Партнерство и штат",
        title: "Оформление команды, самозанятых и продюсеров",
        desc: "Выстроим безопасные договоры с подрядчиками и разделение финансовых потоков без риска обвинения в дроблении.",
    },
];

const CONSULTATION_FAQS = [
    {
        question: "Нужно ли заранее готовить выписку из 1С или документы к встрече?",
        answer: "Не обязательно. Для первичного 30-минутного разбора достаточно описать вашу нишу, систему налогообложения, примерный оборот и суть вопроса. Если потребуется детальный аудит базы 1С, мы подскажем, как безопасно выгрузить данные.",
    },
    {
        question: "Гарантируется ли конфиденциальность нашей беседы и цифр бизнеса?",
        answer: "Да, вся информация, которую вы озвучиваете на консультации, строго конфиденциальна. При необходимости до передачи любых документов мы подписываем соглашение о неразглашении (NDA).",
    },
    {
        question: "В каком формате проходит консультация и работаете ли вы с регионами?",
        answer: "Встреча проходит онлайн в удобном для вас формате: видеозвонок в Zoom / Telegram или аудиозвонок по телефону. Мы консультируем и сопровождаем предпринимателей из любого региона России.",
    },
    {
        question: "Что я получу по итогам 30-минутного разбора?",
        answer: "Вы получите честную оценку текущих налоговых рисков, конкретные рекомендации по оптимизации или исправлению ошибок и прозрачный расчет стоимости сопровождения, если решите передать учет нам.",
    },
];
export default function ConsultationPage() {
    const consultationJsonLd = {
        "@context": "https://schema.org",
        "@graph": [
            {
                "@type": "Service",
                name: "Бесплатная консультация налогового эксперта и бухгалтера",
                description:
                    "30-минутный персональный онлайн-разбор налоговой нагрузки, рисков по 115-ФЗ и состояния бухгалтерского учета для ИП и ООО.",
                areaServed: "RU",
                offers: {
                    "@type": "Offer",
                    price: "0",
                    priceCurrency: "RUB",
                },
                provider: {
                    "@type": "Organization",
                    name: "ООО «БАЛТЭКС»",
                    url: "https://baltexx.ru",
                },
            },
            {
                "@type": "FAQPage",
                mainEntity: CONSULTATION_FAQS.map((item) => ({
                    "@type": "Question",
                    name: item.question,
                    acceptedAnswer: {
                        "@type": "Answer",
                        text: item.answer,
                    },
                })),
            },
        ],
    };

    return (
        <div className="min-h-screen bg-slate-50/60 text-[#1e3a8a]">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify(consultationJsonLd),
                }}
            />

            <div className="container mx-auto max-w-6xl px-6 pt-4 pb-16 sm:pt-6 sm:pb-20">
                {/* Главный блок + карточка эксперта (E-E-A-T) */}
                <div className="mb-14 grid grid-cols-1 gap-8 rounded-3xl border border-slate-200/80 bg-white p-8 shadow-sm sm:p-12 lg:grid-cols-12 lg:items-center">
                    <div className="lg:col-span-7">
                        <span className="mb-4 inline-block rounded-full border border-[#1e3a8a]/15 bg-[#1e3a8a]/5 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-[#1e3a8a]">
                            Персональный разбор • Бесплатно
                        </span>
                        <h1 className="mb-4 text-3xl font-black leading-[1.1] tracking-tight text-[#1e3a8a] sm:text-5xl">
                            Экспресс-разбор вашей налоговой и бухгалтерской задачи
                        </h1>
                        <p className="mb-6 text-base leading-snug text-slate-600 sm:text-lg">
                            Оставьте заявку на 30-минутную онлайн-встречу с ведущим налоговым консультантом ООО «БАЛТЭКС». Разберем ваши вопросы простым языком, найдем точки экономии и подскажем, как защитить бизнес от штрафов.
                        </p>

                        <div className="flex flex-wrap items-center gap-3 text-xs font-bold text-slate-500">
                            <span className="rounded-full bg-emerald-50 px-3.5 py-1.5 text-emerald-700">
                                ✓ 30 минут онлайн
                            </span>
                            <span className="rounded-full bg-slate-100 px-3.5 py-1.5 text-[#1e3a8a]">
                                ✓ Без навязывания услуг
                            </span>
                            <span className="rounded-full bg-slate-100 px-3.5 py-1.5 text-[#1e3a8a]">
                                ✓ Конфиденциально (NDA)
                            </span>
                        </div>
                    </div>

                    <div className="rounded-2xl border border-slate-200/80 bg-slate-50/80 p-6 lg:col-span-5">
                        <div className="mb-3 flex items-center justify-between">
                            <span className="rounded-full bg-[#0070f3]/10 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-[#0070f3]">
                                Ведущий эксперт
                            </span>
                            <span className="text-xs font-bold text-slate-400">
                                Опыт с 2010 года
                            </span>
                        </div>
                        <div className="mb-1 text-lg font-black text-[#1e3a8a]">
                            Людмила Куракова
                        </div>
                        <p className="mb-4 text-xs font-semibold text-slate-500">
                            Руководитель практики налогового консалтинга и бухгалтерской безопасности ООО «БАЛТЭКС»
                        </p>
                        <p className="mb-5 text-xs leading-snug text-slate-600">
                            Специализируется на защите бизнеса при проверках ФНС, оптимизации УСН и НДС, разблокировке счетов по 115-ФЗ и учете для маркетплейсов, производства и онлайн-школ.
                        </p>
                        <div className="flex flex-col gap-2.5 sm:flex-row">
                            <a
                                href="#brief-form"
                                className="flex-1 rounded-xl bg-[#1e3a8a] px-4 py-3 text-center text-xs font-bold text-white shadow-xs transition-all hover:bg-[#172554]"
                            >
                                Заполнить бриф ↓
                            </a>
                            <a
                                href="https://t.me"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex-1 rounded-xl border border-slate-200 bg-white px-4 py-3 text-center text-xs font-bold text-[#0070f3] transition-all hover:border-[#0070f3]/40 hover:bg-slate-50"
                            >
                                Написать в Telegram ↗
                            </a>
                        </div>
                    </div>
                </div>
                {/* С какими вопросами обращаются чаще всего */}
                <section className="mb-14 rounded-3xl border border-slate-200/80 bg-white p-8 shadow-sm sm:p-10">
                    <div className="mb-8 max-w-3xl">
                        <span className="mb-2 inline-block rounded-full bg-[#0070f3]/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#0070f3]">
                            Реальные задачи бизнеса
                        </span>
                        <h2 className="mb-2 text-2xl font-black tracking-tight text-[#1e3a8a] sm:text-3xl">
                            С какими вопросами приходят на разбор
                        </h2>
                        <p className="text-sm leading-snug text-slate-600 sm:text-base">
                            Вы можете прийти с конкретным документом из налоговой или просто с ощущением, что платите лишние налоги.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                        {CONSULTATION_TOPICS.map((topic) => (
                            <div
                                key={topic.title}
                                className="rounded-2xl border border-slate-200/70 bg-slate-50/60 p-5 transition-all hover:border-[#0070f3]/30 hover:bg-white hover:shadow-xs"
                            >
                                <span className="mb-2 inline-block rounded-full bg-[#1e3a8a]/8 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#1e3a8a]">
                                    {topic.badge}
                                </span>
                                <h3 className="mb-2 text-base font-black leading-snug text-[#1e3a8a]">
                                    {topic.title}
                                </h3>
                                <p className="text-xs leading-snug text-slate-600">
                                    {topic.desc}
                                </p>
                            </div>
                        ))}
                    </div>
                </section>
                {/* Частые вопросы о консультации */}
                <section className="mb-14 rounded-3xl border border-slate-200/80 bg-white p-8 shadow-sm sm:p-10">
                    <h2 className="mb-6 text-2xl font-black tracking-tight text-[#1e3a8a] sm:text-3xl">
                        Частые вопросы перед консультацией
                    </h2>
                    <div className="space-y-4">
                        {CONSULTATION_FAQS.map((faq) => (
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

                {/* Форма заявки на консультацию */}
                <section id="consultation-form" className="scroll-mt-28">
                    <ContactForm />
                </section>
            </div>
        </div>
    );
}
