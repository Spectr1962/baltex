import Link from "next/link";
import { api } from "~/trpc/server";

export async function Footer() {
    // Загружаем актуальные реквизиты и контакты компании из базы данных
    const company = await api.services.getCompanyInfo();

    // Фолбэк-значения на случай, если база еще не заполнена сидом
    const legalName =
        company?.legalName ?? "Общество с ограниченной ответственностью «БАЛТЭКС»";
    const inn = company?.inn ?? "7816490602";
    const kpp = company?.kpp ?? "770201001";
    const ogrn = company?.ogrn ?? "1107847183465";
    const phone = company?.phone ?? "+7 (965) 208-3-777";
    const email = company?.email ?? "baltex.ru@gmail.com";
    const workHours =
        company?.workHours ?? "Понедельник – пятница с 10:00 до 20:00";

    // Очищаем номер для кликабельной ссылки tel:
    const cleanPhoneHref = `tel:${phone.replace(/[^\d+]/g, "")}`;

    return (
        <footer className="border-t border-white/10 bg-black text-white/60 mt-20">
            <div className="container mx-auto max-w-6xl px-6 py-12">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-10 pb-10 border-b border-white/10">
                    {/* Колонка 1: О компании и реквизиты */}
                    <div className="space-y-3">
                        <Link
                            href="/"
                            className="text-xl font-black tracking-tight text-white inline-block"
                        >
                            {company?.brandName ?? "BALTEX"}
                        </Link>
                        <p className="text-xs leading-relaxed text-white/50">
                            {legalName}
                        </p>
                        <div className="text-xs space-y-1 text-white/40 pt-1">
                            <p>
                                ИНН / КПП: {inn}
                                {kpp ? ` / ${kpp}` : ""}
                            </p>
                            <p>ОГРН: {ogrn}</p>
                        </div>
                    </div>

                    {/* Колонка 2: Навигация */}
                    <div className="space-y-3">
                        <h3 className="text-xs font-bold uppercase tracking-wider text-white">
                            Навигация
                        </h3>
                        <ul className="space-y-2 text-sm">
                            <li>
                                <Link
                                    href="/services"
                                    className="hover:text-white transition-colors"
                                >
                                    Отраслевые услуги
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href="/blog"
                                    className="hover:text-white transition-colors"
                                >
                                    База знаний
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href="/contacts"
                                    className="hover:text-white transition-colors"
                                >
                                    Контакты и реквизиты
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Колонка 3: Контакты и режим работы */}
                    <div className="space-y-3">
                        <h3 className="text-xs font-bold uppercase tracking-wider text-white">
                            Связаться с нами
                        </h3>
                        <div className="space-y-2 text-sm">
                            <p>
                                <a
                                    href={cleanPhoneHref}
                                    className="text-white font-semibold hover:text-[#0070f3] transition-colors"
                                >
                                    {phone}
                                </a>
                            </p>
                            <p>
                                <a
                                    href={`mailto:${email}`}
                                    className="hover:text-white transition-colors"
                                >
                                    {email}
                                </a>
                            </p>
                            <p className="text-xs text-white/40 pt-1">{workHours}</p>
                        </div>
                    </div>
                </div>

                {/* Нижняя строка копирайта */}
                <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/40">
                    <p>
                        &copy; {new Date().getFullYear()} {legalName}. Все права защищены.
                    </p>
                    <p>Бухгалтерский аутсорсинг и налоговая безопасность</p>
                </div>
            </div>
        </footer>
    );
}

export default Footer;
