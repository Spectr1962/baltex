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
    sceneBadge: string;
}[] = [
        {
            id: "usn6",
            label: "УСН «Доходы» (6%)",
            subtitle: "КУДиР и декларация раз в год",
            baseAdd: 0,
            icon: "/icons-3d/taxes.png",
            sceneBadge: "Авторасчёт 6% и КУДиР",
        },
        {
            id: "usn15",
            label: "УСН «Доходы − Расходы» (15%)",
            subtitle: "Учёт расходов и оптимизация базы",
            baseAdd: 4000,
            icon: "/icons-3d/accounting.png",
            sceneBadge: "Проверка закрывающих",
        },
        {
            id: "usn_nds",
            label: "УСН с НДС (5% / 7%)",
            subtitle: "Книги покупок, продаж и НДС",
            baseAdd: 8000,
            icon: "/icons-3d/reporting.png",
            sceneBadge: "Книга покупок и продаж",
        },
        {
            id: "osno",
            label: "ОСНО (с НДС 22%)",
            subtitle: "Полный учёт и проверка контрагентов",
            baseAdd: 12000,
            icon: "/icons-3d/compliance.png",
            sceneBadge: "Главбух + защита НДС",
        },
    ];
const OFFICE_STAGES: {
    src: string;
    stageTitle: string;
    badge: string;
}[] = [
        {
            src: "/icons-3d/office/office-1.png",
            stageTitle: "Кабинет основателя · Без штата",
            badge: "Соло-бизнес",
        },
        {
            src: "/icons-3d/office/office-2.png",
            stageTitle: "Офис на 5 мест · Переговорная и зона печати",
            badge: "Малая команда",
        },
        {
            src: "/icons-3d/office/office-3.png",
            stageTitle: "Кабинет руководителя + опенспейс",
            badge: "Растущий штат",
        },
        {
            src: "/icons-3d/office/office-4.png",
            stageTitle: "Директор, зам, переговорная и большой штат",
            badge: "Системная компания",
        },
    ];

