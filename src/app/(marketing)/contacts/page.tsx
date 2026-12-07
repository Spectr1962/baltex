import type { Metadata } from "next";
import Link from "next/link";
import { ContactForm } from "~/app/_components/ContactForm";
import { ContactsRequisitesClient } from "~/app/_components/ContactsRequisitesClient";

export const metadata: Metadata = {
    title: "Контакты и реквизиты онлайн-агентства ООО «БАЛТЭКС»",
    description:
        "Онлайн-бухгалтерия и налоговый консалтинг по всей России. Контактный телефон +7 (965) 208-3-777, прямой чат в Telegram, ЭДО и реквизиты ООО «БАЛТЭКС» (ИНН 7816490602).",
};

const CONTACTS_FAQS = [
    {
        question: "Как устроена работа с онлайн-агентством без визитов в офис?",
        answer: "Все процессы полностью оцифрованы: мы заключаем договор и обмениваемся закрывающими документами через официальный ЭДО (Диадок, СБИС), подключаемся к вашей облачной 1С и поддерживаем связь в выделенном чате Telegram. Вам не нужно тратить время на поездки и бумажные архивы.",
    },
    {
        question: "В каких регионах России вы сопровождаете бизнес?",
        answer: "Мы работаем с компаниями и ИП из любого региона России — от Калининграда до Владивостока. Знаем региональные налоговые льготы по УСН и особенности работы местных инспекций ФНС.",
    },
    {
        question: "Как быстро отвечает специалист после отправки заявки или сообщения?",
        answer: "В рабочие дни (с понедельника по пятницу с 10:00 до 20:00 по московскому времени) ведущий налоговый консультант связывается с вами в течение 15 минут.",
    },
];

