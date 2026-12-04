import Link from "next/link";
import { api } from "~/trpc/server";

export async function Footer() {
    const company = await api.services.getCompanyInfo();

    const legalName =
        company?.legalName ?? "Общество с ограниченной ответственностью «БАЛТЭКС»";
    const inn = company?.inn ?? "7816490602";
    const kpp = company?.kpp ?? "770201001";
    const ogrn = company?.ogrn ?? "1107847183465";
    const phone = company?.phone ?? "+7 (965) 208-3-777";
    const email = company?.email ?? "baltex.ru@gmail.com";
    const workHours =
        company?.workHours ?? "Понедельник – пятница с 10:00 до 20:00";

    const cleanPhoneHref = `tel:${phone.replace(/[^\d+]/g, "")}`;

    return (
        <footer className="border-t border-slate-200 bg-white text-slate-600 mt-20">
            <div className="container mx-auto max-w-6xl px-6 py-12">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-10 pb-10 border-b border-slate-200">
                    {/* Колонка 1: О компании и реквизиты */}
                    <div className="space-y-3">
                        <Link
                            href="/"
                            className="text-xl font-black tracking-tight text-[#1e3a8a] inline-block"
                        >
                            {company?.brandName ?? "BALTEX"}
                        </Link>
                        <p className="text-xs leading-relaxed text-slate-600">
                            {legalName}
                        </p>
                        <div className="text-xs space-y-1 text-slate-500 pt-1">
                            <p>
                                ИНН / КПП: {inn}
                                {kpp ? ` / ${kpp}` : ""}
                            </p>
                            <p>ОГРН: {ogrn}</p>
                        </div>
                    </div>

                    {/* Колонка 2: Навигация (5 актуальных разделов) */}
                    <div className="space-y-3">
                        <h3 className="text-xs font-bold uppercase tracking-wider text-[#0f172a]">
                            Навигация
                        </h3>
                        <ul className="space-y-2 text-sm">
                            <li>
                                <Link href="/" className="hover:text-[#1e3a8a] transition-colors">
                                    Главная
                                </Link>
                            </li>
                            <li>
                                <Link href="/services" className="hover:text-[#1e3a8a] transition-colors">
                                    Отраслевые услуги
                                </Link>
                            </li>
                            <li>
                                <Link href="/consultation" className="hover:text-[#1e3a8a] transition-colors">
                                    Консультация эксперта
                                </Link>
                            </li>
                            <li>
                                <Link href="/blog" className="hover:text-[#1e3a8a] transition-colors">
                                    Блог и база знаний
                                </Link>
                            </li>
                            <li>
                                <Link href="/contacts" className="hover:text-[#1e3a8a] transition-colors">
                                    Контакты и реквизиты
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Колонка 3: Контакты и режим работы */}
                    <div className="space-y-3">
                        <h3 className="text-xs font-bold uppercase tracking-wider text-[#0f172a]">
                            Связаться с нами
                        </h3>
                        <div className="space-y-2 text-sm">
                            <p>
                                <a
                                    href={cleanPhoneHref}
                                    className="text-[#1e3a8a] font-bold hover:underline transition-colors"
                                >
                                    {phone}
                                </a>
                            </p>
                            <p>
                                <a
                                    href={`mailto:${email}`}
                                    className="hover:text-[#1e3a8a] transition-colors"
                                >
                                    {email}
                                </a>
                            </p>
                            <p className="text-xs text-slate-500 pt-1">{workHours}</p>
                        </div>
                    </div>
                </div>

                {/* Нижняя строка копирайта */}
                <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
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
