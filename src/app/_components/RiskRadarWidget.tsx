"use client";

import { useState, useMemo } from "react";
import { ConsultationModal } from "./ConsultationModal";
import { reachYmGoal } from "./YandexMetrika";

interface RiskTrigger {
    id: string;
    title: string;
    hint: string;
    weight: number;
    advice: string;
}

const RISK_TRIGGERS: RiskTrigger[] = [
    {
        id: "phys_payouts",
        title: "Выплаты физлицам и самозанятым > 15% оборота",
        hint: "Массовые переводы кураторам, подрядчикам или на карты физлиц",
        weight: 28,
        advice: "Оформить реестры договоров и закрывающие акты для банковского комплаенса.",
    },
    {
        id: "low_tax_load",
        title: "Налоговая нагрузка ниже 0,9% от оборота по счёту",
        hint: "Банк автоматически помечает счёт как «транзитный» по методичке ЦБ",
        weight: 26,
        advice: "Выровнять долю налоговых платежей с расчётного счёта до безопасного порога.",
    },
    {
        id: "instant_withdraw",
        title: "Перевод выручки на личную карту или снятие в день прихода",
        hint: "Деньги не задерживаются на счёте и уходят без хозяйственных платежей",
        weight: 22,
        advice: "Настроить график вывода средств и оплату хозрасходов напрямую с расчётного счёта.",
    },
    {
        id: "mp_revenue_base",
        title: "Торговля на WB / Ozon без сверки удержанных комиссий",
        hint: "Риск доначисления налога ФНС с полной суммы продаж покупателям",
        weight: 16,
        advice: "Загрузить еженедельные отчёты реализации по API в 1С и сверить базу УСН.",
    },
    {
        id: "nds_suppliers",
        title: "Работа с НДС без предварительной проверки контрагентов",
        hint: "Риск разрывов в АСК НДС-2 и требований о доплате налога",
        weight: 20,
        advice: "Внедрить экспресс-проверку поставщиков и сбор досье осмотрительности до оплаты.",
    },
];

