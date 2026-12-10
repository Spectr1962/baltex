"use client";

import { useState, useMemo } from "react";
import { ConsultationModal } from "./ConsultationModal";
import { reachYmGoal } from "./YandexMetrika";

type EntityType = "ip" | "ooo";
type TaxSystem = "usn6" | "usn15" | "usn_nds" | "osno";

const TAX_OPTIONS: {
    id: TaxSystem;
    label: string;
    subtitle: string;
    baseAdd: number;
    icon: string;
}[] = [
        {
            id: "usn6",
            label: "УСН «Доходы» (6%)",
            subtitle: "Учёт поступлений, книга КУДиР и декларация раз в год",
            baseAdd: 0,
            icon: "/icons-3d/taxes.png",
        },
        {
            id: "usn15",
            label: "УСН «Доходы − Расходы» (15%)",
            subtitle: "Проверка закрывающих документов и оптимизация налоговой базы",
            baseAdd: 4000,
            icon: "/icons-3d/accounting.png",
        },
        {
            id: "usn_nds",
            label: "УСН с НДС (5% / 7%)",
            subtitle: "Книги покупок и продаж, ежеквартальные декларации по НДС",
            baseAdd: 8000,
            icon: "/icons-3d/reporting.png",
        },
        {
            id: "osno",
            label: "ОСНО (с НДС 22%)",
            subtitle: "Полный бухгалтерский и налоговый учёт с проверкой контрагентов",
            baseAdd: 12000,
            icon: "/icons-3d/compliance.png",
        },
    ];

