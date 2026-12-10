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
}[] = [
        {
            id: "usn6",
            label: "УСН «Доходы» (6%)",
            subtitle: "Учёт поступлений, книга КУДиР и декларация раз в год",
            baseAdd: 0,
        },
        {
            id: "usn15",
            label: "УСН «Доходы − Расходы» (15%)",
            subtitle: "Проверка закрывающих документов и оптимизация налоговой базы",
            baseAdd: 4000,
        },
        {
            id: "usn_nds",
            label: "УСН с НДС (5% / 7%)",
            subtitle: "Книги покупок и продаж, ежеквартальные декларации по НДС",
            baseAdd: 8000,
        },
        {
            id: "osno",
            label: "ОСНО (с НДС 22%)",
            subtitle: "Полный бухгалтерский и налоговый учёт с проверкой контрагентов",
            baseAdd: 12000,
        },
    ];

const OFFICE_STAGES: {
    src: string;
    video?: string;
    stageTitle: string;
    badge: string;
}[] = [
        {
            src: "/icons-3d/office/office-1.png",
            video: "/icons-3d/office/office-1.mp4",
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
    const [employees, setEmployees] = useState<number>(2);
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

    const currentOffice = OFFICE_STAGES[officeStageIndex] ?? OFFICE_STAGES[1]!;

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
            <section className="mb-14 sm:mb-20">
                <div className="mb-5 flex flex-col justify-between gap-3 border-b border-slate-200/80 pb-4 sm:mb-8 lg:flex-row lg:items-end">
                    <div>
                        <span className="mb-1 block text-xs font-bold uppercase tracking-wider text-[#0070f3]">
                            Конфигуратор тарифа
                        </span>
                        <h2 className="text-2xl font-black tracking-tight text-[#1e3a8a] sm:text-4xl">
                            Соберите обслуживание под ваш бизнес
                        </h2>
                    </div>

                    <div className="hidden lg:block lg:text-right">
                        <div className="text-base font-black text-[#1e3a8a]">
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

                <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12 lg:gap-12">
                    <div className="sticky top-20 z-30 lg:top-28 lg:z-10 lg:col-span-6">
                        <div className="relative bg-slate-50/95 pt-2 pb-3 backdrop-blur-xl lg:rounded-[32px] lg:border lg:border-slate-200/80 lg:bg-white lg:p-8 lg:shadow-xs">
                            <div className="mb-1 flex flex-wrap items-center justify-between gap-2 sm:mb-3">
                                <span className="rounded-full bg-[#0070f3]/10 px-3 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#0070f3] sm:px-3.5 sm:py-1 sm:text-[11px]">
                                    {currentOffice.badge} · Выгода −30%
                                </span>
                                <span className="text-[11px] font-bold text-slate-500 sm:text-xs">
                                    {entity === "ip" ? "ИП" : "ООО"} · {selectedTaxObj.label}
                                </span>
                            </div>

                            <div
                                onMouseMove={handleShowcaseMouseMove}
                                onMouseLeave={handleShowcaseMouseLeave}
                                className="relative flex flex-col items-center justify-center overflow-hidden"
                                style={{ perspective: "900px" }}
                            >
                                <div
                                    className="relative h-[330px] w-full max-w-[350px] transition-transform duration-200 ease-out sm:h-96 sm:max-w-[420px]"
                                    style={{
                                        transform: `rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`,
                                    }}
                                >
                                    {OFFICE_STAGES.map((stage, idx) => {
                                        const isCurrent = idx === officeStageIndex;

                                        if (stage.video) {
                                            return (
                                                <video
                                                    key={stage.video}
                                                    src={stage.video}
                                                    poster={stage.src}
                                                    autoPlay
                                                    loop
                                                    muted
                                                    playsInline
                                                    preload="metadata"
                                                    className={`absolute inset-0 h-full w-full object-contain mix-blend-multiply transition-all duration-500 ${isCurrent
                                                            ? "scale-100 opacity-100"
                                                            : "pointer-events-none scale-95 opacity-0"
                                                        }`}
                                                />
                                            );
                                        }

                                        return (
                                            /* eslint-disable-next-line @next/next/no-img-element */
                                            <img
                                                key={stage.src}
                                                src={stage.src}
                                                alt={stage.stageTitle}
                                                className={`absolute inset-0 h-full w-full object-contain transition-all duration-500 ${isCurrent
                                                        ? "scale-100 opacity-100"
                                                        : "pointer-events-none scale-95 opacity-0"
                                                    }`}
                                            />
                                        );
                                    })}
                                </div>

                                <div className="mt-1 text-center text-xs font-medium text-slate-500">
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

                            <div className="mt-4 hidden flex-col justify-between gap-4 border-t border-slate-100 pt-5 sm:flex-row sm:items-end lg:flex">
                                <div>
                                    <div className="text-xs font-semibold text-slate-400">
                                        Первый месяц обслуживания:
                                    </div>
                                    <div className="text-4xl font-black tracking-tight text-[#1e3a8a]">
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
                    <div className="space-y-8 lg:col-span-6 lg:space-y-9">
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

                        <div className="rounded-[28px] border border-[#0070f3]/30 bg-white p-6 shadow-md lg:hidden">
                            <div className="mb-3 flex items-center justify-between">
                                <span className="rounded-full bg-[#0070f3]/10 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#0070f3]">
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
                                className="inline-flex h-12 w-full items-center justify-center rounded-full bg-[#0070f3] px-7 text-sm font-bold text-white shadow-sm transition-all hover:bg-[#005bb5] active:scale-95"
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