export function RiskRadarWidget() {
    const [selectedIds, setSelectedIds] = useState<string[]>([
        "phys_payouts",
        "mp_revenue_base",
    ]);
    const [isModalOpen, setIsModalOpen] = useState(false);

    const toggleTrigger = (id: string) => {
        setSelectedIds((prev) =>
            prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
        );
    };

    const { riskScore, safetyScore, statusLabel, statusColor, activeAdvices } =
        useMemo(() => {
            const activeTriggers = RISK_TRIGGERS.filter((t) =>
                selectedIds.includes(t.id)
            );
            const rawRisk = activeTriggers.reduce((acc, t) => acc + t.weight, 0);
            const clampedRisk = Math.min(96, Math.max(8, rawRisk));
            const safety = 100 - clampedRisk;

            if (clampedRisk >= 55) {
                return {
                    riskScore: clampedRisk,
                    safetyScore: safety,
                    statusLabel: "Высокий риск блокировки счёта",
                    statusColor: "text-rose-600",
                    activeAdvices: activeTriggers.map((t) => t.advice),
                };
            }
            if (clampedRisk >= 28) {
                return {
                    riskScore: clampedRisk,
                    safetyScore: safety,
                    statusLabel: "Зона внимания банка и ФНС",
                    statusColor: "text-amber-600",
                    activeAdvices: activeTriggers.map((t) => t.advice),
                };
            }
            return {
                riskScore: clampedRisk,
                safetyScore: safety,
                statusLabel: "Высокий уровень защиты счёта",
                statusColor: "text-emerald-600",
                activeAdvices:
                    activeTriggers.length > 0
                        ? activeTriggers.map((t) => t.advice)
                        : ["Поддерживайте текущий порядок документооборота и сверку ЕНС."],
            };
        }, [selectedIds]);
    return (
        <>
            <section className="relative mb-14 sm:mb-20">
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-8 right-10 -z-10 h-72 w-72 rounded-full bg-[#0070f3]/10 blur-3xl"
                />

                <div className="mb-6 flex flex-col justify-between gap-2 sm:mb-8 lg:flex-row lg:items-end">
                    <div>
                        <span className="mb-1 block text-xs font-bold uppercase tracking-wider text-[#0070f3]">
                            Экспресс-диагностика 115-ФЗ и ФНС
                        </span>
                        <h2 className="text-2xl font-black tracking-tight text-[#1e3a8a] sm:text-4xl">
                            Проверьте расчётный счёт на риск блокировки
                        </h2>
                    </div>

                    <p className="text-xs text-slate-500 sm:text-sm">
                        Отметьте операции, которые встречаются в вашем бизнесе
                    </p>
                </div>

                <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12 lg:gap-8">
                    {/* Левая колонка: Список интерактивных тумблеров-триггеров */}
                    <div className="space-y-2.5 lg:col-span-7">
                        {RISK_TRIGGERS.map((item) => {
                            const active = selectedIds.includes(item.id);
                            return (
                                <button
                                    key={item.id}
                                    type="button"
                                    onClick={() => toggleTrigger(item.id)}
                                    className={`flex w-full items-center justify-between gap-4 rounded-2xl border p-4 text-left backdrop-blur-xl transition-all duration-200 ${active
                                            ? "border-[#0070f3] bg-white/95 shadow-[0_10px_28px_rgba(0,112,243,0.12),inset_0_1px_0_rgba(255,255,255,1)] ring-1 ring-[#0070f3]"
                                            : "border-white/85 bg-white/65 shadow-[0_4px_16px_rgba(15,23,42,0.03),inset_0_1px_0_rgba(255,255,255,0.9)] hover:bg-white/85"
                                        }`}
                                >
                                    <div className="min-w-0">
                                        <div className="text-sm font-black text-[#1e3a8a]">
                                            {item.title}
                                        </div>
                                        <div className="mt-0.5 text-xs leading-snug text-slate-500">
                                            {item.hint}
                                        </div>
                                    </div>

                                    <span
                                        className={`flex h-6 w-11 shrink-0 items-center rounded-full p-0.5 transition-colors duration-200 ${active ? "bg-[#0070f3]" : "bg-slate-200"
                                            }`}
                                    >
                                        <span
                                            className={`h-5 w-5 rounded-full bg-white shadow-xs transition-transform duration-200 ${active ? "translate-x-5" : "translate-x-0"
                                                }`}
                                        />
                                    </span>
                                </button>
                            );
                        })}
                    </div>

                    {/* Правая колонка: Стеклянная карточка индекса безопасности */}
                    <div className="flex flex-col justify-between rounded-[28px] border border-white/90 bg-white/85 p-6 shadow-[0_18px_45px_rgba(30,58,138,0.08),inset_0_1px_0_rgba(255,255,255,1)] backdrop-blur-2xl sm:p-7 lg:col-span-5">
                        <div>
                            <div className="mb-4 flex items-center justify-between">
                                <span className="rounded-full bg-[#1e3a8a]/8 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-[#1e3a8a]">
                                    Индекс безопасности счёта
                                </span>
                                <span className="text-xs font-bold text-slate-400">
                                    Триггеров: {selectedIds.length} из {RISK_TRIGGERS.length}
                                </span>
                            </div>

                            <div className="mb-2 flex items-baseline gap-3">
                                <span className="text-4xl font-black tracking-tight text-[#1e3a8a] sm:text-5xl">
                                    {safetyScore}%
                                </span>
                                <span className={`text-xs font-black sm:text-sm ${statusColor}`}>
                                    {statusLabel}
                                </span>
                            </div>

                            {/* Прогресс-бар уровня защиты */}
                            <div className="mb-5 h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
                                <div
                                    className="h-full rounded-full bg-gradient-to-r from-[#0070f3] to-[#1e3a8a] transition-all duration-500"
                                    style={{ width: `${safetyScore}%` }}
                                />
                            </div>

                            <div className="rounded-2xl border border-slate-200/70 bg-slate-50/90 p-4 text-xs">
                                <div className="mb-2 font-black text-[#1e3a8a]">
                                    Персональные рекомендации эксперта:
                                </div>
                                <ul className="space-y-1.5 text-slate-600">
                                    {activeAdvices.slice(0, 3).map((adv, idx) => (
                                        <li key={idx} className="flex items-start gap-2 leading-snug">
                                            <span className="mt-0.5 font-black text-[#0070f3]">•</span>
                                            <span>{adv}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>

                        <button
                            type="button"
                            onClick={() => {
                                reachYmGoal("risk_radar_submit", {
                                    riskScore,
                                    triggersCount: selectedIds.length,
                                });
                                setIsModalOpen(true);
                            }}
                            className="mt-6 inline-flex h-12 w-full items-center justify-center rounded-full bg-[#0070f3] px-6 text-sm font-bold text-white shadow-[0_8px_22px_rgba(0,112,243,0.28)] transition-all hover:bg-[#005bb5] active:scale-95"
                        >
                            Получить план защиты счёта
                        </button>
                    </div>
                </div>
            </section>

            <ConsultationModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                calculatorSummary={{
                    entityLabel: `Экспресс-радар 115-ФЗ (защита ${safetyScore}%)`,
                    taxLabel: `Выбрано триггеров: ${selectedIds.length}`,
                    employees: 0,
                    operations: 0,
                    firstMonthPromoPrice: 0,
                    monthlyPrice: 0,
                }}
            />
        </>
    );
}