export default function ContactsPage() {
    const contactsJsonLd = [
        {
            "@context": "https://schema.org",
            "@type": "AccountingService",
            name: "ООО «БАЛТЭКС»",
            url: "https://baltexx.ru",
            telephone: "+7-965-208-37-77",
            email: "baltex.ru@gmail.com",
            foundingDate: "2010",
            taxID: "7816490602",
            openingHoursSpecification: {
                "@type": "OpeningHoursSpecification",
                dayOfWeek: [
                    "Monday",
                    "Tuesday",
                    "Wednesday",
                    "Thursday",
                    "Friday",
                ],
                opens: "10:00",
                closes: "20:00",
            },
            areaServed: "RU",
        },
        {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: CONTACTS_FAQS.map((f) => ({
                "@type": "Question",
                name: f.question,
                acceptedAnswer: {
                    "@type": "Answer",
                    text: f.answer,
                },
            })),
        },
    ];
    return (
        <div className="min-h-screen bg-slate-50/60 text-[#1e3a8a]">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify(contactsJsonLd),
                }}
            />

            <div className="container mx-auto max-w-6xl px-6 pt-4 pb-16 sm:pt-6 sm:pb-20">
                <div className="mb-12 rounded-3xl border border-slate-200/80 bg-white p-8 shadow-sm sm:p-12">
                    <span className="mb-4 inline-block rounded-full bg-[#1e3a8a]/10 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#1e3a8a]">
                        Онлайн-агентство · Вся Россия
                    </span>
                    <h1 className="mb-4 text-3xl font-black leading-[1.12] tracking-tight text-[#1e3a8a] sm:text-5xl">
                        Контакты и реквизиты ООО «БАЛТЭКС»
                    </h1>
                    <p className="mb-8 max-w-3xl text-base leading-snug text-slate-600 sm:text-lg">
                        Мы работаем полностью онлайн без привязки к офису: свяжитесь с нами удобным способом или отправьте техническое задание через форму ниже — ответим в течение 15 минут.
                    </p>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                        <a
                            href="tel:+79652083777"
                            className="group rounded-2xl border border-slate-200/80 bg-slate-50/70 p-5 transition-all hover:border-[#0070f3]/40 hover:bg-white hover:shadow-sm"
                        >
                            <div className="mb-1.5 text-xs font-bold uppercase tracking-wider text-[#0070f3]">
                                Коммерческий отдел
                            </div>
                            <div className="mb-1 text-base font-black text-[#1e3a8a] group-hover:text-[#0070f3]">
                                +7 (965) 208-3-777
                            </div>
                            <div className="text-xs text-slate-500">
                                Пн–Пт с 10:00 до 20:00 (МСК)
                            </div>
                        </a>

                        <a
                            href="https://t.me"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group rounded-2xl border border-blue-200/80 bg-blue-50/50 p-5 transition-all hover:border-[#0070f3] hover:bg-white hover:shadow-sm"
                        >
                            <div className="mb-1.5 text-xs font-bold uppercase tracking-wider text-[#0070f3]">
                                Быстрый чат в Telegram
                            </div>
                            <div className="mb-1 text-base font-black text-[#1e3a8a] group-hover:text-[#0070f3]">
                                Написать эксперту ➔
                            </div>
                            <div className="text-xs text-slate-500">
                                Прямой диалог с руководителем практики
                            </div>
                        </a>

                        <a
                            href="mailto:baltex.ru@gmail.com"
                            className="group rounded-2xl border border-slate-200/80 bg-slate-50/70 p-5 transition-all hover:border-[#0070f3]/40 hover:bg-white hover:shadow-sm"
                        >
                            <div className="mb-1.5 text-xs font-bold uppercase tracking-wider text-[#0070f3]">
                                Для документации и ТЗ
                            </div>
                            <div className="mb-1 text-base font-black text-[#1e3a8a] group-hover:text-[#0070f3]">
                                baltex.ru@gmail.com
                            </div>
                            <div className="text-xs text-slate-500">
                                Расчёт стоимости и обмен по ЭДО
                            </div>
                        </a>

                        <div className="rounded-2xl border border-slate-200/80 bg-slate-50/70 p-5">
                            <div className="mb-1.5 text-xs font-bold uppercase tracking-wider text-[#0070f3]">
                                Формат работы
                            </div>
                            <div className="mb-1 text-sm font-black leading-snug text-[#1e3a8a]">
                                100% онлайн по всей РФ
                            </div>
                            <div className="text-xs text-slate-500">
                                ЭДО Диадок / СБИС · Облачная 1С
                            </div>
                        </div>
                    </div>
                </div>

                <ContactsRequisitesClient />
                {/* Преимущества дистанционного формата */}
                <section className="mb-12 rounded-3xl border border-slate-200/80 bg-white p-8 shadow-sm sm:p-10">
                    <div className="mb-6 max-w-3xl">
                        <span className="mb-2 inline-block rounded-full bg-[#0070f3]/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#0070f3]">
                            Удобство без лишних затрат
                        </span>
                        <h2 className="mb-2 text-2xl font-black tracking-tight text-[#1e3a8a]">
                            Почему онлайн-формат выгоднее классического офиса
                        </h2>
                        <p className="text-sm leading-snug text-slate-600">
                            Вы не переплачиваете за аренду дорогих квадратных метров — в стоимость входит только работа сильных бухгалтеров и налоговых юристов.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                        <div className="rounded-2xl border border-slate-200/70 bg-slate-50/60 p-5">
                            <div className="mb-2 text-xs font-bold uppercase tracking-wider text-[#0070f3]">
                                Быстрый старт
                            </div>
                            <h3 className="mb-1.5 text-base font-black text-[#1e3a8a]">
                                Подключение за 1 рабочий день
                            </h3>
                            <p className="text-xs leading-snug text-slate-600">
                                Проводим видеовстречу, получаем доступ к 1С и настраиваем обмен документами за 24 часа из любого города.
                            </p>
                        </div>

                        <div className="rounded-2xl border border-slate-200/70 bg-slate-50/60 p-5">
                            <div className="mb-2 text-xs font-bold uppercase tracking-wider text-[#0070f3]">
                                Оперативность
                            </div>
                            <h3 className="mb-1.5 text-base font-black text-[#1e3a8a]">
                                Выделенный чат в Telegram
                            </h3>
                            <p className="text-xs leading-snug text-slate-600">
                                Главный бухгалтер и налоговый эксперт отвечают на вопросы за 15 минут без бюрократии и ожидания записи на приём.
                            </p>
                        </div>

                        <div className="rounded-2xl border border-slate-200/70 bg-slate-50/60 p-5">
                            <div className="mb-2 text-xs font-bold uppercase tracking-wider text-[#0070f3]">
                                Юридическая сила
                            </div>
                            <h3 className="mb-1.5 text-base font-black text-[#1e3a8a]">
                                Официальный ЭДО и гарантии
                            </h3>
                            <p className="text-xs leading-snug text-slate-600">
                                Все договоры, акты и ответственность за отсутствие штрафов подписываются квалифицированной электронной подписью.
                            </p>
                        </div>
                    </div>

                    <div className="mt-6">
                        <Link
                            href="/consultation"
                            className="inline-block rounded-xl border border-slate-200 bg-slate-50 px-5 py-3 text-xs font-bold text-[#1e3a8a] transition-colors hover:bg-slate-100"
                        >
                            Записаться на онлайн-разбор задачи ➔
                        </Link>
                    </div>
                </section>

                {/* Частые вопросы о связи и начале работы */}
                <section className="mb-14 rounded-3xl border border-slate-200/80 bg-white p-8 shadow-sm sm:p-10">
                    <h2 className="mb-6 text-2xl font-black tracking-tight text-[#1e3a8a]">
                        Частые вопросы о начале работы
                    </h2>
                    <div className="space-y-4">
                        {CONTACTS_FAQS.map((faq) => (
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

                <section>
                    <ContactForm />
                </section>
            </div>
        </div>
    );
}
