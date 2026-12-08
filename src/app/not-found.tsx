import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
    title: "Страница не найдена (404) — ООО «БАЛТЭКС»",
    description:
        "Запрошенная страница не найдена. Перейдите в каталог бухгалтерских и налоговых услуг, базу знаний или свяжитесь с экспертом ООО «БАЛТЭКС».",
    robots: {
        index: false,
        follow: true,
    },
};

const POPULAR_SECTIONS = [
    {
        href: "/services",
        badge: "Каталог",
        title: "Все бухгалтерские услуги",
        desc: "Поиск по задачам бизнеса и отраслевые пакеты сопровождения",
    },
    {
        href: "/services/taxes",
        badge: "Налоги",
        title: "Налоги и оптимизация",
        desc: "Выбор режима, УСН с НДС и законное снижение нагрузки",
    },
    {
        href: "/consultation",
        badge: "Бесплатно",
        title: "Экспресс-разбор с экспертом",
        desc: "30-минутная онлайн-встреча и аудит вашей ситуации",
    },
    {
        href: "/blog",
        badge: "База знаний",
        title: "Статьи, новости 2026 и акции",
        desc: "Практические разборы и спецпредложения для бизнеса",
    },
];

export default function NotFoundPage() {
    return (
        <div className="min-h-[75vh] bg-slate-50/60 text-[#1e3a8a]">
            <div className="container mx-auto max-w-5xl px-6 pt-8 pb-20 sm:pt-14">
                <div className="rounded-[2rem] border border-slate-200/80 bg-white p-8 text-center shadow-sm sm:p-14">
                    <span className="mb-4 inline-block rounded-full bg-[#0070f3]/10 px-4 py-1.5 text-xs font-black uppercase tracking-widest text-[#0070f3]">
                        Ошибка 404
                    </span>

                    <h1 className="mx-auto mb-4 max-w-2xl text-3xl font-black leading-[1.12] tracking-tight text-[#1e3a8a] sm:text-5xl">
                        Такой страницы нет или она переехала
                    </h1>

                    <p className="mx-auto mb-8 max-w-xl text-base leading-snug text-slate-600 sm:text-lg">
                        Возможно, ссылка устарела или в адресе допущена опечатка. Выберите нужный раздел ниже или перейдите на главную страницу.
                    </p>

                    <div className="mb-12 flex flex-col justify-center gap-3.5 sm:flex-row">
                        <Link
                            href="/"
                            className="rounded-xl bg-[#1e3a8a] px-8 py-4 text-sm font-bold text-white shadow-md transition-all hover:bg-[#172554]"
                        >
                            Вернуться на главную
                        </Link>
                        <Link
                            href="/services"
                            className="rounded-xl border border-slate-200 bg-slate-50/80 px-8 py-4 text-sm font-bold text-[#1e3a8a] transition-all hover:bg-slate-100"
                        >
                            Перейти к услугам
                        </Link>
                    </div>

                    <div className="grid grid-cols-1 gap-4 border-t border-slate-100 pt-10 text-left sm:grid-cols-2">
                        {POPULAR_SECTIONS.map((item) => (
                            <Link
                                key={item.href}
                                href={item.href}
                                className="group flex flex-col justify-between rounded-2xl border border-slate-200/70 bg-slate-50/60 p-5 transition-all hover:border-[#0070f3]/40 hover:bg-white hover:shadow-sm"
                            >
                                <div>
                                    <span className="mb-2 inline-block rounded-full bg-[#1e3a8a]/8 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#1e3a8a]">
                                        {item.badge}
                                    </span>
                                    <h2 className="mb-1 text-base font-black text-[#1e3a8a] group-hover:text-[#0070f3]">
                                        {item.title}
                                    </h2>
                                    <p className="text-xs leading-snug text-slate-600">
                                        {item.desc}
                                    </p>
                                </div>
                                <span className="mt-3 text-xs font-bold text-[#0070f3]">
                                    Открыть ➔
                                </span>
                            </Link>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
