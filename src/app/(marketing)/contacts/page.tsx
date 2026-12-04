import type { Metadata } from "next";
import { api } from "~/trpc/server";
import { ContactForm } from "~/app/_components/ContactForm";

export const metadata: Metadata = {
    title: "Контакты и реквизиты",
    description:
        "Свяжитесь с экспертами Baltex по телефону, в Telegram или оставьте заявку на сайте. Официальные реквизиты ООО «БАЛТЭКС».",
};

export default async function ContactsPage() {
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
    const address =
        company?.actualAddress ??
        company?.legalAddress ??
        "г. Москва, Пресненская набережная, д. 12";
        const telegram = "https://t.me/Ludmila_Kurakova";

    const cleanPhoneHref = `tel:${phone.replace(/[^\d+]/g, "")}`;

    return (
        <div className="min-h-screen bg-slate-50/60 text-[#1e3a8a]">
            <div className="container mx-auto max-w-6xl px-6 py-16 sm:py-20">
                {/* Заголовок страницы */}
                <div className="mx-auto mb-16 max-w-2xl text-center">
                    <span className="mb-4 inline-block rounded-full border border-[#1e3a8a]/15 bg-[#1e3a8a]/5 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-[#1e3a8a]">
                        Связь с экспертами
                    </span>
                    <h1 className="mb-5 text-3xl font-black leading-[1.1] tracking-tight text-[#1e3a8a] sm:text-5xl">
                        Контакты и реквизиты
                    </h1>
                    <p className="text-base leading-relaxed text-slate-600 sm:text-lg">
                        Свяжитесь с нами напрямую или отправьте техническое задание через форму. Мы оперативно проведем экспресс-анализ вашей ситуации и подготовим коммерческое предложение.
                    </p>
                </div>

                <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
                    {/* Левая колонка: Прямые контакты и реквизиты из БД */}
                    <div className="space-y-6 lg:col-span-5">
                        {/* Карточка контактов */}
                        <div className="rounded-3xl border border-slate-200/80 bg-white p-8 shadow-sm">
                            <div className="space-y-6">
                                <div>
                                    <span className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-400">
                                        Коммерческий отдел
                                    </span>
                                    <a
                                        href={cleanPhoneHref}
                                        className="text-2xl font-black text-[#1e3a8a] transition-colors hover:text-[#0070f3]"
                                    >
                                        {phone}
                                    </a>
                                    <p className="mt-1 text-xs text-slate-500">
                                        {workHours}
                                    </p>
                                </div>

                                <div className="border-t border-slate-100 pt-5">
                                    <span className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-400">
                                        Для документации и ТЗ
                                    </span>
                                    <a
                                        href={`mailto:${email}`}
                                        className="text-base font-bold text-[#1e3a8a] transition-colors hover:text-[#0070f3]"
                                    >
                                        {email}
                                    </a>
                                </div>

                                {address && (
                                    <div className="border-t border-slate-100 pt-5">
                                        <span className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-400">
                                            Офис
                                        </span>
                                        <p className="text-sm font-medium text-[#0f172a]">
                                            {address}
                                        </p>
                                    </div>
                                )}

                                <div className="border-t border-slate-100 pt-5">
                                    <span className="mb-3 block text-xs font-bold uppercase tracking-wider text-slate-400">
                                        Быстрая связь
                                    </span>
                                    <a
                                        href={telegram}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-2 rounded-xl bg-[#0070f3] px-5 py-3 text-xs font-bold text-white shadow-sm transition-all hover:bg-[#1e3a8a]"
                                    >
                                        <span>Написать в Telegram</span>
                                        <span>➔</span>
                                    </a>
                                </div>
                            </div>
                        </div>

                        {/* Карточка юридических реквизитов */}
                        <div className="rounded-3xl border border-slate-200/80 bg-white p-8 shadow-sm">
                            <h2 className="mb-4 text-sm font-black uppercase tracking-wider text-[#1e3a8a]">
                                Юридическая информация
                            </h2>
                            <div className="space-y-2.5 text-sm text-slate-600">
                                <p>
                                    <strong className="font-bold text-[#0f172a]">
                                        Организация:
                                    </strong>{" "}
                                    {legalName}
                                </p>
                                <p>
                                    <strong className="font-bold text-[#0f172a]">
                                        ИНН / КПП:
                                    </strong>{" "}
                                    {inn}
                                    {kpp ? ` / ${kpp}` : ""}
                                </p>
                                <p>
                                    <strong className="font-bold text-[#0f172a]">
                                        ОГРН:
                                    </strong>{" "}
                                    {ogrn}
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Правая колонка: Единая форма заявки */}
                    <div className="lg:col-span-7">
                        <ContactForm />
                    </div>
                </div>
            </div>
        </div>
    );
}
