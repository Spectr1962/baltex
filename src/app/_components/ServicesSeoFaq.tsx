"use client";

import { useState } from "react";
import { ConsultationModal } from "./ConsultationModal";
import { reachYmGoal } from "./YandexMetrika";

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
        tag: "Передача дел",
        question: "Как происходит передача дел от предыдущего бухгалтера?",
        answer: "Мы берём весь процесс на себя: запрашиваем у прошлого специалиста выгрузку базы 1С, сданные декларации и первичные документы, проводим экспресс-сверку с налоговой инспекцией (ЕНС) и мягко принимаем дела без остановки текущих платежей вашего бизнеса.",
    },
    {
        tag: "Страховка в договоре",
        question: "Несёте ли вы финансовую ответственность за ошибки и штрафы?",
        answer: "Да, это ключевое условие нашего договора. ООО «БАЛТЭКС» работает с 2010 года и несёт 100% финансовую ответственность за своевременность сдачи отчётности и корректность расчёта налогов. Любые санкции, возникшие по нашей вине, мы возмещаем за свой счёт.",
    },
    {
        tag: "УСН и НДС 2026",
        question: "Работаете ли вы с НДС на УСН и новыми налоговыми правилами?",
        answer: "Да, наши налоговые эксперты ведут компании на УСН с НДС (5%, 7% и 22%), помогают законно выбрать наиболее выгодную ставку с учётом входного НДС от поставщиков и контролируют лимиты выручки в режиме реального времени.",
    },
    {
        tag: "Восстановление 1С",
        question: "Что делать, если бухгалтерия не велась несколько месяцев или в базе хаос?",
        answer: "В этом случае мы подключаем услугу экспресс-восстановления учёта: за 2–5 дней проводим ревизию банковских выписок и закрывающих документов, восстанавливаем недостающие проводки, пересчитываем налоги и подаём уточнённые декларации.",
    },
    {
        tag: "Онлайн по всей РФ",
        question: "Вы работаете только в Санкт-Петербурге и Москве или по всей России?",
        answer: "Мы сопровождаем клиентов из любого региона России. Вся работа выстроена в облачной 1С и системах электронного документооборота (ЭДО), а связь с закреплённой командой бухгалтеров и налоговых юристов поддерживается в оперативном чате.",
    },
    {
        tag: "Разовые задачи",
        question: "Можно ли заказать разовую услугу, например сдачу отчётности или разблокировку по 115-ФЗ?",
        answer: "Конечно. Помимо комплексного абонентского сопровождения, вы можете обратиться за разовой помощью: сдать нулевую или квартальную декларацию, подготовить ответ на требование ФНС, пройти банковский комплаенс по 115-ФЗ или разработать финансовую модель.",
    },
];