export function ServicePriceCalculator() {
    const [entity, setEntity] = useState<EntityType>("ip");
    const [tax, setTax] = useState<TaxSystem>("usn6");
    const [employees, setEmployees] = useState<number>(0);
    const [operations, setOperations] = useState<number>(40);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });

    const selectedTaxObj =
        TAX_OPTIONS.find((t) => t.id === tax) ?? TAX_OPTIONS[0]!;

    const officeStageIndex = useMemo(() => {
        if (employees === 0) return 0;
        if (employees <= 5) return 1;
        if (employees <= 15) return 2;
        return 3;
    }, [employees]);

    const currentOffice = OFFICE_STAGES[officeStageIndex] ?? OFFICE_STAGES[0]!;

    const docStackLayers = useMemo(() => {
        if (operations <= 40) return 1;
        if (operations <= 90) return 2;
        if (operations <= 150) return 3;
        if (operations <= 200) return 4;
        return 5;
    }, [operations]);
    const { monthlyPrice, firstMonthPromoPrice } = useMemo(() => {
        const entityBase = entity === "ip" ? 9000 : 15000;
        const taxAdd = selectedTaxObj.baseAdd;
        const employeesAdd = employees * 1200;
        const extraOps = Math.max(0, operations - 30);
        const operationsAdd = Math.ceil(extraOps / 25) * 2500;

        const total = entityBase + taxAdd + employeesAdd + operationsAdd;
        const discounted = Math.round((total * 0.7) / 100) * 100;

        return {
            monthlyPrice: total,
            firstMonthPromoPrice: discounted,
        };
    }, [entity, selectedTaxObj.baseAdd, employees, operations]);

    const handleShowcaseMouseMove = (e: React.MouseEvent) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const relX = (e.clientX - rect.left) / rect.width - 0.5;
        const relY = (e.clientY - rect.top) / rect.height - 0.5;
        setTilt({
            rotateX: Number((-relY * 8).toFixed(2)),
            rotateY: Number((relX * 10).toFixed(2)),
        });
    };

    const handleShowcaseMouseLeave = () => {
        setTilt({ rotateX: 0, rotateY: 0 });
    };

    return (
        <>
            <section className="relative mb-14 sm:mb-20">
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-10 -left-16 -z-10 h-72 w-72 rounded-full bg-[#0070f3]/12 blur-3xl sm:h-96 sm:w-96"
                />
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute right-0 bottom-4 -z-10 h-72 w-72 rounded-full bg-[#1e3a8a]/10 blur-3xl sm:h-96 sm:w-96"
                />

                <div className="mb-5 flex flex-col justify-between gap-2 border-b border-slate-200/70 pb-4 sm:mb-6 lg:flex-row lg:items-end">
                    <div>
                        <span className="mb-1 block text-xs font-bold uppercase tracking-wider text-[#0070f3]">
                            Конфигуратор тарифа
                        </span>
                        <h2 className="text-2xl font-black tracking-tight text-[#1e3a8a] sm:text-4xl">
                            Соберите обслуживание под ваш бизнес
                        </h2>
                    </div>

                    <div className="hidden lg:block lg:text-right">
                        <div className="text-sm font-black text-[#1e3a8a]">
                            100% гарантия от штрафов · Старт в 1С за 1 день
                        </div>
                        <div className="text-xs text-slate-500">
                            Скидка 30% на первый месяц обслуживания включена
                        </div>
                    </div>
                </div>
                <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12 lg:gap-8">
                    <div className="sticky top-20 z-30 lg:static lg:z-10 lg:col-span-5 lg:flex">
                        <div className="relative -mx-[3px] flex w-[calc(100%+6px)] flex-col justify-between rounded-[28px] border border-slate-200/80 bg-white p-4 shadow-[0_18px_45px_rgba(30,58,138,0.08)] lg:mx-0 lg:w-full lg:rounded-[32px] lg:p-7">
                            <div className="mb-1 flex items-center justify-between gap-2">
                                <span className="shrink-0 rounded-full border border-[#0070f3]/20 bg-[#0070f3]/10 px-3 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#0070f3] sm:text-[11px]">
                                    {currentOffice.badge}
                                </span>
                                <span className="truncate text-[11px] font-bold text-slate-500">
                                    {entity === "ip" ? "ИП" : "ООО"} · {selectedTaxObj.label}
                                </span>
                            </div>

                            <div
                                onMouseMove={handleShowcaseMouseMove}
                                onMouseLeave={handleShowcaseMouseLeave}
                                className="relative my-auto flex flex-col items-center justify-center px-2 py-1"
                                style={{ perspective: "900px" }}
                            >
                                <div className="pointer-events-none absolute top-2 left-2 z-20 inline-flex items-center gap-1.5 rounded-full border border-slate-200/80 bg-white/95 px-2.5 py-1 text-[10px] font-bold text-[#1e3a8a] shadow-xs">
                                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#0070f3]" />
                                    <span>{selectedTaxObj.sceneBadge}</span>
                                </div>

                                {entity === "ooo" && (
                                    <div className="pointer-events-none absolute top-2 right-2 z-20 inline-flex items-center gap-1.5 rounded-full border border-[#1e3a8a]/20 bg-[#1e3a8a] px-2.5 py-1 text-[10px] font-bold text-white shadow-xs">
                                        <span>Печать ООО</span>
                                    </div>
                                )}

                                <div
                                    className="relative h-[280px] w-full max-w-[295px] transition-transform duration-200 ease-out sm:h-[330px] sm:max-w-[365px]"
                                    style={{
                                        transform: `rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`,
                                    }}
                                >
                                    {OFFICE_STAGES.map((stage, idx) => {
                                        const isCurrent = idx === officeStageIndex;
                                        return (
                                            /* eslint-disable-next-line @next/next/no-img-element */
                                            <img
                                                key={stage.src}
                                                src={stage.src}
                                                alt={stage.stageTitle}
                                                className={`absolute inset-0 h-full w-full object-contain [mask-image:radial-gradient(circle,black_68%,transparent_98%)] transition-all duration-500 ${isCurrent
                                                        ? "scale-100 opacity-100"
                                                        : "pointer-events-none scale-95 opacity-0"
                                                    }`}
                                            />
                                        );
                                    })}

                                    <div
                                        key={selectedTaxObj.id}
                                        className="pointer-events-none absolute right-1 bottom-2 z-20 flex h-16 w-16 items-center justify-center rounded-2xl border border-white bg-white/95 p-1.5 shadow-[0_10px_25px_rgba(30,58,138,0.14)] transition-all duration-300 sm:h-20 sm:w-20"
                                    >
                                        {/* eslint-disable-next-line @next/next/no-img-element */}
                                        <img
                                            src={selectedTaxObj.icon}
                                            alt={selectedTaxObj.label}
                                            className="h-full w-full object-contain"
                                        />
                                    </div>

                                    <div className="pointer-events-none absolute bottom-2 left-1 z-20 flex flex-col items-center rounded-2xl border border-slate-200/80 bg-white/95 px-2.5 py-2 shadow-[0_10px_25px_rgba(30,58,138,0.12)]">
                                        <div className="flex flex-col-reverse gap-1">
                                            {Array.from({ length: docStackLayers }).map(
                                                (_, layerIdx) => (
                                                    <span
                                                        key={layerIdx}
                                                        className={`block h-1.5 w-9 rounded-full transition-all duration-300 ${layerIdx % 2 === 0
                                                                ? "bg-[#0070f3]"
                                                                : "bg-[#1e3a8a]"
                                                            }`}
                                                    />
                                                )
                                            )}
                                        </div>
                                        <span className="mt-1.5 text-[9px] font-black uppercase tracking-wider text-slate-500">
                                            {operations} док.
                                        </span>
                                    </div>
                                </div>
                                <div className="mt-1 inline-flex items-center gap-2 rounded-full border border-slate-200/70 bg-slate-50/80 px-3.5 py-1 text-center text-xs font-medium text-slate-600">
                                    <span>
                                        Штат:{" "}
                                        <strong className="font-bold text-[#1e3a8a]">
                                            {employees} чел.
                                        </strong>
                                    </span>
                                    <span className="text-slate-300">·</span>
                                    <span>
                                        Документов:{" "}
                                        <strong className="font-bold text-[#1e3a8a]">
                                            до {operations} / мес
                                        </strong>
                                    </span>
                                </div>
                            </div>

                            <div className="mt-4 hidden items-end justify-between gap-4 border-t border-slate-200/60 pt-4 lg:flex">
                                <div>
                                    <div className="text-[11px] font-semibold text-slate-400">
                                        Первый месяц обслуживания:
                                    </div>
                                    <div className="text-3xl font-black tracking-tight text-[#1e3a8a]">
                                        {firstMonthPromoPrice.toLocaleString("ru-RU")} ₽
                                    </div>
                                    <div className="mt-0.5 text-[11px] text-slate-500">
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
                                    className="inline-flex h-11 shrink-0 items-center justify-center rounded-full bg-[#0070f3] px-6 text-sm font-bold text-white shadow-[0_8px_20px_rgba(0,112,243,0.28)] transition-all hover:bg-[#005bb5] active:scale-95"
                                >
                                    Закрепить тариф
                                </button>
                            </div>
                        </div>
                    </div>
                    <div className="flex flex-col justify-between space-y-6 lg:col-span-7 lg:space-y-5">
                        <div>
                            <h3 className="mb-2.5 text-lg font-black tracking-tight text-[#1e3a8a] sm:text-xl">
                                1. Форма бизнеса.{" "}
                                <span className="font-semibold text-slate-400">
                                    Тип регистрации.
                                </span>
                            </h3>

                            <div className="grid grid-cols-2 gap-3">
                                <button
                                    type="button"
                                    onClick={() => setEntity("ip")}
                                    className={`flex flex-col justify-between rounded-2xl border p-4 text-left backdrop-blur-xl transition-all duration-200 ${entity === "ip"
                                            ? "border-[#0070f3] bg-white/90 shadow-[0_10px_28px_rgba(0,112,243,0.14),inset_0_1px_0_rgba(255,255,255,1)] ring-1 ring-[#0070f3]"
                                            : "border-white/85 bg-white/60 shadow-[0_4px_16px_rgba(15,23,42,0.03),inset_0_1px_0_rgba(255,255,255,0.9)] hover:bg-white/80"
                                        }`}
                                >
                                    <div className="flex items-center justify-between">
                                        <span className="text-base font-black text-[#1e3a8a]">
                                            ИП
                                        </span>
                                        <span className="text-xs font-bold text-slate-600">
                                            от 9 000 ₽
                                        </span>
                                    </div>
                                    <div className="mt-1 text-xs leading-snug text-slate-500">
                                        Без лишней отчётности и баланса
                                    </div>
                                </button>

                                <button
                                    type="button"
                                    onClick={() => setEntity("ooo")}
                                    className={`flex flex-col justify-between rounded-2xl border p-4 text-left backdrop-blur-xl transition-all duration-200 ${entity === "ooo"
                                            ? "border-[#0070f3] bg-white/90 shadow-[0_10px_28px_rgba(0,112,243,0.14),inset_0_1px_0_rgba(255,255,255,1)] ring-1 ring-[#0070f3]"
                                            : "border-white/85 bg-white/60 shadow-[0_4px_16px_rgba(15,23,42,0.03),inset_0_1px_0_rgba(255,255,255,0.9)] hover:bg-white/80"
                                        }`}
                                >
                                    <div className="flex items-center justify-between">
                                        <span className="text-base font-black text-[#1e3a8a]">
                                            ООО
                                        </span>
                                        <span className="text-xs font-bold text-slate-600">
                                            от 15 000 ₽
                                        </span>
                                    </div>
                                    <div className="mt-1 text-xs leading-snug text-slate-500">
                                        Бухгалтерский баланс и расчётные счета
                                    </div>
                                </button>
                            </div>
                        </div>

                        <div>
                            <h3 className="mb-2.5 text-lg font-black tracking-tight text-[#1e3a8a] sm:text-xl">
                                2. Налоговый режим.{" "}
                                <span className="font-semibold text-slate-400">
                                    Система учёта.
                                </span>
                            </h3>

                            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                                {TAX_OPTIONS.map((opt) => {
                                    const selected = tax === opt.id;
                                    return (
                                        <button
                                            key={opt.id}
                                            type="button"
                                            onClick={() => setTax(opt.id)}
                                            className={`flex flex-col justify-between rounded-2xl border p-4 text-left backdrop-blur-xl transition-all duration-200 ${selected
                                                    ? "border-[#0070f3] bg-white/90 shadow-[0_10px_28px_rgba(0,112,243,0.14),inset_0_1px_0_rgba(255,255,255,1)] ring-1 ring-[#0070f3]"
                                                    : "border-white/85 bg-white/60 shadow-[0_4px_16px_rgba(15,23,42,0.03),inset_0_1px_0_rgba(255,255,255,0.9)] hover:bg-white/80"
                                                }`}
                                        >
                                            <div className="flex items-start justify-between gap-2">
                                                <div className="text-sm font-black text-[#1e3a8a]">
                                                    {opt.label}
                                                </div>
                                                <span className="shrink-0 text-[11px] font-bold text-slate-600">
                                                    {opt.baseAdd === 0
                                                        ? "Базовый"
                                                        : `+${opt.baseAdd.toLocaleString("ru-RU")} ₽`}
                                                </span>
                                            </div>
                                            <div className="mt-1 text-xs leading-snug text-slate-500">
                                                {opt.subtitle}
                                            </div>
                                        </button>
                                    );
                                })}
                            </div>
                        </div>
                        <div>
                            <h3 className="mb-2.5 text-lg font-black tracking-tight text-[#1e3a8a] sm:text-xl">
                                3. Масштаб бизнеса.{" "}
                                <span className="font-semibold text-slate-400">
                                    Штат и операции.
                                </span>
                            </h3>

                            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                                <div className="rounded-2xl border border-white/85 bg-white/65 p-4 shadow-[0_4px_16px_rgba(15,23,42,0.03),inset_0_1px_0_rgba(255,255,255,0.9)] backdrop-blur-xl">
                                    <div className="mb-2 flex items-center justify-between">
                                        <span className="text-xs font-black text-[#1e3a8a] sm:text-sm">
                                            Сотрудники в штате
                                        </span>
                                        <span className="rounded-full bg-[#1e3a8a] px-2.5 py-0.5 text-xs font-black text-white shadow-2xs">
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
                                        <span>0 чел.</span>
                                        <span>15 чел.</span>
                                        <span>30+ чел.</span>
                                    </div>
                                </div>

                                <div className="rounded-2xl border border-white/85 bg-white/65 p-4 shadow-[0_4px_16px_rgba(15,23,42,0.03),inset_0_1px_0_rgba(255,255,255,0.9)] backdrop-blur-xl">
                                    <div className="mb-2 flex items-center justify-between">
                                        <span className="text-xs font-black text-[#1e3a8a] sm:text-sm">
                                            Документов в месяц
                                        </span>
                                        <span className="rounded-full bg-[#1e3a8a] px-2.5 py-0.5 text-xs font-black text-white shadow-2xs">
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
                                        <span>120 шт.</span>
                                        <span>250+ шт.</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="rounded-[28px] border border-[#0070f3]/35 bg-white/80 p-6 shadow-[0_18px_42px_rgba(0,112,243,0.12),inset_0_1px_0_rgba(255,255,255,1)] backdrop-blur-2xl lg:hidden">
                            <div className="mb-3 flex items-center justify-between">
                                <span className="rounded-full border border-[#0070f3]/20 bg-[#0070f3]/10 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#0070f3]">
                                    Итоговый расчёт · −30%
                                </span>
                                <span className="text-xs font-bold text-slate-400">
                                    {entity === "ip" ? "ИП" : "ООО"} · {employees} чел.
                                </span>
                            </div>

                            <div className="text-xs font-semibold text-slate-400">
                                Первый месяц обслуживания:
                            </div>
                            <div className="text-3xl font-black tracking-tight text-[#1e3a8a]">
                                {firstMonthPromoPrice.toLocaleString("ru-RU")} ₽
                            </div>
                            <div className="mt-0.5 mb-5 text-xs text-slate-500">
                                Со 2-го месяца:{" "}
                                <span className="font-bold text-slate-700">
                                    {monthlyPrice.toLocaleString("ru-RU")} ₽ / мес
                                </span>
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
                                className="inline-flex h-12 w-full items-center justify-center rounded-full bg-[#0070f3] px-7 text-sm font-bold text-white shadow-[0_8px_22px_rgba(0,112,243,0.3)] transition-all hover:bg-[#005bb5] active:scale-95"
                            >
                                Закрепить тариф
                            </button>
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
