import type { Metadata } from "next";
import Link from "next/link";
import { ContactForm } from "~/app/_components/ContactForm";
import { ContactsRequisitesClient } from "~/app/_components/ContactsRequisitesClient";

export const metadata: Metadata = {
    title: "Контакты, офис в Москве и реквизиты ООО «БАЛТЭКС»",
    description:
        "Контактный телефон +7 (965) 208-3-777, адрес офиса в Москва-Сити (Пресненская наб., д. 12), Telegram ведущего эксперта и реквизиты ООО «БАЛТЭКС» (ИНН 7816490602).",
};

const CONTACTS_FAQS = [
    {
        question: "Нужно ли приезжать в офис в Москве для заключения договора?",
        answer: "Нет, приезжать необязательно. Более 80% клиентов из Москвы, Санкт-Петербурга и регионов России подключаются полностью дистанционно: мы обмениваемся документами через ЭДО (Диадок, СБИС) и проводим встречи в Zoom или Telegram.",
    },
    {
        question: "Как заказать пропуск в офисный центр в Москва-Сити?",
        answer: "Если вы планируете личную встречу в офисе на Пресненской набережной, д. 12, предупредите нас за 2 часа по телефону +7 (965) 208-3-777 или в Telegram — мы заранее оформим гостевой пропуск (потребуется паспорт).",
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
            address: {
                "@type": "PostalAddress",
                addressCountry: "RU",
                addressLocality: "Москва",
                streetAddress: "Пресненская набережная, д. 12",
                postalCode: "123112",
            },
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
                {/* Главный блок контактов */}
                <div className="mb-12 rounded-3xl border border-slate-200/80 bg-white p-8 shadow-sm sm:p-12">
                    <span className="mb-4 inline-block rounded-full bg-[#1e3a8a]/10 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#1e3a8a]">
                        Связь с экспертами
                    </span>
                    <h1 className="mb-4 text-3xl font-black leading-[1.12] tracking-tight text-[#1e3a8a] sm:text-5xl">
                        Контакты и реквизиты ООО «БАЛТЭКС»
                    </h1>
                    <p className="mb-8 max-w-3xl text-base leading-snug text-slate-600 sm:text-lg">
                        Свяжитесь с нами удобным способом или отправьте техническое задание через форму ниже. Работаем с компаниями и ИП в Москве, Санкт-Петербурге и по всей России.
                    </p>

                    {/* 4 быстрые карточки связи */}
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
                                Офис в Москве
                            </div>
                            <div className="mb-1 text-sm font-black leading-snug text-[#1e3a8a]">
                                Пресненская наб., д. 12
                            </div>
                            <div className="text-xs text-slate-500">
                                Москва-Сити, Башня Федерация
                            </div>
                        </div>
                    </div>
                </div>

                {/* Интерактивные реквизиты с копированием в 1 клик */}
                <ContactsRequisitesClient />
                {/* Карта проезда и информация о встречах */}
                <section className="mb-12 overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-sm">
                    <div className="grid grid-cols-1 lg:grid-cols-12">
                        <div className="flex flex-col justify-between p-8 sm:p-10 lg:col-span-5">
                            <div>
                                <span className="mb-2 inline-block rounded-full bg-[#0070f3]/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#0070f3]">
                                    Локация и формат работы
                                </span>
                                <h2 className="mb-3 text-2xl font-black tracking-tight text-[#1e3a8a]">
                                    Как нас найти
                                </h2>
                                <p className="mb-5 text-sm leading-snug text-slate-600">
                                    Наш головной офис расположен в деловом центре «Москва-Сити» по адресу: <strong>г. Москва, Пресненская набережная, д. 12</strong> (м. Деловой центр / Выставочная).
                                </p>
                                <ul className="space-y-2.5 text-xs leading-snug text-slate-600">
                                    <li className="flex items-start gap-2">
                                        <span className="font-bold text-[#0070f3]">
                                            •
                                        </span>
                                        <span>
                                            Личные встречи проводятся по предварительной записи с оформлением пропуска.
                                        </span>
                                    </li>
                                    <li className="flex items-start gap-2">
                                        <span className="font-bold text-[#0070f3]">
                                            •
                                        </span>
                                        <span>
                                            Для клиентов из других городов проводим видеовстречи и подключаем сопровождение онлайн за 1 день.
                                        </span>
                                    </li>
                                </ul>
                            </div>

                            <div className="mt-6 pt-4">
                                <Link
                                    href="/consultation"
                                    className="inline-block rounded-xl border border-slate-200 bg-slate-50 px-5 py-3 text-xs font-bold text-[#1e3a8a] transition-colors hover:bg-slate-100"
                                >
                                    Записаться на онлайн-встречу ➔
                                </Link>
                            </div>
                        </div>

                        <div className="min-h-[300px] bg-slate-100 lg:col-span-7">
                            <iframe
                                title="Карта проезда в офис ООО БАЛТЭКС — Москва, Пресненская набережная, д. 12"
                                src="https://yandex.ru"
                                className="h-full min-h-[320px] w-full border-0"
                                loading="lazy"
                            />
                        </div>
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

                {/* Форма обратной связи */}
                <section>
                    <ContactForm />
                </section>
            </div>
        </div>
    );
}
