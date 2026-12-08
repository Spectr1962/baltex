"use client";

import { useState, useMemo } from "react";
import { ConsultationModal } from "./ConsultationModal";
import { reachYmGoal } from "./YandexMetrika";

type EntityType = "ip" | "ooo";
type TaxSystem = "usn6" | "usn15" | "usn_nds" | "osno";

const TAX_OPTIONS: { id: TaxSystem; label: string; baseAdd: number }[] = [
    { id: "usn6", label: "УСН «Доходы» (6%)", baseAdd: 0 },
    { id: "usn15", label: "УСН «Доходы − Расходы» (15%)", baseAdd: 4000 },
    { id: "usn_nds", label: "УСН с НДС (5% / 7%)", baseAdd: 8000 },
    { id: "osno", label: "ОСНО (с НДС 22%)", baseAdd: 12000 },
];

export function ServicePriceCalculator() {
    const [entity, setEntity] = useState<EntityType>("ip");
    const [tax, setTax] = useState<TaxSystem>("usn6");
    const [employees, setEmployees] = useState<number>(2);
    const [operations, setOperations] = useState<number>(40);
    const [isModalOpen, setIsModalOpen] = useState(false);

    const { monthlyPrice, firstMonthPromoPrice } = useMemo(() => {
        const entityBase = entity === "ip" ? 9000 : 15000;
        const taxAdd =
            TAX_OPTIONS.find((t) => t.id === tax)?.baseAdd ?? 0;
        const employeesAdd = employees * 1200;
        const operationsAdd =
            operations <= 30 ? 0 : Math.ceil((operations - 30) / 25) * 2500;

        const total = entityBase + taxAdd + employeesAdd + operationsAdd;
        const discounted = Math.round((total * 0.7) / 100) * 100;

        return {
            monthlyPrice: total,
            firstMonthPromoPrice: discounted,
        };
    }, [entity, tax, employees, operations]);
    return (
        <>
            <section className="mb-20 rounded-3xl border border-slate-200/80 bg-white p-8 shadow-sm sm:p-12">
                <div className="mb-8 max-w-3xl">
                    <span className="mb-2.5 inline-block rounded-full bg-[#0070f3]/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#0070f3]">
                        Онлайн-расчёт за 10 секунд
                    </span>
                    <h2 className="mb-3 text-2xl font-black tracking-tight text-[#1e3a8a] sm:text-4xl">
                        Калькулятор стоимости бухгалтерского обслуживания
                    </h2>
                    <p className="text-sm leading-snug text-slate-600 sm:text-base">
                        Укажите параметры вашей компании, чтобы узнать ориентировочный тариф сопровождения под ключ со страховкой от штрафов и скидкой 30% на первый месяц.
                    </p>
                </div>

                <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
                    {/* Левая колонка: Настройки */}
                    <div className="space-y-6 lg:col-span-7">
                        {/* 1. Форма бизнеса */}
                        <div>
                            <label className="mb-2.5 block text-xs font-black uppercase tracking-wider text-slate-400">
                                1. Форма регистрации бизнеса
                            </label>
                            <div className="grid grid-cols-2 gap-3">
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
                                    className={`rounded-2xl border px-4 py-3.5 text-left transition-all ${entity === "ip"
                                            ? "border-[#0070f3] bg-[#0070f3]/8 text-[#1e3a8a] shadow-xs"
                                            : "border-slate-200 bg-slate-50/70 text-slate-600 hover:bg-white"
                                        }`}
                                >
                                    <div className="text-sm font-black">ИП</div>
                                    <div className="text-[11px] text-slate-500">
                                        Индивидуальный предприниматель
                                    </div>
                                </button>

                                <button
                                    type="button"
                                    onClick={() => setEntity("ooo")}
                                    className={`rounded-2xl border px-4 py-3.5 text-left transition-all ${entity === "ooo"
                                            ? "border-[#0070f3] bg-[#0070f3]/8 text-[#1e3a8a] shadow-xs"
                                            : "border-slate-200 bg-slate-50/70 text-slate-600 hover:bg-white"
                                        }`}
                                >
                                    <div className="text-sm font-black">ООО</div>
                                    <div className="text-[11px] text-slate-500">
                                        Общество с ограниченной ответственностью
                                    </div>
                                </button>
                            </div>
                        </div>

                        {/* 2. Система налогообложения */}
                        <div>
                            <label className="mb-2.5 block text-xs font-black uppercase tracking-wider text-slate-400">
                                2. Система налогообложения
                            </label>
                            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                                {TAX_OPTIONS.map((opt) => (
                                    <button
                                        key={opt.id}
                                        type="button"
                                        onClick={() => setTax(opt.id)}
                                        className={`rounded-2xl border px-4 py-3 text-left text-xs font-bold transition-all sm:text-sm ${tax === opt.id
                                                ? "border-[#0070f3] bg-[#0070f3]/8 text-[#1e3a8a] shadow-xs"
                                                : "border-slate-200 bg-slate-50/70 text-slate-600 hover:bg-white"
                                            }`}
                                    >
                                        {opt.label}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* 3. Сотрудники и операции (ползунки) */}
                        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                            <div className="rounded-2xl border border-slate-200/70 bg-slate-50/60 p-4">
                                <div className="mb-2 flex items-center justify-between">
                                    <span className="text-xs font-bold text-slate-600">
                                        Сотрудников в штате
                                    </span>
                                    <span className="rounded-lg bg-[#1e3a8a] px-2.5 py-0.5 text-xs font-black text-white">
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
                                <div className="mt-1 flex justify-between text-[10px] text-slate-400">
                                    <span>Без штата (0)</span>
                                    <span>30+ чел.</span>
                                </div>
                            </div>

                            <div className="rounded-2xl border border-slate-200/70 bg-slate-50/60 p-4">
                                <div className="mb-2 flex items-center justify-between">
                                    <span className="text-xs font-bold text-slate-600">
                                        Документов в месяц
                                    </span>
                                    <span className="rounded-lg bg-[#1e3a8a] px-2.5 py-0.5 text-xs font-black text-white">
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
                                <div className="mt-1 flex justify-between text-[10px] text-slate-400">
                                    <span>10 шт.</span>
                                    <span>250+ шт.</span>
                                </div>
                            </div>
                        </div>
                    </div>
                    {/* Правая колонка: Итоговый расчёт */}
                    <div className="flex flex-col justify-between rounded-3xl border border-blue-200/80 bg-gradient-to-br from-[#1e3a8a] to-[#0f2560] p-7 text-white shadow-md sm:p-8 lg:col-span-5">
                        <div>
                            <span className="mb-3 inline-block rounded-full bg-white/15 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-blue-100">
                                Акция: −30% на первый месяц
                            </span>

                            <div className="mb-1 text-xs text-blue-200">
                                Первый месяц обслуживания:
                            </div>
                            <div className="mb-3 text-3xl font-black tracking-tight sm:text-4xl">
                                {firstMonthPromoPrice.toLocaleString("ru-RU")} ₽
                                <span className="text-base font-medium text-blue-200">
                                    {" "}
                                    / мес
                                </span>
                            </div>

                            <div className="mb-6 text-xs text-blue-200">
                                Далее со 2-го месяца:{" "}
                                <span className="font-bold text-white">
                                    {monthlyPrice.toLocaleString("ru-RU")} ₽ / мес
                                </span>
                            </div>

                            <ul className="mb-8 space-y-2.5 border-t border-white/15 pt-5 text-xs text-blue-100">
                                <li className="flex items-center gap-2">
                                    <span className="text-emerald-300">✓</span>
                                    <span>
                                        Ведение 1С, расчёт налогов и сдача отчётности
                                    </span>
                                </li>
                                <li className="flex items-center gap-2">
                                    <span className="text-emerald-300">✓</span>
                                    <span>
                                        Бесплатный экспресс-аудит базы при переходе
                                    </span>
                                </li>
                                <li className="flex items-center gap-2">
                                    <span className="text-emerald-300">✓</span>
                                    <span>
                                        100% финансовая гарантия от штрафов в договоре
                                    </span>
                                </li>
                            </ul>
                        </div>

                        <div>
                            <button
                                type="button"
                                onClick={() => setIsModalOpen(true)}
                                className="w-full rounded-xl bg-white px-6 py-4 text-center text-sm font-black text-[#1e3a8a] shadow-sm transition-transform hover:scale-[1.01] active:scale-[0.99]"
                            >
                                Закрепить скидку 30% и получить расчёт
                            </button>
                            <p className="mt-2.5 text-center text-[11px] text-blue-200/80">
                                Точную стоимость зафиксируем после 15-минутного разбора
                            </p>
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
