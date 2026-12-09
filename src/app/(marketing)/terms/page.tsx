import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
    title: "Правила пользования сайтом — ООО «БАЛТЭКС»",
    description:
        "Условия использования материалов, онлайн-калькулятора, сервисов поиска и форм обратной связи на сайте ООО «БАЛТЭКС» (baltexx.ru).",
};

export default function TermsPage() {
    return (
        <div className="min-h-screen bg-slate-50/60 text-[#1e3a8a]">
            <div className="container mx-auto max-w-4xl px-6 pt-6 pb-20 sm:pt-10">
                <article className="rounded-3xl border border-slate-200/80 bg-white p-8 shadow-sm sm:p-12">
                    <span className="mb-4 inline-block rounded-full bg-[#1e3a8a]/10 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[#1e3a8a]">
                        Юридическая информация
                    </span>

                    <h1 className="mb-4 text-3xl font-black leading-[1.15] tracking-tight text-[#1e3a8a] sm:text-4xl">
                        Правила пользования сайтом baltexx.ru
                    </h1>

                    <p className="mb-8 text-xs font-semibold text-slate-400">
                        Редакция от 09 декабря 2026 года · ООО «БАЛТЭКС» (ИНН 7816490602)
                    </p>

                    <div className="space-y-6 text-sm leading-relaxed text-slate-700 sm:text-base">
                        <section>
                            <h2 className="mb-2 text-lg font-black text-[#1e3a8a]">
                                1. Общие положения
                            </h2>
                            <p>
                                Настоящие Правила определяют условия использования веб-сайта{" "}
                                <strong>https://baltexx.ru</strong> (далее — Сайт), владельцем которого является Общество с ограниченной ответственностью «БАЛТЭКС» (ОГРН 1107847183465, ИНН 7816490602). Продолжая просмотр страниц Сайта или отправляя данные через формы связи, Пользователь подтверждает согласие с настоящими Правилами.
                            </p>
                        </section>

                        <section>
                            <h2 className="mb-2 text-lg font-black text-[#1e3a8a]">
                                2. Информационный характер материалов и калькулятора
                            </h2>
                            <p className="mb-2">
                                Все статьи в разделе «Блог», обзоры изменений законодательства, примеры расчётов и результаты работы онлайн-калькулятора стоимости услуг носят исключительно справочно-информационный характер.
                            </p>
                            <p>
                                Размещённая на Сайте информация не является публичной офертой (в соответствии со статьёй 437 Гражданского кодекса РФ) и не заменяет индивидуальную налоговую или юридическую консультацию. Окончательная стоимость и объём услуг фиксируются в двустороннем договоре с ООО «БАЛТЭКС».
                            </p>
                        </section>

                        <section>
                            <h2 className="mb-2 text-lg font-black text-[#1e3a8a]">
                                3. Обязанности Пользователя
                            </h2>
                            <ul className="list-disc space-y-1.5 pl-5">
                                <li>
                                    Указывать достоверные контактные данные при заполнении форм обратной связи и экспресс-брифов, не использовать номера телефонов и адреса третьих лиц без их согласия.
                                </li>
                                <li>
                                    Не применять автоматизированные скрипты (парсеры) для массового сбора контента и не предпринимать действий, нарушающих стабильную работу Сайта.
                                </li>
                            </ul>
                        </section>

                        <section>
                            <h2 className="mb-2 text-lg font-black text-[#1e3a8a]">
                                4. Исключительные права на контент
                            </h2>
                            <p>
                                Тексты, аналитические разборы, дизайн-элементы, программный код и товарные обозначения, размещённые на Сайте, охраняются законодательством РФ об интеллектуальной собственности. Цитирование статей допускается только при наличии активной гиперссылки на{" "}
                                <strong>https://baltexx.ru</strong>.
                            </p>
                        </section>

                        <section>
                            <h2 className="mb-2 text-lg font-black text-[#1e3a8a]">
                                5. Применение алгоритмов поиска и файлы Cookie
                            </h2>
                            <p className="mb-2">
                                На Сайте используются встроенные алгоритмы текстового поиска и тематической перелинковки материалов для удобства навигации Пользователя (в соответствии со ст. 10.2-2 Федерального закона № 149-ФЗ).
                            </p>
                            <p>
                                Для корректной работы интерфейса и сбора обезличенной статистики посещаемости применяется сервис веб-аналитики «Яндекс.Метрика» и файлы cookie. Подробнее порядок обработки данных описан в{" "}
                                <Link
                                    href="/privacy"
                                    className="font-bold text-[#0070f3] hover:underline"
                                >
                                    Политике конфиденциальности
                                </Link>{" "}
                                и{" "}
                                <Link
                                    href="/personal-data"
                                    className="font-bold text-[#0070f3] hover:underline"
                                >
                                    Правилах обработки персональных данных
                                </Link>
                                .
                            </p>
                        </section>

                        <section>
                            <h2 className="mb-2 text-lg font-black text-[#1e3a8a]">
                                6. Контакты для обращений
                            </h2>
                            <p>
                                По всем вопросам, связанным с работой Сайта и правовой информацией, вы можете направить обращение на электронную почту:{" "}
                                <a
                                    href="mailto:baltex.ru@gmail.com"
                                    className="font-bold text-[#0070f3] hover:underline"
                                >
                                    baltex.ru@gmail.com
                                </a>
                                .
                            </p>
                        </section>
                    </div>
                </article>
            </div>
        </div>
    );
}
