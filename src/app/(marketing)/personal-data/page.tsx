import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
    title: "Правила обработки персональных данных",
    description:
        "Правила и условия обработки персональных данных пользователей сайта ООО «БАЛТЭКС» в соответствии с Федеральным законом № 152-ФЗ.",
};

export default function PersonalDataRulesPage() {
    return (
        <div className="min-h-screen bg-slate-50/60 text-[#1e3a8a]">
            <div className="container mx-auto max-w-6xl px-6 pt-4 pb-16 sm:pt-6 sm:pb-20">
                <article className="rounded-3xl border border-slate-200/80 bg-white p-8 shadow-sm sm:p-12">
                    <span className="mb-4 inline-block rounded-full bg-[#1e3a8a]/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#1e3a8a]">
                        Федеральный закон № 152-ФЗ
                    </span>

                    <h1 className="mb-4 text-3xl font-black leading-[1.15] tracking-tight text-[#1e3a8a] sm:text-4xl">
                        Правила обработки персональных данных
                    </h1>

                    <p className="mb-8 text-xs font-semibold text-slate-400">
                        Оператор: ООО «БАЛТЭКС» • ИНН 7816490602 • ОГРН 1107847183465
                    </p>

                    <div className="space-y-6 text-sm leading-relaxed text-slate-600 sm:text-base">
                        <section>
                            <h2 className="mb-2 text-lg font-black text-[#1e3a8a]">
                                1. Правовые основания обработки
                            </h2>
                            <p>
                                Обработка персональных данных осуществляется Обществом с ограниченной ответственностью «БАЛТЭКС» (далее — Оператор) в строгом соответствии с Конституцией РФ, Гражданским кодексом РФ и Федеральным законом от 27.07.2006 № 152-ФЗ «О персональных данных» на основании свободного, конкретно выраженного и информированного согласия субъекта персональных данных.
                            </p>
                        </section>

                        <section>
                            <h2 className="mb-2 text-lg font-black text-[#1e3a8a]">
                                2. Перечень действий с персональными данными
                            </h2>
                            <p>
                                Оператор осуществляет сбор, запись, систематизацию, накопление, хранение, уточнение (обновление, изменение), извлечение, использование, блокирование, удаление и уничтожение персональных данных с использованием средств автоматизации или без использования таких средств.
                            </p>
                        </section>

                        <section>
                            <h2 className="mb-2 text-lg font-black text-[#1e3a8a]">
                                3. Срок действия согласия и порядок его отзыва
                            </h2>
                            <p>
                                Согласие на обработку персональных данных действует до момента достижения целей обработки (завершения консультации или исполнения обязательств по договору) либо до момента его отзыва субъектом персональных данных. Пользователь вправе в любой момент отозвать согласие, направив уведомление на электронный адрес{" "}
                                <a
                                    href="mailto:baltex.ru@gmail.com"
                                    className="font-bold text-[#0070f3] underline"
                                >
                                    baltex.ru@gmail.com
                                </a>
                                .
                            </p>
                        </section>

                        <section>
                            <h2 className="mb-2 text-lg font-black text-[#1e3a8a]">
                                4. Права субъекта персональных данных
                            </h2>
                            <p>
                                Пользователь имеет право на получение информации, касающейся обработки его персональных данных, требовать их уточнения, блокирования или уничтожения в случае, если данные являются неполными, устаревшими, неточными или не являются необходимыми для заявленной цели обработки. Подробнее о мерах защиты читайте в{" "}
                                <Link
                                    href="/privacy"
                                    className="font-bold text-[#0070f3] underline"
                                >
                                    Политике конфиденциальности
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
