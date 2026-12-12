"use client";

import { useState, useMemo } from "react";
import { ConsultationModal } from "./ConsultationModal";
import { reachYmGoal } from "./YandexMetrika";

type NicheId = "sellers" | "wholesale" | "construction" | "it_edu" | "retail";

interface SliderParam {
    id: string;
    kind: "slider";
    title: string;
    subtitle: string;
    min: number;
    max: number;
    step: number;
    unit: string;
    defaultValue: number;
    calculateRisk: (val: number) => number;
    getRecommendation: (val: number) => string | null;
}

interface ToggleParam {
    id: string;
    kind: "toggle";
    title: string;
    subtitle: string;
    defaultChecked: boolean;
    riskWeight: number;
    recommendation: string;
}

type RiskParam = SliderParam | ToggleParam;

interface NicheConfig {
    id: NicheId;
    label: string;
    params: RiskParam[];
}

interface RiskZone {
    name: string;
    shortScaleLabel: string;
    textColor: string;
    barColor: string;
    badgeBg: string;
    borderColor: string;
    description: string;
}

const NICHES: NicheConfig[] = [
    {
        id: "sellers",
        label: "Селлеры WB / Ozon",
        params: [
            {
                id: "sel_payouts",
                kind: "slider",
                title: "Выплаты физлицам и самозанятым от оборота",
                subtitle: "Переводы менеджерам, дизайнерам, фулфилменту или на карты физлиц",
                min: 0,
                max: 50,
                step: 1,
                unit: "%",
                defaultValue: 18,
                calculateRisk: (v) => (v <= 10 ? 0 : v <= 15 ? 10 : v <= 30 ? 24 : 35),
                getRecommendation: (v) =>
                    v > 15
                        ? `Доля выплат физлицам (${v}%) превышает безопасный порог 15% — оформите реестры договоров и акты для банковского комплаенса.`
                        : null,
            },
            {
                id: "sel_tax",
                kind: "slider",
                title: "Налоговая нагрузка по расчётному счёту",
                subtitle: "По методичке ЦБ № 18-МР нагрузка ниже 0,9% от оборота включает автоконтроль",
                min: 0,
                max: 3.0,
                step: 0.1,
                unit: "%",
                defaultValue: 0.8,
                calculateRisk: (v) => (v >= 1.2 ? 0 : v >= 0.9 ? 10 : v >= 0.6 ? 24 : 35),
                getRecommendation: (v) =>
                    v < 0.9
                        ? `Налоговая нагрузка ${v.toFixed(1)}% ниже порога ЦБ (0,9%) — платите налоги и взносы строго с основного счёта.`
                        : null,
            },
            {
                id: "sel_api",
                kind: "toggle",
                title: "Учёт налога только по выписке банка без сверки отчётов",
                subtitle: "Риск доначисления налога ФНС с удержанных комиссий и логистики маркетплейса",
                defaultChecked: true,
                riskWeight: 18,
                recommendation: "Настройте автозагрузку еженедельных отчётов реализации по API в 1С для точной базы УСН.",
            },
            {
                id: "sel_card",
                kind: "toggle",
                title: "Перевод выручки на личную карту в день поступления",
                subtitle: "Вывод средств без хозяйственных платежей банк помечает как транзитный",
                defaultChecked: false,
                riskWeight: 22,
                recommendation: "Выдерживайте паузу 2–3 рабочих дня перед выводом дохода ИП и оплачивайте хозрасходы со счёта.",
            },
        ],
    },
    {
        id: "wholesale",
        label: "Производство и опт",
        params: [
            {
                id: "wh_vat",
                kind: "slider",
                title: "Доля налоговых вычетов по НДС",
                subtitle: "Безопасный порог ФНС по большинству регионов составляет до 88–89%",
                min: 0,
                max: 98,
                step: 1,
                unit: "%",
                defaultValue: 88,
                calculateRisk: (v) => (v <= 85 ? 0 : v <= 89 ? 12 : v <= 93 ? 25 : 38),
                getRecommendation: (v) =>
                    v > 89
                        ? `Доля вычетов НДС (${v}%) выше безопасного порога ФНС — перенесите часть вычетов на следующие кварталы.`
                        : null,
            },
            {
                id: "wh_tax",
                kind: "slider",
                title: "Налоговая нагрузка от дебетового оборота",
                subtitle: "Соотношение уплаченных налогов ко всем списаниям со счёта",
                min: 0,
                max: 3.5,
                step: 0.1,
                unit: "%",
                defaultValue: 1.1,
                calculateRisk: (v) => (v >= 1.5 ? 0 : v >= 0.9 ? 10 : 28),
                getRecommendation: (v) =>
                    v < 0.9
                        ? `Нагрузка ${v.toFixed(1)}% ниже минимального ориентира ЦБ — подготовьте пояснение о рентабельности для банка.`
                        : null,
            },
            {
                id: "wh_checks",
                kind: "toggle",
                title: "Оплата поставщикам без проверки на разрывы АСК НДС-2",
                subtitle: "Высокий риск требований ФНС о снятии вычетов и доплате НДС с пенями",
                defaultChecked: true,
                riskWeight: 22,
                recommendation: "Внедрите регламент проверки контрагентов до оплаты и закрепляйте налоговую оговорку в договорах.",
            },
            {
                id: "wh_transit",
                kind: "toggle",
                title: "Списание более 80% поступлений в тот же операционный день",
                subtitle: "Транзитный характер операций без остатка на счёте и зарплатных выплат",
                defaultChecked: false,
                riskWeight: 20,
                recommendation: "Сохраняйте неснижаемый остаток на счёте и проводите выплаты зарплаты и аренды с этого же р/с.",
            },
        ],
    },
    {
        id: "construction",
        label: "Стройка и логистика",
        params: [
            {
                id: "con_cash",
                kind: "slider",
                title: "Снятие наличных и переводы физлицам / ИП",
                subtitle: "Расчёты с бригадами, водителями и закупка материалов за наличные",
                min: 0,
                max: 60,
                step: 2,
                unit: "%",
                defaultValue: 22,
                calculateRisk: (v) => (v <= 10 ? 0 : v <= 20 ? 14 : v <= 35 ? 28 : 40),
                getRecommendation: (v) =>
                    v > 15
                        ? `Доля наличных и выплат физлицам (${v}%) в зоне особого контроля ЦБ — переведите расчёты на безнал.`
                        : null,
            },
            {
                id: "con_tax",
                kind: "slider",
                title: "Налоговая нагрузка по счёту",
                subtitle: "Для строительных и транспортных компаний банки контролируют порог от 1,0%",
                min: 0,
                max: 3.0,
                step: 0.1,
                unit: "%",
                defaultValue: 0.9,
                calculateRisk: (v) => (v >= 1.2 ? 0 : v >= 0.9 ? 12 : 28),
                getRecommendation: (v) =>
                    v < 1.0
                        ? `Низкая налоговая нагрузка (${v.toFixed(1)}%) — проведите аудит распределения налогов между счетами.`
                        : null,
            },
            {
                id: "con_docs",
                kind: "toggle",
                title: "Выплаты субподрядчикам без закрытых КС-2, КС-3 или ТТН",
                subtitle: "При запросе банка по 115-ФЗ отсутствие первички ведёт к блокировке ДБО",
                defaultChecked: true,
                riskWeight: 20,
                recommendation: "Соберите досье по каждому субподрядчику: договоры, акты КС-2/КС-3, путевые листы и ТТН.",
            },
            {
                id: "con_mass",
                kind: "toggle",
                title: "Контрагенты с признаками «технических» компаний",
                subtitle: "Массовый адрес регистрации, минимальный штат или несоответствие ОКВЭД",
                defaultChecked: false,
                riskWeight: 22,
                recommendation: "Проверьте действующих подрядчиков по базе ФНС и ЗСК ЦБ и замените высокорисковых партнёров.",
            },
        ],
    },
    {
        id: "it_edu",
        label: "Услуги, IT и онлайн-школы",
        params: [
            {
                id: "it_self",
                kind: "slider",
                title: "Массовые выплаты самозанятым и кураторам",
                subtitle: "Доля регулярных перечислений физлицам на НПД и ГПХ от выручки",
                min: 0,
                max: 60,
                step: 2,
                unit: "%",
                defaultValue: 26,
                calculateRisk: (v) => (v <= 15 ? 0 : v <= 25 ? 14 : v <= 40 ? 28 : 38),
                getRecommendation: (v) =>
                    v > 20
                        ? `Выплаты самозанятым (${v}%) могут быть переквалифицированы в трудовые — проверьте формулировки договоров.`
                        : null,
            },
            {
                id: "it_noacts",
                kind: "slider",
                title: "Доля расходов без подписанных актов в ЭДО",
                subtitle: "Оплаты подрядчикам и сервисам без подтверждения факта оказания услуг",
                min: 0,
                max: 50,
                step: 5,
                unit: "%",
                defaultValue: 15,
                calculateRisk: (v) => (v <= 5 ? 0 : v <= 15 ? 10 : 24),
                getRecommendation: (v) =>
                    v > 10
                        ? `Закройте долги по первичке (${v}% платежей без актов) через ЭДО, чтобы исключить претензии ФНС.`
                        : null,
            },
            {
                id: "it_labor",
                kind: "toggle",
                title: "Ежемесячные фиксированные выплаты одним и тем же самозанятым",
                subtitle: "Риск доначисления НДФЛ и страховых взносов 30% со стороны ФНС",
                defaultChecked: true,
                riskWeight: 22,
                recommendation: "Привяжите вознаграждение самозанятых к конкретному объёму задач и актам сдачи-приёмки.",
            },
            {
                id: "it_notax",
                kind: "toggle",
                title: "Уплата налогов с другого счёта при активном обороте по текущему",
                subtitle: "Банк видит нулевую налоговую нагрузку по конкретному расчётному счёту",
                defaultChecked: false,
                riskWeight: 20,
                recommendation: "Оплачивайте налоги пропорционально обороту каждого открытого расчётного счёта.",
            },
        ],
    },
    {
        id: "retail",
        label: "Розница, общепит и бьюти",
        params: [
            {
                id: "ret_cash",
                kind: "slider",
                title: "Снятие наличных с корпоративной карты или по чеку",
                subtitle: "Снятие выручки на хознужды или закупку продукции без авансовых отчётов",
                min: 0,
                max: 50,
                step: 2,
                unit: "%",
                defaultValue: 14,
                calculateRisk: (v) => (v <= 8 ? 0 : v <= 18 ? 14 : v <= 30 ? 28 : 38),
                getRecommendation: (v) =>
                    v > 10
                        ? `Снятие наличных (${v}%) выше нормы — оплачивайте закупки безналом и закрывайте выдачи чеками.`
                        : null,
            },
            {
                id: "ret_tax",
                kind: "slider",
                title: "Налоговая нагрузка по безналичному обороту",
                subtitle: "Для розницы и общепита банки отслеживают соотношение эквайринга и налогов",
                min: 0,
                max: 3.0,
                step: 0.1,
                unit: "%",
                defaultValue: 1.0,
                calculateRisk: (v) => (v >= 1.2 ? 0 : v >= 0.9 ? 10 : 26),
                getRecommendation: (v) =>
                    v < 0.9
                        ? `Нагрузка по безналу (${v.toFixed(1)}%) ниже порога 0,9% — сверьте распределение налоговых платежей.`
                        : null,
            },
            {
                id: "ret_ofd",
                kind: "toggle",
                title: "Расхождения между выручкой по онлайн-кассе (ОФД) и банком",
                subtitle: "Автоматический риск-индикатор для камеральной проверки ФНС",
                defaultChecked: false,
                riskWeight: 22,
                recommendation: "Проведите сверку Z-отчётов ОФД, эквайринга и банковской выписки за последние 3 квартала.",
            },
            {
                id: "ret_expenses",
                kind: "toggle",
                title: "Отсутствие регулярных хозплатежей (аренда, зарплата, коммуналка)",
                subtitle: "Банк сомневается в реальности ведения торговой точки по этому счёту",
                defaultChecked: false,
                riskWeight: 20,
                recommendation: "Переведите оплату аренды, зарплаты персонала и поставщиков на основной расчётный счёт.",
            },
        ],
    },
];

