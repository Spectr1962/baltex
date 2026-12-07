"use client";

import { useState } from "react";

const WORK_STEPS = [
    {
        step: "01",
        title: "Экспресс-аудит базы за 1 день",
        desc: "Бесплатно проверяем текущее состояние 1С, сверяем сальдо ЕНС и выявляем скрытые налоговые риски до подписания договора.",
    },
    {
        step: "02",
        title: "Фиксированная цена в договоре",
        desc: "Рассчитываем прозрачный тариф под ваши реальные обороты и количество операций без скрытых доплат в конце квартала.",
    },
    {
        step: "03",
        title: "100% страховка от штрафов",
        desc: "Закрепляем в договоре полную материальную ответственность: если ошибка произошла по нашей вине, компенсируем пени и штрафы.",
    },
    {
        step: "04",
        title: "Выделенная команда на связи",
        desc: "За вами закрепляются главный бухгалтер, специалист по первичке и налоговый юрист в отдельном чате Telegram.",
    },
];

const FAQ_ITEMS = [
    {
        question: "Как происходит передача дел от предыдущего бухгалтера?",
        answer: "Мы берём весь процесс на себя: запрашиваем у прошлого специалиста выгрузку базы 1С, сданные декларации и первичные документы, проводим экспресс-сверку с налоговой инспекцией (ЕНС) и мягко принимаем дела без остановки текущих платежей вашего бизнеса.",
    },
    {
        question: "Несёте ли вы финансовую ответственность за ошибки и штрафы?",
        answer: "Да, это ключевое условие нашего договора. ООО «БАЛТЭКС» работает с 2010 года и несёт 100% финансовую ответственность за своевременность сдачи отчётности и корректность расчёта налогов. Любые санкции, возникшие по нашей вине, мы возмещаем за свой счёт.",
    },
    {
        question: "Работаете ли вы с НДС на УСН и новыми налоговыми правилами?",
        answer: "Да, наши налоговые эксперты ведут компании на УСН с НДС (5%, 7% и 22%), помогают законно выбрать наиболее выгодную ставку с учётом входного НДС от поставщиков и контролируют лимиты выручки в режиме реального времени.",
    },
    {
        question: "Что делать, если бухгалтерия не велась несколько месяцев или в базе хаос?",
        answer: "В этом случае мы подключаем услугу экспресс-восстановления учёта: за 2–5 дней проводим ревизию банковских выписок и закрывающих документов, восстанавливаем недостающие проводки, пересчитываем налоги и подаём уточнённые декларации.",
    },
    {
        question: "Вы работаете только в Санкт-Петербурге и Москве или по всей России?",
        answer: "Мы сопровождаем клиентов из любого региона России. Вся работа выстроена в облачной 1С и системах электронного документооборота (ЭДО), а связь с закреплённой командой бухгалтеров и налоговых юристов поддерживается в оперативном чате.",
    },
    {
        question: "Можно ли заказать разовую услугу, например сдачу отчётности или разблокировку по 115-ФЗ?",
        answer: "Конечно. Помимо комплексного абонентского сопровождения, вы можете обратиться за разовой помощью: сдать нулевую или квартальную декларацию, подготовить ответ на требование ФНС, пройти банковский комплаенс по 115-ФЗ или разработать финансовую модель.",
    },
];
export function ServicesSeoFaq() {
    const [openIndex, setOpenIndex] = useState<number | null>(0);

    const faqJsonLd = {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: FAQ_ITEMS.map((item) => ({
            "@type": "Question",
            name: item.question,
            acceptedAnswer: {
                "@type": "Answer",
                text: item.answer,
            },
        })),
    };

    return (
        <div className="mt-24 space-y-20">
            {/* Микроразметка Schema.org FAQPage для расширенных сниппетов Яндекса и Google */}
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
            />

            {/* Блок 1: 4 шага работы и финансовые гарантии */}
            <section className="rounded-3xl border border-slate-200/80 bg-white p-8 shadow-sm sm:p-12">
                <div className="mb-10 max-w-3xl">
                    <span className="mb-3 inline-block rounded-full bg-[#1e3a8a]/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#1e3a8a]">
                        Стандарты работы с 2010 года
                    </span>
                    <h2 className="mb-3 text-2xl font-black tracking-tight text-[#1e3a8a] sm:text-4xl">
                        Как мы подключаем ваш бизнес и защищаем от рисков
                    </h2>
                    <p className="text-sm leading-snug text-slate-600 sm:text-base">
                        Работаем с компаниями и ИП по всей России (ООО «БАЛТЭКС», ОГРН 1107847183465) с прозрачным ценообразованием и юридической защитой при проверках.
                    </p>
                </div>

                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
                    {WORK_STEPS.map((item) => (
                        <div
                            key={item.step}
                            className="rounded-2xl border border-slate-200/70 bg-slate-50/60 p-6 transition-all hover:border-[#0070f3]/30 hover:bg-white hover:shadow-sm"
                        >
                            <span className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#1e3a8a] text-xs font-black text-white">
                                {item.step}
                            </span>
                            <h3 className="mb-2 text-base font-black leading-snug text-[#1e3a8a]">
                                {item.title}
                            </h3>
                            <p className="text-xs leading-snug text-slate-600">
                                {item.desc}
                            </p>
                        </div>
                    ))}
                </div>
            </section>
            {/* Блок 2: Частые вопросы предпринимателей (FAQ) */}
            <section className="rounded-3xl border border-slate-200/80 bg-white p-8 shadow-sm sm:p-12">
                <div className="mb-8 max-w-3xl">
                    <span className="mb-3 inline-block rounded-full bg-[#0070f3]/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#0070f3]">
                        Ответы экспертов
                    </span>
                    <h2 className="mb-3 text-2xl font-black tracking-tight text-[#1e3a8a] sm:text-4xl">
                        Частые вопросы о бухгалтерском и налоговом сопровождении
                    </h2>
                    <p className="text-sm leading-snug text-slate-600 sm:text-base">
                        Собрали ответы на ключевые вопросы собственников при передаче бухгалтерии на аутсорсинг или заказе разовых налоговых услуг.
                    </p>
                </div>

                <div className="divide-y divide-slate-100 rounded-2xl border border-slate-200/70 bg-slate-50/40">
                    {FAQ_ITEMS.map((item, idx) => {
                        const isOpen = openIndex === idx;
                        return (
                            <div key={item.question} className="px-6 py-5">
                                <button
                                    type="button"
                                    onClick={() =>
                                        setOpenIndex(isOpen ? null : idx)
                                    }
                                    aria-expanded={isOpen}
                                    className="flex w-full items-center justify-between gap-4 text-left"
                                >
                                    <span className="text-sm font-black leading-snug text-[#1e3a8a] sm:text-base">
                                        {item.question}
                                    </span>
                                    <span
                                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-slate-200 bg-white text-[#0070f3] transition-transform duration-200 ${isOpen ? "rotate-180 bg-[#0070f3]/10" : ""
                                            }`}
                                    >
                                        <svg
                                            className="h-4 w-4"
                                            fill="none"
                                            stroke="currentColor"
                                            viewBox="0 0 24 24"
                                        >
                                            <path
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                strokeWidth={2.4}
                                                d="M19 9l-7 7-7-7"
                                            />
                                        </svg>
                                    </span>
                                </button>

                                {isOpen && (
                                    <p className="mt-3 pr-8 text-xs leading-relaxed text-slate-600 sm:text-sm">
                                        {item.answer}
                                    </p>
                                )}
                            </div>
                        );
                    })}
                </div>
            </section>
        </div>
    );
}
