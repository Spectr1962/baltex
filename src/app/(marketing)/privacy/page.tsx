import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
    title: "Политика конфиденциальности",
    description:
        "Политика конфиденциальности и защиты информации пользователей сайта агентства налоговой безопасности и бухгалтерского учета ООО «БАЛТЭКС».",
};

export default function PrivacyPolicyPage() {
    return (
        <div className="min-h-screen bg-slate-50/60 text-[#1e3a8a]">
            <div className="container mx-auto max-w-6xl px-6 pt-4 pb-16 sm:pt-6 sm:pb-20">
                <article className="rounded-3xl border border-slate-200/80 bg-white p-8 shadow-sm sm:p-12">
                    <span className="mb-4 inline-block rounded-full bg-[#1e3a8a]/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#1e3a8a]">
                        Юридическая информация
                    </span>

                    <h1 className="mb-4 text-3xl font-black leading-[1.15] tracking-tight text-[#1e3a8a] sm:text-4xl">
                        Политика конфиденциальности
                    </h1>

                    <p className="mb-8 text-xs font-semibold text-slate-400">
                        Редакция от 01.01.2026 г. • ООО «БАЛТЭКС» (ИНН 7816490602, ОГРН 1107847183465)
                    </p>

                    <div className="space-y-6 text-sm leading-relaxed text-slate-600 sm:text-base">
                        <section>
                            <h2 className="mb-2 text-lg font-black text-[#1e3a8a]">
                                1. Общие положения
                            </h2>
                            <p>
                                Настоящая Политика конфиденциальности определяет порядок получения, хранения, использования и защиты информации о пользователях сайта <strong className="text-[#0f172a]">baltexx.ru</strong> (далее — Сайт), принадлежащего Обществу с ограниченной ответственностью «БАЛТЭКС» (далее — Оператор).
                            </p>
                        </section>

                        <section>
                            <h2 className="mb-2 text-lg font-black text-[#1e3a8a]">
                                2. Какие данные мы собираем
                            </h2>
                            <p className="mb-2">
                                При заполнении форм обратной связи и записи на консультацию на Сайте пользователь добровольно предоставляет следующие сведения:
                            </p>
                            <ul className="list-disc space-y-1.5 pl-5">
                                <li>Имя (или обращение к пользователю);</li>
                                <li>Контактный номер телефона;</li>
                                <li>Адрес электронной почты и текст обращения (если указаны пользователем);</li>
                                <li>Технические данные, передаваемые браузером автоматически (IP-адрес, тип устройства, файлы cookie и параметры сессии для корректной работы Сайта).</li>
                            </ul>
                        </section>

                        <section>
                            <h2 className="mb-2 text-lg font-black text-[#1e3a8a]">
                                3. Цели сбора информации
                            </h2>
                            <ul className="list-disc space-y-1.5 pl-5">
                                <li>Оперативная обратная связь с пользователем и проведение консультаций по бухгалтерскому и налоговому учету;</li>
                                <li>Подготовка коммерческих предложений и заключение договоров на оказание услуг;</li>
                                <li>Повышение качества работы Сайта и удобства его использования.</li>
                            </ul>
                        </section>

                        <section>
                            <h2 className="mb-2 text-lg font-black text-[#1e3a8a]">
                                4. Конфиденциальность и защита данных
                            </h2>
                            <p>
                                Оператор не передаёт полученные от пользователей сведения третьим лицам, за исключением случаев, прямо предусмотренных законодательством Российской Федерации. Для защиты информации применяются современные технические и организационные меры безопасности.
                            </p>
                        </section>

                        <section>
                            <h2 className="mb-2 text-lg font-black text-[#1e3a8a]">
                                5. Контакты Оператора
                            </h2>
                            <p>
                                По всем вопросам, связанным с конфиденциальностью и защитой данных, вы можете обратиться по электронной почте{" "}
                                <a
                                    href="mailto:baltex.ru@gmail.com"
                                    className="font-bold text-[#0070f3] underline"
                                >
                                    baltex.ru@gmail.com
                                </a>{" "}
                                или ознакомиться с{" "}
                                <Link
                                    href="/personal-data"
                                    className="font-bold text-[#0070f3] underline"
                                >
                                    Правилами обработки персональных данных
                                </Link>
                                .
                            </p>
                        </section>
                    </div>
                </article>
            </div>
        </div>
    );
}