function getRiskZone(score: number): RiskZone {
    if (score < 20) {
        return {
            name: "Минимальная степень риска",
            shortScaleLabel: "Минимум",
            textColor: "text-emerald-600",
            barColor: "bg-emerald-500",
            badgeBg: "bg-emerald-500/10 text-emerald-700 border-emerald-500/20",
            borderColor: "border-emerald-200/80",
            description:
                "Базовые числовые показатели в норме. Однако радар проверяет только поверхностные метрики: рекомендуем консультацию эксперта для проверки договоров и статуса в платформе ЗСК ЦБ РФ.",
        };
    }
    if (score < 40) {
        return {
            name: "Умеренная степень риска",
            shortScaleLabel: "Умеренный",
            textColor: "text-amber-500",
            barColor: "bg-amber-400",
            badgeBg: "bg-amber-500/10 text-amber-700 border-amber-500/20",
            borderColor: "border-amber-200/80",
            description:
                "Есть пограничные маркеры. При росте оборота банк может запросить пояснения по экономическому смыслу операций.",
        };
    }
    if (score < 60) {
        return {
            name: "Повышенная степень риска",
            shortScaleLabel: "Повышенный",
            textColor: "text-orange-600",
            barColor: "bg-orange-500",
            badgeBg: "bg-orange-500/10 text-orange-700 border-orange-500/20",
            borderColor: "border-orange-200/80",
            description:
                "Высокая вероятность запроса документов по 115-ФЗ или требований ФНС. Рекомендуем заранее подготовить защитное досье.",
        };
    }
    if (score < 80) {
        return {
            name: "Высокая степень риска",
            shortScaleLabel: "Высокий",
            textColor: "text-red-600",
            barColor: "bg-red-600",
            badgeBg: "bg-red-500/10 text-red-700 border-red-500/20",
            borderColor: "border-red-200/80",
            description:
                "Критическое сочетание триггеров ЦБ и ФНС. Высокий риск ограничения дистанционного банковского обслуживания (ДБО).",
        };
    }
    return {
        name: "Критическая степень риска",
        shortScaleLabel: "Критический",
        textColor: "text-rose-900",
        barColor: "bg-rose-900",
        badgeBg: "bg-rose-900/10 text-rose-900 border-rose-900/25",
        borderColor: "border-rose-300",
        description:
            "Максимальная угроза заморозки счёта по 115-ФЗ и попадания в «красную» группу ЗСК ЦБ РФ. Требуется срочная корректировка платежей.",
    };
}
export function RiskRadarWidget() {
    const [selectedNicheId, setSelectedNicheId] = useState<NicheId>("sellers");
    const [sliderValues, setSliderValues] = useState<Record<string, number>>(() => {
        const init: Record<string, number> = {};
        NICHES.forEach((n) =>
            n.params.forEach((p) => {
                if (p.kind === "slider") init[p.id] = p.defaultValue;
            })
        );
        return init;
    });
    const [toggleValues, setToggleValues] = useState<Record<string, boolean>>(() => {
        const init: Record<string, boolean> = {};
        NICHES.forEach((n) =>
            n.params.forEach((p) => {
                if (p.kind === "toggle") init[p.id] = p.defaultChecked;
            })
        );
        return init;
    });
    const [isModalOpen, setIsModalOpen] = useState(false);

    const activeNiche =
        NICHES.find((n) => n.id === selectedNicheId) ?? NICHES[0]!;

    const { riskScore, activeTriggersCount, recommendations, paramDetails } =
        useMemo(() => {
            let total = 0;
            let triggers = 0;
            const recs: string[] = [];
            const details: string[] = [];

            activeNiche.params.forEach((param) => {
                if (param.kind === "slider") {
                    const val = sliderValues[param.id] ?? param.defaultValue;
                    const pts = param.calculateRisk(val);
                    total += pts;
                    if (pts > 0) triggers += 1;
                    const formattedVal = param.step < 1 ? val.toFixed(1) : String(val);
                    details.push(`${param.title}: ${formattedVal}${param.unit}`);
                    const rec = param.getRecommendation(val);
                    if (rec) recs.push(rec);
                } else {
                    const checked = toggleValues[param.id] ?? param.defaultChecked;
                    details.push(`${param.title}: ${checked ? "Да (включено)" : "Нет"}`);
                    if (checked) {
                        total += param.riskWeight;
                        triggers += 1;
                        recs.push(param.recommendation);
                    }
                }
            });

            const cappedScore = Math.min(100, Math.max(4, Math.round(total)));

            if (recs.length === 0) {
                recs.push(
                    "Провести индивидуальную проверку договоров с контрагентами и статуса компании в базе ЗСК ЦБ РФ."
                );
                recs.push(
                    "Закрепить безопасный график налоговых и хозяйственных платежей под специфику вашей ниши."
                );
            }

            return {
                riskScore: cappedScore,
                activeTriggersCount: triggers,
                recommendations: recs,
                paramDetails: details,
            };
        }, [activeNiche, sliderValues, toggleValues]);

    const zone = getRiskZone(riskScore);
    return (
        <>
            <section className="relative mb-14 sm:mb-20">
                <div className="mb-5 flex flex-col justify-between gap-2 border-b border-slate-200/70 pb-4 sm:mb-6 lg:flex-row lg:items-end">
                    <div>
                        <span className="mb-1 block text-xs font-bold uppercase tracking-wider text-[#0070f3]">
                            Экспресс-диагностика 115-ФЗ и ФНС
                        </span>
                        <h2 className="text-2xl font-black tracking-tight text-[#1e3a8a] sm:text-4xl">
                            Проверьте расчётный счёт на риск блокировки
                        </h2>
                    </div>

                    <div className="text-xs text-slate-500 lg:max-w-xs lg:text-right">
                        Выберите вашу отрасль и настройте параметры операций
                    </div>
                </div>

                <div className="mb-6 flex flex-wrap gap-2">
                    {NICHES.map((niche) => {
                        const selected = niche.id === selectedNicheId;
                        return (
                            <button
                                key={niche.id}
                                type="button"
                                onClick={() => setSelectedNicheId(niche.id)}
                                className={`rounded-full px-4 py-2 text-xs font-bold transition-all sm:text-sm ${selected
                                        ? "bg-[#1e3a8a] text-white shadow-[0_8px_20px_rgba(30,58,138,0.22)]"
                                        : "border border-white/90 bg-white/75 text-slate-600 shadow-2xs backdrop-blur-xl hover:bg-white hover:text-[#1e3a8a]"
                                    }`}
                            >
                                {niche.label}
                            </button>
                        );
                    })}
                </div>

                <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12 lg:gap-8">
                    <div className="space-y-3 lg:col-span-7">
                        {activeNiche.params.map((param) => {
                            if (param.kind === "slider") {
                                const val = sliderValues[param.id] ?? param.defaultValue;
                                const isActive = val > 0;
                                return (
                                    <div
                                        key={param.id}
                                        className={`rounded-[24px] border p-5 backdrop-blur-xl transition-all ${isActive
                                                ? "border-[#0070f3]/45 bg-white/95 shadow-[0_10px_28px_rgba(0,112,243,0.1)]"
                                                : "border-white/90 bg-white/75 shadow-[0_6px_20px_rgba(30,58,138,0.04)]"
                                            }`}
                                    >
                                        <div className="mb-1.5 flex items-start justify-between gap-3">
                                            <div>
                                                <div className="text-sm font-black text-[#1e3a8a] sm:text-base">
                                                    {param.title}
                                                </div>
                                                <div className="mt-0.5 text-xs text-slate-500">
                                                    {param.subtitle}
                                                </div>
                                            </div>
                                            <span
                                                className={`shrink-0 rounded-full px-3 py-1 text-xs font-black ${isActive
                                                        ? "bg-[#0070f3]/12 text-[#0070f3]"
                                                        : "bg-slate-100 text-slate-700"
                                                    }`}
                                            >
                                                {param.step < 1 ? val.toFixed(1) : val} {param.unit}
                                            </span>
                                        </div>

                                        <input
                                            type="range"
                                            min={param.min}
                                            max={param.max}
                                            step={param.step}
                                            value={val}
                                            onChange={(e) =>
                                                setSliderValues((prev) => ({
                                                    ...prev,
                                                    [param.id]: Number(e.target.value),
                                                }))
                                            }
                                            aria-label={param.title}
                                            className="mt-2 w-full accent-[#0070f3]"
                                        />
                                        <div className="mt-1 flex justify-between text-[10px] text-slate-400">
                                            <span>
                                                {param.min} {param.unit}
                                            </span>
                                            <span>
                                                {((param.min + param.max) / 2).toFixed(param.step < 1 ? 1 : 0)}{" "}
                                                {param.unit}
                                            </span>
                                            <span>
                                                {param.max}+ {param.unit}
                                            </span>
                                        </div>
                                    </div>
                                );
                            }

                            const checked = toggleValues[param.id] ?? param.defaultChecked;
                            return (
                                <button
                                    key={param.id}
                                    type="button"
                                    onClick={() =>
                                        setToggleValues((prev) => ({
                                            ...prev,
                                            [param.id]: !checked,
                                        }))
                                    }
                                    className={`flex w-full items-center justify-between gap-4 rounded-[24px] border p-5 text-left backdrop-blur-xl transition-all ${checked
                                            ? "border-[#0070f3]/45 bg-white/95 shadow-[0_10px_28px_rgba(0,112,243,0.1)]"
                                            : "border-white/90 bg-white/75 shadow-[0_6px_20px_rgba(30,58,138,0.04)] hover:bg-white/90"
                                        }`}
                                >
                                    <div>
                                        <div className="text-sm font-black text-[#1e3a8a] sm:text-base">
                                            {param.title}
                                        </div>
                                        <div className="mt-0.5 text-xs text-slate-500">
                                            {param.subtitle}
                                        </div>
                                    </div>

                                    <span
                                        className={`relative inline-flex h-7 w-12 shrink-0 items-center rounded-full transition-colors ${checked ? "bg-[#0070f3]" : "bg-slate-200"
                                            }`}
                                    >
                                        <span
                                            className={`inline-block h-5 w-5 transform rounded-full bg-white shadow-xs transition-transform ${checked ? "translate-x-6" : "translate-x-1"
                                                }`}
                                        />
                                    </span>
                                </button>
                            );
                        })}
                    </div>
                    <div className="lg:sticky lg:top-24 lg:col-span-5">
                        <div
                            className={`rounded-[32px] border ${zone.borderColor} bg-white/90 p-6 shadow-[0_18px_45px_rgba(30,58,138,0.08),inset_0_1px_0_rgba(255,255,255,1)] backdrop-blur-2xl sm:p-7`}
                        >
                            <div className="mb-2 flex items-center justify-between gap-2">
                                <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                                    Индекс риска блокировки
                                </span>
                                <span className="text-xs font-bold text-slate-400">
                                    Триггеров: {activeTriggersCount} из {activeNiche.params.length}
                                </span>
                            </div>

                            <div className="mb-4">
                                <div
                                    className={`text-4xl font-black leading-none tracking-tight sm:text-5xl ${zone.textColor}`}
                                >
                                    {riskScore}%
                                </div>
                                <div className="mt-2">
                                    <span
                                        className={`inline-block rounded-full border px-3 py-1 text-xs font-black ${zone.badgeBg}`}
                                    >
                                        {zone.name}
                                    </span>
                                </div>
                            </div>

                            <div className="mb-4">
                                <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
                                    <div
                                        className={`h-full rounded-full transition-all duration-500 ${zone.barColor}`}
                                        style={{ width: `${riskScore}%` }}
                                    />
                                </div>
                                <div className="mt-1.5 flex justify-between text-[9px] font-bold uppercase tracking-wider text-slate-400">
                                    <span className="text-emerald-600">Минимум</span>
                                    <span className="text-amber-500">Умеренный</span>
                                    <span className="text-orange-600">Повышенный</span>
                                    <span className="text-red-600">Высокий</span>
                                    <span className="text-rose-900">Критический</span>
                                </div>
                            </div>

                            <p className="mb-4 text-xs leading-relaxed text-slate-600">
                                {zone.description}
                            </p>

                            <div className="mb-5 rounded-2xl border border-slate-200/70 bg-slate-50/90 p-4">
                                <div className="mb-2 text-xs font-black text-[#1e3a8a]">
                                    Рекомендации эксперта БАЛТЭКС:
                                </div>
                                <ul className="space-y-2 text-xs leading-snug text-slate-600">
                                    {recommendations.map((item, idx) => (
                                        <li key={idx} className="flex items-start gap-2">
                                            <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0070f3]" />
                                            <span>{item}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            <button
                                type="button"
                                onClick={() => {
                                    reachYmGoal("compliance_radar_submit", {
                                        niche: activeNiche.label,
                                        riskScore,
                                        zone: zone.name,
                                    });
                                    setIsModalOpen(true);
                                }}
                                className="inline-flex h-12 w-full items-center justify-center rounded-full bg-[#0070f3] px-6 text-sm font-bold text-white shadow-[0_8px_22px_rgba(0,112,243,0.28)] transition-all hover:bg-[#005bb5] active:scale-95"
                            >
                                Получить план защиты счёта
                            </button>

                            <p className="mt-3.5 border-t border-slate-200/60 pt-2.5 text-[9.5px] leading-[1.2] text-slate-400">
                                <strong>Правовая оговорка:</strong> экспресс-радар носит исключительно информационно-справочный характер, основан на открытых критериях ЦБ РФ (№ 18-МР, 16-МР, 375-П) и ФНС и не является аудиторским заключением, юридической консультацией или публичной офертой (ст. 437 ГК РФ). Алгоритмы банковского комплаенса и платформы ЗСК ЦБ индивидуальны; ООО «БАЛТЭКС» не несёт ответственности за решения кредитных организаций и налоговых органов, принятые без проведения комплексного аудита первичной документации. Вводимые показатели не сохраняются как персональные данные до отправки заявки.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            <ConsultationModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                radarSummary={{
                    nicheLabel: activeNiche.label,
                    riskScore,
                    zoneName: zone.name,
                    activeTriggersCount,
                    totalParamsCount: activeNiche.params.length,
                    details: paramDetails,
                    recommendations,
                }}
            />
        </>
    );
}
