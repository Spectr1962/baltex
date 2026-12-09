import Link from "next/link";

const TASK_LINKS = [
    { href: "/services/taxes", label: "Налоги и оптимизация" },
    { href: "/services/accounting", label: "Ведение бухгалтерии" },
    { href: "/services/reporting", label: "Сдача отчётности" },
    { href: "/services/recovery", label: "Восстановление учёта" },
    { href: "/services/payroll", label: "Кадры и зарплата" },
    { href: "/services/compliance", label: "Защита и 115-ФЗ" },
];

const INDUSTRY_AND_INFO_LINKS = [
    { href: "/services/marketplaces", label: "Маркетплейсы (WB / Ozon)" },
    { href: "/services/manufacturing", label: "Производство и склад" },
    { href: "/services/infobusiness", label: "Инфобизнес и онлайн-школы" },
    { href: "/services/startups", label: "Стартапы и IT-проекты" },
    { href: "/consultation", label: "Бесплатный разбор" },
    { href: "/blog", label: "Блог, новости и акции" },
    { href: "/contacts", label: "Контакты и реквизиты" },
];

export function Footer() {
    return (
        <footer className="border-t border-slate-200/80 bg-white pb-24 text-[#1e3a8a] md:pb-12">
            <div className="container mx-auto max-w-6xl px-6 pt-14">
                <div className="grid grid-cols-1 gap-10 pb-12 sm:grid-cols-2 lg:grid-cols-12">
                    {/* Колонка 1: Русский логотип БАЛТЭКС. и реквизиты */}
                    <div className="lg:col-span-4">
                        <div className="mb-4 flex items-center gap-3">
                            <Link
                                href="/"
                                className="text-2xl font-black tracking-tight text-[#1e3a8a] transition-opacity hover:opacity-85"
                            >
                                БАЛТЭКС<span className="text-[#0070f3]">.</span>
                            </Link>
                            <span className="rounded-full bg-[#1e3a8a]/8 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#1e3a8a]">
                                Онлайн · РФ
                            </span>
                        </div>

                        <p className="mb-5 text-xs leading-relaxed text-slate-600">
                            Онлайн-агентство бухгалтерского аутсорсинга и налоговой безопасности бизнеса. Работаем по всей России с 2010 года с полной финансовой гарантией по договору.
                        </p>

                        <div className="space-y-1 rounded-2xl border border-slate-100 bg-slate-50/80 p-4 text-xs text-slate-500">
                            <div className="font-bold text-[#1e3a8a]">
                                ООО «БАЛТЭКС»
                            </div>
                            <div>ИНН / КПП: 7816490602 / 770201001</div>
                            <div>ОГРН: 1107847183465</div>
                        </div>
                    </div>
                    {/* Колонка 2: Базовые бизнес-разделы */}
                    <div className="lg:col-span-3">
                        <h3 className="mb-4 text-xs font-black uppercase tracking-wider text-[#1e3a8a]">
                            Задачи бизнеса
                        </h3>
                        <ul className="space-y-2.5 text-sm">
                            {TASK_LINKS.map((item) => (
                                <li key={item.href}>
                                    <Link
                                        href={item.href}
                                        className="font-medium text-slate-600 transition-colors hover:text-[#0070f3]"
                                    >
                                        {item.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Колонка 3: Отраслевые направления и разделы сайта */}
                    <div className="lg:col-span-3">
                        <h3 className="mb-4 text-xs font-black uppercase tracking-wider text-[#1e3a8a]">
                            Отрасли и разделы
                        </h3>
                        <ul className="space-y-2.5 text-sm">
                            {INDUSTRY_AND_INFO_LINKS.map((item) => (
                                <li key={item.href}>
                                    <Link
                                        href={item.href}
                                        className="font-medium text-slate-600 transition-colors hover:text-[#0070f3]"
                                    >
                                        {item.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                    {/* Колонка 4: Прямые контакты */}
                    <div className="lg:col-span-2">
                        <h3 className="mb-4 text-xs font-black uppercase tracking-wider text-[#1e3a8a]">
                            Связаться с нами
                        </h3>
                        <div className="space-y-3 text-sm">
                            <div>
                                <a
                                    href="tel:+79652083777"
                                    className="font-black text-[#1e3a8a] transition-colors hover:text-[#0070f3]"
                                >
                                    +7 (965) 208-3-777
                                </a>
                                <div className="mt-0.5 text-xs text-slate-400">
                                    Пн–Пт с 10:00 до 20:00
                                </div>
                            </div>

                            <div>
                                <a
                                    href="mailto:baltex.ru@gmail.com"
                                    className="font-medium text-slate-600 transition-colors hover:text-[#0070f3]"
                                >
                                    baltex.ru@gmail.com
                                </a>
                            </div>

                            <div className="pt-1">
                                <a
                                    href="https://t.me/Ludmila_Kurakova"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-1.5 rounded-xl bg-[#0070f3]/10 px-3.5 py-2 text-xs font-bold text-[#0070f3] transition-colors hover:bg-[#0070f3] hover:text-white"
                                >
                                    <span>Telegram эксперта</span>
                                    <span>↗</span>
                                </a>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Нижняя юридическая панель */}
                <div className="flex flex-col items-start justify-between gap-4 border-t border-slate-100 pt-6 text-xs text-slate-400 sm:flex-row sm:items-center">
                    <div>
                        © 2026 ООО «БАЛТЭКС». Все права защищены.
                    </div>
                    <div className="flex flex-wrap gap-5">
                        <Link
                            href="/privacy"
                            className="transition-colors hover:text-[#0070f3]"
                        >
                            Политика конфиденциальности
                        </Link>
                        <Link
                            href="/personal-data"
                            className="transition-colors hover:text-[#0070f3]"
                        >
                            Обработка персональных данных
                        </Link>
                        <Link
                            href="/terms"
                            className="transition-colors hover:text-[#0070f3]"
                        >
                            Правила пользования сайтом
                        </Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
