"use client";

import { useState } from "react";
import { ConsultationModal } from "./ConsultationModal";
import { reachYmGoal } from "./YandexMetrika";

export interface FaqItem {
    tag: string;
    question: string;
    answer: string;
}

const FAQ_ITEMS: FaqItem[] = [
    {
        tag: "Гарантии и страховка",
        question: "Какую финансовую ответственность вы несёте в случае ошибок?",
        answer: "Полную материальную ответственность мы официально фиксируем в договоре сопровождения. Если по нашей вине налоговая служба выставит вам штраф или пени, агентство ООО «БАЛТЭКС» полностью компенсирует эти расходы за свой счёт. Наша профессиональная деятельность застрахована.",
    },
    {
        tag: "Передача 1С и старт",
        question: "Как происходит процесс передачи документов от старого бухгалтера?",
        answer: "Максимально незаметно для вас и за 1 рабочий день. Мы сами связываемся с вашим предыдущим бухгалтером, запрашиваем архив баз 1С, первичку и ключи ЭДО, проводим бесплатную сверку сальдо ЕНС с налоговой и принимаем учёт без остановки платежей.",
    },
    {
        tag: "Стоимость и тарифы",
        question: "Как рассчитывается и фиксируется стоимость бухгалтерского сопровождения?",
        answer: "Стоимость прозрачно зависит от системы налогообложения (УСН, АУСН, ОСНО, Патент), штата и объёма операций в месяц, а также специфики вроде маркировки «Честный ЗНАК» или валютного контроля. Итоговый тариф закрепляется в договоре без скрытых доплат за квартальную отчётность.",
    },
    {
        tag: "Проверки ФНС и 115-ФЗ",
        question: "Помогаете ли вы при требованиях ФНС, выездных проверках и рисках по 115-ФЗ?",
        answer: "Да, налоговый консалтинг и защита бизнеса — наше ключевое направление. Мы готовим обоснованные ответы на требования ФНС, сопровождаем руководителя на допросах, проверяем контрагентов на разрывы АСК НДС-2 и выстраиваем платёжную дисциплину для «зелёной зоны» банковского комплаенса.",
    },
    {
        tag: "Работа по всей РФ",
        question: "Работаете ли вы с компаниями и ИП из других регионов России?",
        answer: "Да, мы сопровождаем бизнес по всей России полностью дистанционно. Обмен первичкой идёт через официальный ЭДО (Диадок, СБИС), база 1С работает в защищённом облаке 24/7, а персональный главбух и налоговый юрист всегда на связи в выделенном чате.",
    },
];
export function FaqSection() {
    const [openIndex, setOpenIndex] = useState<number | null>(0);
    const [isModalOpen, setIsModalOpen] = useState<boolean>(false);

    const toggleFaq = (index: number) => {
        setOpenIndex((prev) => (prev === index ? null : index));
    };

    const handleAskQuestion = () => {
        reachYmGoal("faq_ask_question_click");
        setIsModalOpen(true);
    };

    const jsonLd = {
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
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
            />

            <section className="relative mb-16 sm:mb-20">
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -bottom-10 left-0 -z-10 h-72 w-72 rounded-full bg-[#0070f3]/10 blur-3xl sm:h-96 sm:w-96"
                />

                <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12 lg:gap-8">
                    {/* Левая колонка (4/12): Заголовок и карточка прямого вопроса эксперту */}
                    <div className="lg:sticky lg:top-24 lg:col-span-4">
                        <span className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#0070f3]">
                            Ответы на частые вопросы
                        </span>
                        <h2 className="mb-2.5 text-2xl font-black leading-[1.12] tracking-tight text-[#1e3a8a] sm:text-3xl">
                            Часто задаваемые вопросы
                        </h2>
                        <p className="mb-5 text-xs leading-[1.35] text-slate-600 sm:text-sm">
                            Отвечаем на главные вопросы собственников бизнеса о налогах, передаче 1С, проверках ФНС и финансовой ответственности.
                        </p>

                        <div className="rounded-[26px] border border-white/95 bg-white/85 p-5 shadow-[0_12px_32px_rgba(30,58,138,0.06),inset_0_1px_0_rgba(255,255,255,1)] backdrop-blur-2xl">
                            <div className="mb-1.5 text-sm font-black leading-tight text-[#1e3a8a]">
                                Не нашли ответ на свой вопрос?
                            </div>
                            <p className="mb-4 text-xs leading-[1.3] text-slate-500">
                                Разберём вашу ситуацию по налогам, 1С или требованиям ФНС за 15 минут.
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

                    {/* Правая колонка (8/12): Плавный интерактивный аккордеон */}
                    <div className="space-y-3 lg:col-span-8">
                        {FAQ_ITEMS.map((item, index) => {
                            const isOpen = openIndex === index;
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
                                        onClick={() => toggleFaq(index)}
                                        aria-expanded={isOpen}
                                        className="flex w-full items-center justify-between gap-4 p-4 text-left transition-colors duration-200 focus:outline-none sm:p-5"
                                    >
                                        <div className="pr-2">
                                            <span className="mb-1.5 inline-block rounded-full bg-[#0070f3]/10 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#0070f3]">
                                                {item.tag}
                                            </span>
                                            <h3
                                                className={`text-sm font-black leading-[1.2] tracking-tight transition-colors sm:text-base ${isOpen ? "text-[#0070f3]" : "text-[#1e3a8a]"
                                                    }`}
                                            >
                                                {item.question}
                                            </h3>
                                        </div>

                                        <span
                                            className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-all duration-300 ${isOpen
                                                    ? "bg-[#0070f3] text-white shadow-xs"
                                                    : "bg-slate-100 text-[#1e3a8a]"
                                                }`}
                                        >
                                            <svg
                                                className={`h-4 w-4 transform transition-transform duration-300 ${isOpen ? "rotate-180" : ""
                                                    }`}
                                                fill="none"
                                                stroke="currentColor"
                                                viewBox="0 0 24 24"
                                            >
                                                <path
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                    strokeWidth="2.5"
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
                                        <div className="px-4 pt-3 pb-4 text-xs leading-[1.38] text-slate-600 sm:px-5 sm:pb-5 sm:text-sm">
                                            {item.answer}
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            <ConsultationModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
            />
        </>
    );
}