export function ServicesSeoFaq() {
    const [openIndex, setOpenIndex] = useState<number | null>(0);
    const [isQuestionModalOpen, setIsQuestionModalOpen] = useState(false);

    const handleAskQuestion = () => {
        reachYmGoal("services_faq_ask_click");
        setIsQuestionModalOpen(true);
    };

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
        <>
            <div className="mt-16 space-y-16 sm:mt-20 sm:space-y-20">
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
                />

                {/* Блок 1: 4 шага работы и финансовые гарантии */}
                <section className="rounded-[32px] border border-white/95 bg-white/80 p-5 shadow-[0_18px_45px_rgba(30,58,138,0.06),inset_0_1px_0_rgba(255,255,255,1)] backdrop-blur-2xl sm:p-8 lg:p-10">
                    <div className="mb-6 max-w-3xl border-b border-slate-200/70 pb-4 sm:mb-8">
                        <span className="mb-1.5 inline-block rounded-full bg-[#0070f3]/10 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#0070f3]">
                            Стандарты работы с 2010 года
                        </span>
                        <h2 className="mb-2 text-2xl font-black leading-[1.1] tracking-tight text-[#1e3a8a] sm:text-4xl">
                            Как мы подключаем ваш бизнес и защищаем от рисков
                        </h2>
                        <p className="text-xs leading-[1.28] text-slate-600 sm:text-base">
                            Работаем с компаниями и ИП по всей России (ООО «БАЛТЭКС», ОГРН 1107847183465) с прозрачным ценообразованием и юридической защитой при проверках.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-4">
                        {WORK_STEPS.map((item) => (
                            <div
                                key={item.step}
                                className="rounded-[24px] border border-slate-200/75 bg-white/95 p-5 shadow-[0_6px_18px_rgba(30,58,138,0.03)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0070f3]/45 hover:shadow-[0_12px_26px_rgba(0,112,243,0.08)]"
                            >
                                <span className="mb-3 inline-flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#1e3a8a] to-[#0070f3] text-xs font-black text-white shadow-xs">
                                    {item.step}
                                </span>
                                <h3 className="mb-1.5 text-sm font-black leading-[1.16] text-[#1e3a8a] sm:text-base">
                                    {item.title}
                                </h3>
                                <p className="text-xs leading-[1.26] text-slate-600">
                                    {item.desc}
                                </p>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Блок 2: Частые вопросы предпринимателей (FAQ) */}
                <section className="relative">
                    <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12 lg:gap-8">
                        <div className="lg:sticky lg:top-24 lg:col-span-4">
                            <span className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#0070f3]">
                                Ответы экспертов
                            </span>
                            <h2 className="mb-2.5 text-2xl font-black leading-[1.1] tracking-tight text-[#1e3a8a] sm:text-3xl">
                                Частые вопросы о сопровождении
                            </h2>
                            <p className="text-xs leading-[1.32] text-slate-600 sm:text-sm lg:mb-5">
                                Собрали ответы на ключевые вопросы собственников при передаче бухгалтерии на аутсорсинг или заказе разовых налоговых услуг.
                            </p>

                            <div className="hidden rounded-[26px] border border-white/95 bg-white/85 p-5 shadow-[0_12px_32px_rgba(30,58,138,0.06),inset_0_1px_0_rgba(255,255,255,1)] backdrop-blur-2xl lg:block">
                                <div className="mb-1.5 text-sm font-black leading-tight text-[#1e3a8a]">
                                    Не нашли ответ на свой вопрос?
                                </div>
                                <p className="mb-4 text-xs leading-[1.28] text-slate-500">
                                    Опишите вашу ситуацию — профильный эксперт перезвонит за 15 минут с решением.
                                </p>
                                <button
                                    type="button"
                                    onClick={handleAskQuestion}
                                    className="inline-flex h-10 w-full items-center justify-center rounded-full bg-[#1e3a8a] px-5 text-xs font-bold text-white shadow-[0_6px_16px_rgba(30,58,138,0.18)] transition-all hover:bg-[#0070f3] active:scale-95"
                                >
                                    Задать свой вопрос
                                </button>
                            </div>
                        </div>

                        <div className="space-y-3 lg:col-span-8">
                            {FAQ_ITEMS.map((item, idx) => {
                                const isOpen = openIndex === idx;
                                return (
                                    <div
                                        key={item.question}
                                        className={`overflow-hidden rounded-[24px] border transition-all duration-300 backdrop-blur-xl ${isOpen
                                                ? "border-[#0070f3]/45 bg-white/95 shadow-[0_12px_30px_rgba(0,112,243,0.08)]"
                                                : "border-white/90 bg-white/80 shadow-[0_6px_18px_rgba(30,58,138,0.04)] hover:bg-white/95"
                                            }`}
                                    >
                                        <button
                                            type="button"
                                            onClick={() =>
                                                setOpenIndex(isOpen ? null : idx)
                                            }
                                            aria-expanded={isOpen}
                                            className="flex w-full items-center justify-between gap-4 p-4 text-left focus:outline-none sm:p-5"
                                        >
                                            <div className="pr-2">
                                                <span className="mb-1.5 inline-block rounded-full bg-[#0070f3]/10 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#0070f3]">
                                                    {item.tag}
                                                </span>
                                                <h3
                                                    className={`text-sm font-black leading-[1.18] tracking-tight transition-colors sm:text-base ${isOpen
                                                            ? "text-[#0070f3]"
                                                            : "text-[#1e3a8a]"
                                                        }`}
                                                >
                                                    {item.question}
                                                </h3>
                                            </div>

                                            <span
                                                className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-all duration-300 ${isOpen
                                                        ? "rotate-180 bg-[#0070f3] text-white shadow-xs"
                                                        : "bg-slate-100 text-[#1e3a8a]"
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

                                        <div
                                            className={`overflow-hidden transition-all duration-300 ease-in-out ${isOpen
                                                    ? "max-h-[420px] border-t border-slate-100 opacity-100"
                                                    : "max-h-0 opacity-0"
                                                }`}
                                        >
                                            <div className="px-4 pt-3 pb-4 text-xs leading-[1.34] text-slate-600 sm:px-5 sm:pb-5 sm:text-sm">
                                                {item.answer}
                                            </div>
                                        </div>
                                    </div>
                                );
                            })}

                            {/* Мобильная карточка «Не нашли ответ?» — расположена после списка ответов */}
                            <div className="mt-5 rounded-[26px] border border-white/95 bg-white/85 p-5 shadow-[0_12px_32px_rgba(30,58,138,0.06),inset_0_1px_0_rgba(255,255,255,1)] backdrop-blur-2xl lg:hidden">
                                <div className="mb-1.5 text-sm font-black leading-tight text-[#1e3a8a]">
                                    Не нашли ответ на свой вопрос?
                                </div>
                                <p className="mb-4 text-xs leading-[1.28] text-slate-500">
                                    Опишите вашу ситуацию — профильный эксперт перезвонит за 15 минут с решением.
                                </p>
                                <button
                                    type="button"
                                    onClick={handleAskQuestion}
                                    className="inline-flex h-11 w-full items-center justify-center rounded-full bg-[#1e3a8a] px-5 text-xs font-bold text-white shadow-[0_6px_16px_rgba(30,58,138,0.18)] transition-all hover:bg-[#0070f3] active:scale-95"
                                >
                                    Задать свой вопрос
                                </button>
                            </div>
                        </div>
                    </div>
                </section>
            </div>

            <ConsultationModal
                isOpen={isQuestionModalOpen}
                onClose={() => setIsQuestionModalOpen(false)}
                questionMode
            />
        </>
    );
}

