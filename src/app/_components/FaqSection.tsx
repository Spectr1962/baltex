"use client";

import { useState } from "react";
import { ConsultationModal } from "./ConsultationModal";
import { reachYmGoal } from "./YandexMetrika";

export interface FaqItem {
    tag: string;
    question: string;
    answer: string;
}

export const DEFAULT_FAQ_ITEMS: FaqItem[] = [
    {
        tag: "Финансовые гарантии",
        question: "Какую финансовую ответственность вы несёте в случае ошибок?",
        answer: "Полную материальную ответственность мы официально фиксируем в договоре сопровождения. Если по нашей вине налоговая служба выставит вам штраф или пени, агентство полностью компенсирует эти расходы за свой счёт. Наша профессиональная деятельность застрахована.",
    },
    {
        tag: "Старт и передача 1С",
        question: "Как происходит передача документов и базы от старого бухгалтера?",
        answer: "Максимально незаметно для вас. Мы сами связываемся с вашим предыдущим бухгалтером или аудитором, запрашиваем архив электронных баз 1С, первичную документацию и ключи отчётности. После этого наши эксперты проводят бесплатную сверку по ЕНС и безболезненно принимают дела за 1 рабочий день.",
    },
    {
        tag: "Прозрачный тариф",
        question: "Как рассчитывается стоимость бухгалтерского сопровождения?",
        answer: "Стоимость прозрачна и зависит от вашей системы налогообложения (УСН, АУСН, ОСНО, Патент), количества сотрудников, объёма ежемесячного документооборота и специфических задач — таких как маркировка «Честный ЗНАК» или валютный контроль при ВЭД. Никаких скрытых доплат за сдачу отчётности нет.",
    },
    {
        tag: "НДС и 115-ФЗ",
        question: "Помогаете ли вы с НДС на УСН и защитой счетов по 115-ФЗ?",
        answer: "Да, наши налоговые консультанты рассчитывают выгодную ставку НДС (5%, 7% или 22%) под вашу структуру закупок и выстраивают прозрачную платёжную дисциплину, чтобы расчётные счета оставались в «зелёной зоне» банковского контроля и платформы ЗСК ЦБ РФ.",
    },
    {
        tag: "Защита в ФНС",
        question: "Можете ли вы помочь, если нам грозит налоговая проверка или допрос?",
        answer: "Да, налоговый консалтинг и защита при проверках — наше ключевое направление. Мы готовим мотивированные ответы на требования ФНС, сопровождаем руководителя на допросах в налоговой, проверяем поставщиков на разрывы по АСК НДС-2 и легально снижаем риски доначислений.",
    },
    {
        tag: "Работа по всей РФ",
        question: "Работаете ли вы с компаниями и ИП из других регионов России?",
        answer: "Да, мы работаем полностью онлайн с ИП и ООО по всей России. Обмен документами идёт через официальный ЭДО (Диадок, СБИС), учёт ведётся в облачной 1С, а оперативная связь с командой бухгалтеров и юристов поддерживается в выделенном чате Telegram.",
    },
];

interface FaqSectionProps {
    items?: FaqItem[];
    withJsonLd?: boolean;
}

export function FaqSection({
    items = DEFAULT_FAQ_ITEMS,
    withJsonLd = true,
}: FaqSectionProps) {
    const [openIndex, setOpenIndex] = useState<number | null>(0);
    const [isModalOpen, setIsModalOpen] = useState<boolean>(false);

    const toggleFaq = (index: number) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    const handleAskQuestion = () => {
        reachYmGoal("faq_ask_question_click");
        setIsModalOpen(true);
    };

    const jsonLd = {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: items.map((item) => ({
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
            {withJsonLd && (
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
                />
            )}

            <section className="relative mb-16 sm:mb-20">
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -bottom-10 left-0 -z-10 h-72 w-72 rounded-full bg-[#0070f3]/10 blur-3xl sm:h-96 sm:w-96"
                />

                <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12 lg:gap-8">
                    {/* Заголовок + десктопная карточка вопроса (на мобильных карточка вопроса скрыта здесь и выводится после вопросов) */}
                    <div className="lg:sticky lg:top-24 lg:col-span-4">
                        <span className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#0070f3]">
                            Ответы на частые вопросы
                        </span>
                        <h2 className="mb-2.5 text-2xl font-black leading-[1.12] tracking-tight text-[#1e3a8a] sm:text-3xl">
                            Частые вопросы предпринимателей
                        </h2>
                        <p className="text-xs leading-[1.35] text-slate-600 sm:text-sm lg:mb-5">
                            Отвечаем на главные вопросы собственников бизнеса о финансовой гарантии, передаче 1С, НДС и защите при проверках.
                        </p>

                        <div className="hidden rounded-[26px] border border-white/95 bg-white/85 p-5 shadow-[0_12px_32px_rgba(30,58,138,0.06),inset_0_1px_0_rgba(255,255,255,1)] backdrop-blur-2xl lg:block">
                            <div className="mb-1.5 text-sm font-black leading-tight text-[#1e3a8a]">
                                Не нашли ответ на свой вопрос?
                            </div>
                            <p className="mb-4 text-xs leading-[1.3] text-slate-500">
                                Разберём вашу ситуацию по налогам, 1С или блокировке счёта за 15 минут.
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

                    {/* Список вопросов с ответами */}
                    <div className="space-y-3 lg:col-span-8">
                        {items.map((item, index) => {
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
                                        className="flex w-full items-center justify-between gap-4 p-4 text-left focus:outline-none sm:p-5"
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
                                                    strokeWidth={2.5}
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

                        {/* Мобильная карточка «Не нашли ответ?» — расположена после списка вопросов */}
                        <div className="mt-5 rounded-[26px] border border-white/95 bg-white/85 p-5 shadow-[0_12px_32px_rgba(30,58,138,0.06),inset_0_1px_0_rgba(255,255,255,1)] backdrop-blur-2xl lg:hidden">
                            <div className="mb-1.5 text-sm font-black leading-tight text-[#1e3a8a]">
                                Не нашли ответ на свой вопрос?
                            </div>
                            <p className="mb-4 text-xs leading-[1.3] text-slate-500">
                                Разберём вашу ситуацию по налогам, 1С или блокировке счёта за 15 минут.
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

            <ConsultationModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                questionMode
            />
        </>
    );
}