export function ServicePriceCalculator() {
    const [entity, setEntity] = useState<EntityType>("ip");
    const [tax, setTax] = useState<TaxSystem>("usn6");
    const [employees, setEmployees] = useState<number>(2);
    const [operations, setOperations] = useState<number>(40);
    const [isModalOpen, setIsModalOpen] = useState(false);

    const selectedTaxObj =
        TAX_OPTIONS.find((t) => t.id === tax) ?? TAX_OPTIONS[0]!;

    const { monthlyPrice, firstMonthPromoPrice } = useMemo(() => {
        const entityBase = entity === "ip" ? 9000 : 15000;
        const taxAdd = selectedTaxObj.baseAdd;
        const employeesAdd = employees * 1200;
        const operationsAdd =
            operations <= 30 ? 0 : Math.ceil((operations - 30) / 25) * 2500;

        const total = entityBase + taxAdd + employeesAdd + operationsAdd;
        const discounted = Math.round((total * 0.7) / 100) * 100;

        return {
            monthlyPrice: total,
            firstMonthPromoPrice: discounted,
        };
    }, [entity, selectedTaxObj.baseAdd, employees, operations]);
    return (
        <>
            <section className="mb-14 sm:mb-20">
                <div className="mb-6 flex flex-col justify-between gap-4 border-b border-slate-200/80 pb-5 sm:mb-8 lg:flex-row lg:items-end">
                    <div>
                        <span className="mb-1 block text-xs font-bold uppercase tracking-wider text-[#0070f3]">
                            Конфигуратор тарифа
                        </span>
                        <h2 className="text-2xl font-black tracking-tight text-[#1e3a8a] sm:text-4xl">
                            Соберите обслуживание под ваш бизнес
                        </h2>
                    </div>

                    <div className="lg:text-right">
                        <div className="text-sm font-black text-[#1e3a8a] sm:text-base">
                            От {firstMonthPromoPrice.toLocaleString("ru-RU")} ₽ за 1-й месяц со скидкой 30%
                        </div>
                        <div className="text-xs text-slate-500">
                            Далее {monthlyPrice.toLocaleString("ru-RU")} ₽ / мес · Экспресс-аудит 1С включён
                        </div>
                    </div>
                </div>

                <div className="mb-8 hidden grid-cols-3 gap-4 rounded-2xl border border-slate-200/70 bg-white/80 px-6 py-3.5 text-xs font-semibold text-slate-600 lg:grid">
                    <div className="flex items-center justify-center gap-2">
                        <span className="text-[#0070f3]">✓</span>
                        <span>100% финансовая гарантия от штрафов в договоре</span>
                    </div>
                    <div className="flex items-center justify-center gap-2 border-x border-slate-200/70">
                        <span className="text-[#0070f3]">✓</span>
                        <span>Подключение и настройка 1С за 1 рабочий день</span>
                    </div>
                    <div className="flex items-center justify-center gap-2">
                        <span className="text-[#0070f3]">✓</span>
                        <span>Персональный главбух и налоговый юрист на связи</span>
                    </div>
                </div>

                <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-12">
                    <div className="lg:sticky lg:top-28 lg:col-span-6">
                        <div className="relative overflow-hidden rounded-[32px] border border-slate-200/80 bg-white p-7 shadow-xs sm:p-10">
                            <div className="mb-6 flex items-center justify-between">
                                <span className="rounded-full bg-[#0070f3]/10 px-3.5 py-1 text-[11px] font-bold uppercase tracking-wider text-[#0070f3]">
                                    Выгода −30% на старт
                                </span>
                                <span className="text-xs font-bold text-slate-400">
                                    {entity === "ip" ? "ИП" : "ООО"} · {selectedTaxObj.label}
                                </span>
                            </div>

                            <div className="my-4 flex flex-col items-center justify-center rounded-3xl bg-slate-50/90 py-7">
                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                <img
                                    src={selectedTaxObj.icon}
                                    alt={selectedTaxObj.label}
                                    className="mb-3 h-32 w-32 object-contain transition-all duration-300 sm:h-36 sm:w-36"
                                />
                                <div className="text-center text-xs font-semibold text-slate-500">
                                    Штат:{" "}
                                    <span className="font-bold text-[#1e3a8a]">
                                        {employees} чел.
                                    </span>{" "}
                                    · Документов:{" "}
                                    <span className="font-bold text-[#1e3a8a]">
                                        до {operations} / мес
                                    </span>
                                </div>
                            </div>

                            <div className="mt-6 flex flex-col justify-between gap-4 border-t border-slate-100 pt-6 sm:flex-row sm:items-end">
                                <div>
                                    <div className="text-xs font-semibold text-slate-400">
                                        Первый месяц обслуживания:
                                    </div>
                                    <div className="text-3xl font-black tracking-tight text-[#1e3a8a] sm:text-4xl">
                                        {firstMonthPromoPrice.toLocaleString("ru-RU")} ₽
                                    </div>
                                    <div className="mt-0.5 text-xs text-slate-500">
                                        Со 2-го месяца:{" "}
                                        <span className="font-bold text-slate-700">
                                            {monthlyPrice.toLocaleString("ru-RU")} ₽ / мес
                                        </span>
                                    </div>
                                </div>

                                <button
                                    type="button"
                                    onClick={() => {
                                        reachYmGoal("calc_submit", {
                                            entity,
                                            tax,
                                            employees,
                                            operations,
                                            monthlyPrice,
                                        });
                                        setIsModalOpen(true);
                                    }}
                                    className="inline-flex h-12 shrink-0 items-center justify-center rounded-full bg-[#0070f3] px-7 text-sm font-bold text-white shadow-sm transition-all hover:bg-[#005bb5] active:scale-95"
                                >
                                    Закрепить тариф
                                </button>
                            </div>
                        </div>
                    </div>
                    <div className="space-y-9 lg:col-span-6">
                        <div>
                            <h3 className="mb-3.5 text-xl font-black tracking-tight text-[#1e3a8a] sm:text-2xl">
                                Форма бизнеса.{" "}
                                <span className="font-semibold text-slate-400">
                                    Выберите тип регистрации.
                                </span>
                            </h3>

                            <div className="grid grid-cols-2 gap-3.5">
                                <button
                                    type="button"
                                    onClick={() => setEntity("ip")}
                                    className={`flex flex-col justify-between rounded-2xl border bg-white p-5 text-left transition-all ${entity === "ip"
                                            ? "border-[#0070f3] ring-2 ring-[#0070f3]"
                                            : "border-slate-300/80 hover:border-slate-400"
                                        }`}
                                >
                                    <div>
                                        <div className="text-lg font-black text-[#1e3a8a]">
                                            ИП
                                        </div>
                                        <div className="mt-1 text-xs leading-snug text-slate-500">
                                            Предприниматель без лишней отчётности
                                        </div>
                                    </div>
                                    <div className="mt-4 text-xs font-bold text-slate-700">
                                        от 9 000 ₽ / мес
                                    </div>
                                </button>

                                <button
                                    type="button"
                                    onClick={() => setEntity("ooo")}
                                    className={`flex flex-col justify-between rounded-2xl border bg-white p-5 text-left transition-all ${entity === "ooo"
                                            ? "border-[#0070f3] ring-2 ring-[#0070f3]"
                                            : "border-slate-300/80 hover:border-slate-400"
                                        }`}
                                >
                                    <div>
                                        <div className="text-lg font-black text-[#1e3a8a]">
                                            ООО
                                        </div>
                                        <div className="mt-1 text-xs leading-snug text-slate-500">
                                            Бухгалтерский баланс и учёт расчётных счетов
                                        </div>
                                    </div>
                                    <div className="mt-4 text-xs font-bold text-slate-700">
                                        от 15 000 ₽ / мес
                                    </div>
                                </button>
                            </div>
                        </div>

                        <div>
                            <h3 className="mb-3.5 text-xl font-black tracking-tight text-[#1e3a8a] sm:text-2xl">
                                Налоговый режим.{" "}
                                <span className="font-semibold text-slate-400">
                                    Какая система применяется?
                                </span>
                            </h3>

                            <div className="space-y-3">
                                {TAX_OPTIONS.map((opt) => {
                                    const selected = tax === opt.id;
                                    return (
                                        <button
                                            key={opt.id}
                                            type="button"
                                            onClick={() => setTax(opt.id)}
                                            className={`flex w-full items-center justify-between gap-4 rounded-2xl border bg-white p-5 text-left transition-all ${selected
                                                    ? "border-[#0070f3] ring-2 ring-[#0070f3]"
                                                    : "border-slate-300/80 hover:border-slate-400"
                                                }`}
                                        >
                                            <div>
                                                <div className="text-sm font-black text-[#1e3a8a] sm:text-base">
                                                    {opt.label}
                                                </div>
                                                <div className="mt-1 text-xs leading-snug text-slate-500">
                                                    {opt.subtitle}
                                                </div>
                                            </div>
                                            <div className="shrink-0 text-right text-xs font-bold text-slate-700">
                                                {opt.baseAdd === 0
                                                    ? "Базовый"
                                                    : `+${opt.baseAdd.toLocaleString("ru-RU")} ₽`}
                                            </div>
                                        </button>
                                    );
                                })}
                            </div>
                        </div>
                        <div>
                            <h3 className="mb-3.5 text-xl font-black tracking-tight text-[#1e3a8a] sm:text-2xl">
                                Масштаб бизнеса.{" "}
                                <span className="font-semibold text-slate-400">
                                    Укажите штат и документооборот.
                                </span>
                            </h3>

                            <div className="space-y-3.5">
                                <div className="rounded-2xl border border-slate-300/80 bg-white p-5">
                                    <div className="mb-2.5 flex items-center justify-between">
                                        <span className="text-sm font-black text-[#1e3a8a]">
                                            Сотрудников в штате
                                        </span>
                                        <span className="rounded-full bg-[#1e3a8a] px-3 py-0.5 text-xs font-black text-white">
                                            {employees} чел.
                                        </span>
                                    </div>
                                    <input
                                        type="range"
                                        min={0}
                                        max={30}
                                        value={employees}
                                        onChange={(e) =>
                                            setEmployees(Number(e.target.value))
                                        }
                                        aria-label="Количество сотрудников в штате"
                                        className="w-full accent-[#0070f3]"
                                    />
                                    <div className="mt-1 flex justify-between text-[11px] text-slate-400">
                                        <span>Без сотрудников (0)</span>
                                        <span>15 чел.</span>
                                        <span>30+ чел.</span>
                                    </div>
                                </div>

                                <div className="rounded-2xl border border-slate-300/80 bg-white p-5">
                                    <div className="mb-2.5 flex items-center justify-between">
                                        <span className="text-sm font-black text-[#1e3a8a]">
                                            Первичных документов в месяц
                                        </span>
                                        <span className="rounded-full bg-[#1e3a8a] px-3 py-0.5 text-xs font-black text-white">
                                            до {operations} шт.
                                        </span>
                                    </div>
                                    <input
                                        type="range"
                                        min={10}
                                        max={250}
                                        step={10}
                                        value={operations}
                                        onChange={(e) =>
                                            setOperations(Number(e.target.value))
                                        }
                                        aria-label="Количество документов и операций в месяц"
                                        className="w-full accent-[#0070f3]"
                                    />
                                    <div className="mt-1 flex justify-between text-[11px] text-slate-400">
                                        <span>10 шт.</span>
                                        <span>120 шт.</span>
                                        <span>250+ шт.</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <ConsultationModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
            />
        </>
    );
}
