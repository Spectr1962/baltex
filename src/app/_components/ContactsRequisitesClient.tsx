"use client";

import { useState } from "react";

const REQUISITES_LIST = [
    {
        label: "Полное наименование",
        value: "Общество с ограниченной ответственностью «БАЛТЭКС»",
    },
    {
        label: "ИНН",
        value: "7816490602",
    },
    {
        label: "КПП",
        value: "770201001",
    },
    {
        label: "ОГРН",
        value: "1107847183465",
    },
    {
        label: "Юридический и фактический адрес",
        value: "123112, г. Москва, Пресненская набережная, д. 12",
    },
    {
        label: "Электронная почта для документов и ЭДО",
        value: "baltex.ru@gmail.com",
    },
];

const FULL_CARD_TEXT = `ООО «БАЛТЭКС»
ИНН: 7816490602
КПП: 770201001
ОГРН: 1107847183465
Адрес: 123112, г. Москва, Пресненская набережная, д. 12
Телефон: +7 (965) 208-3-777
Email: baltex.ru@gmail.com`;

export function ContactsRequisitesClient() {
    const [copiedField, setCopiedField] = useState<string | null>(null);

    const handleCopy = async (key: string, text: string) => {
        try {
            await navigator.clipboard.writeText(text);
            setCopiedField(key);
            setTimeout(() => setCopiedField(null), 2000);
        } catch {
            // Игнорируем, если буфер обмена недоступен
        }
    };
    return (
        <section className="mb-12 rounded-3xl border border-slate-200/80 bg-white p-8 shadow-sm sm:p-10">
            <div className="mb-6 flex flex-col justify-between gap-4 border-b border-slate-100 pb-5 sm:flex-row sm:items-center">
                <div>
                    <span className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#0070f3]">
                        Официальная регистрация с 2010 года
                    </span>
                    <h2 className="text-2xl font-black tracking-tight text-[#1e3a8a]">
                        Карточка предприятия и реквизиты
                    </h2>
                </div>

                <button
                    type="button"
                    onClick={() => handleCopy("all", FULL_CARD_TEXT)}
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#1e3a8a] px-5 py-3 text-xs font-bold text-white shadow-xs transition-all hover:bg-[#172554] active:scale-95"
                >
                    <span>
                        {copiedField === "all"
                            ? "✓ Реквизиты скопированы"
                            : "Скопировать все реквизиты"}
                    </span>
                </button>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {REQUISITES_LIST.map((item) => {
                    const isCopied = copiedField === item.label;
                    return (
                        <div
                            key={item.label}
                            className="flex flex-col justify-between rounded-2xl border border-slate-200/70 bg-slate-50/60 p-4 transition-colors hover:border-[#0070f3]/30 hover:bg-white"
                        >
                            <div>
                                <div className="mb-1 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                                    {item.label}
                                </div>
                                <div className="text-sm font-bold leading-snug text-[#0f172a]">
                                    {item.value}
                                </div>
                            </div>

                            <button
                                type="button"
                                onClick={() =>
                                    handleCopy(item.label, item.value)
                                }
                                className="mt-3 self-start text-xs font-bold text-[#0070f3] transition-opacity hover:opacity-80"
                            >
                                {isCopied ? "✓ Скопировано" : "Скопировать ❐"}
                            </button>
                        </div>
                    );
                })}
            </div>
        </section>
    );
}
