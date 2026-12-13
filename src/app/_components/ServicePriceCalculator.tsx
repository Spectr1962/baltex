"use client";

import { useState, useMemo, useEffect, useRef } from "react";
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
            subtitle: "КУДиР и декларация раз в год",
            baseAdd: 0,
        },
        {
            id: "usn15",
            label: "УСН «Доходы − Расходы» (15%)",
            subtitle: "Учёт расходов и оптимизация базы",
            baseAdd: 4000,
        },
        {
            id: "usn_nds",
            label: "УСН с НДС (5% / 7%)",
            subtitle: "Книги покупок, продаж и НДС",
            baseAdd: 8000,
        },
        {
            id: "osno",
            label: "ОСНО (с НДС 22%)",
            subtitle: "Полный учёт и проверка контрагентов",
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
            stageTitle: "Кабинет основателя · Без штата",
            badge: "Соло-бизнес",
        },
        {
            src: "/icons-3d/office/office-2.png",
            video: "/icons-3d/office/office-2.mp4",
            stageTitle: "Офис на 5 мест · Переговорная и зона печати",
            badge: "Малая команда",
        },
        {
            src: "/icons-3d/office/office-3.png",
            video: "/icons-3d/office/office-3.mp4",
            stageTitle: "Кабинет руководителя + опенспейс",
            badge: "Растущий штат",
        },
        {
            src: "/icons-3d/office/office-4.png",
            video: "/icons-3d/office/office-4.mp4",
            stageTitle: "Директор, зам, переговорная и большой штат",
            badge: "Системная компания",
        },
    ];
type SceneKey = "idle" | "ooo" | "usn15" | "nds5" | "osno22" | "docs";

const SCENE_RANGES: Record<SceneKey, { start: number; end: number }> = {
    idle: { start: 0.0, end: 4.2 },
    ooo: { start: 4.2, end: 9.9 },
    usn15: { start: 10.0, end: 14.4 },
    nds5: { start: 14.4, end: 19.9 },
    osno22: { start: 20.0, end: 24.5 },
    docs: { start: 24.5, end: 29.9 },
};

export function ServicePriceCalculator() {
    const [entity, setEntity] = useState<EntityType>("ip");
    const [tax, setTax] = useState<TaxSystem>("usn6");
    const [employees, setEmployees] = useState<number>(0);
    const [operations, setOperations] = useState<number>(40);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });
    const [isCalibrating, setIsCalibrating] = useState(false);
    const [debugTime, setDebugTime] = useState(0);
    const [ranges, setRanges] = useState(SCENE_RANGES);

    const videoRef = useRef<HTMLVideoElement>(null);
    const activeSceneRef = useRef<SceneKey>("idle");
    const sceneQueueRef = useRef<SceneKey[]>([]);
    const isSeekingRef = useRef(false);
    const prevEntityRef = useRef<EntityType>("ip");
    const prevTaxRef = useRef<TaxSystem>("usn6");
    const prevDocLevelRef = useRef<"low" | "mid">("low");
    useEffect(() => {
        if (typeof window !== "undefined") {
            const params = new URLSearchParams(window.location.search);
            if (params.get("calibrate") === "1") {
                setIsCalibrating(true);
            }
        }
    }, []);

    const selectedTaxObj =
        TAX_OPTIONS.find((t) => t.id === tax) ?? TAX_OPTIONS[0]!;

    const officeStageIndex = useMemo(() => {
        if (employees === 0) return 0;
        if (employees <= 5) return 1;
        if (employees <= 15) return 2;
        return 3;
    }, [employees]);

    const currentOffice = OFFICE_STAGES[officeStageIndex] ?? OFFICE_STAGES[0]!;

    const playSceneNow = (scene: SceneKey) => {
        activeSceneRef.current = scene;
        const el = videoRef.current;
        if (!el) return;
        const range = ranges[scene];
        isSeekingRef.current = true;
        el.currentTime = range.start;
        void el.play();
    };

    const enqueueScene = (scene: SceneKey) => {
        if (employees !== 0) return;
        if (activeSceneRef.current === "idle") {
            playSceneNow(scene);
        } else {
            const q = sceneQueueRef.current;
            if (q[q.length - 1] !== scene) {
                q.push(scene);
            }
        }
    };

    useEffect(() => {
        if (prevEntityRef.current === entity) return;
        prevEntityRef.current = entity;
        if (entity === "ooo") {
            enqueueScene("ooo");
        } else {
            enqueueScene("idle");
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [entity, employees]);

    useEffect(() => {
        if (prevTaxRef.current === tax) return;
        prevTaxRef.current = tax;
        if (tax === "usn15") enqueueScene("usn15");
        else if (tax === "usn_nds") enqueueScene("nds5");
        else if (tax === "osno") enqueueScene("osno22");
        else enqueueScene("idle");
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [tax, employees]);

    useEffect(() => {
        const nextLevel: "low" | "mid" = operations > 80 ? "mid" : "low";
        if (prevDocLevelRef.current === nextLevel) return;
        prevDocLevelRef.current = nextLevel;
        if (nextLevel === "mid") {
            enqueueScene("docs");
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [operations, employees]);
    useEffect(() => {
        if (employees !== 0) return;
        let rafId: number;
        const tick = () => {
            const el = videoRef.current;
            if (el) {
                if (isCalibrating) {
                    setDebugTime(Number(el.currentTime.toFixed(2)));
                }
                if (!isSeekingRef.current) {
                    const current = activeSceneRef.current;
                    const range = ranges[current];
                    if (el.currentTime >= range.end) {
                        const nextFromQueue = sceneQueueRef.current.shift();
                        if (nextFromQueue) {
                            playSceneNow(nextFromQueue);
                        } else {
                            playSceneNow("idle");
                        }
                    }
                }
            }
            rafId = requestAnimationFrame(tick);
        };
        rafId = requestAnimationFrame(tick);
        return () => cancelAnimationFrame(rafId);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [employees, isCalibrating, ranges]);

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
            <section className="relative mb-12 sm:mb-16">
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-10 left-0 -z-10 h-72 w-72 rounded-full bg-[#0070f3]/12 blur-3xl sm:h-96 sm:w-96"
                />
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute right-0 bottom-4 -z-10 h-72 w-72 rounded-full bg-[#1e3a8a]/10 blur-3xl sm:h-96 sm:w-96"
                />

                <div className="mb-3.5 flex flex-col justify-between gap-1.5 border-b border-slate-200/70 pb-3 sm:mb-5 lg:flex-row lg:items-end">
                    <div>
                        <span className="mb-0.5 block text-xs font-bold uppercase tracking-wider text-[#0070f3]">
                            Конфигуратор тарифа
                        </span>
                        <h2 className="text-2xl font-black leading-[1.08] tracking-tight text-[#1e3a8a] sm:text-4xl">
                            Соберите обслуживание под ваш бизнес
                        </h2>
                    </div>
                    <div className="hidden lg:block lg:text-right">
                        <div className="text-sm font-black leading-tight text-[#1e3a8a]">
                            100% гарантия от штрафов · Старт в 1С за 1 день
                        </div>
                        <div className="mt-0.5 text-xs leading-tight text-slate-500">
                            Скидка 30% на первый месяц обслуживания включена
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-1 items-stretch gap-4 lg:grid-cols-12 lg:gap-7">
                    <div className="sticky top-20 z-30 lg:static lg:z-10 lg:col-span-5 lg:flex">
                        <div className="relative flex w-full flex-col justify-between rounded-[28px] border border-slate-200/80 bg-white p-3.5 shadow-[0_18px_45px_rgba(30,58,138,0.08)] sm:p-4 lg:rounded-[32px] lg:p-6">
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
                                className="relative my-auto flex flex-col items-center justify-center px-2 py-0.5"
                                style={{ perspective: "900px" }}
                            >
                                <div
                                    className="relative h-[265px] w-full max-w-[290px] transition-transform duration-200 ease-out sm:h-[330px] sm:max-w-[365px]"
                                    style={{
                                        transform: `rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`,
                                    }}
                                >
                                    {employees === 0 ? (
                                        <video
                                            ref={videoRef}
                                            src="/icons-3d/office/master-solo.mp4"
                                            autoPlay
                                            muted
                                            playsInline
                                            preload="auto"
                                            onSeeked={() => {
                                                isSeekingRef.current = false;
                                            }}
                                            className="h-full w-full object-contain [mask-image:radial-gradient(circle,black_68%,transparent_98%)]"
                                        />
                                    ) : currentOffice.video ? (
                                        <video
                                            key={currentOffice.video}
                                            src={currentOffice.video}
                                            poster={currentOffice.src}
                                            autoPlay
                                            loop
                                            muted
                                            playsInline
                                            preload="metadata"
                                            className="h-full w-full object-contain [mask-image:radial-gradient(circle,black_68%,transparent_98%)]"
                                        />
                                    ) : (
                                        /* eslint-disable-next-line @next/next/no-img-element */
                                        <img
                                            src={currentOffice.src}
                                            alt={currentOffice.stageTitle}
                                            className="h-full w-full object-contain [mask-image:radial-gradient(circle,black_68%,transparent_98%)]"
                                        />
                                    )}
                                </div>
                                {isCalibrating && employees === 0 && (
                                    <div className="mt-2 w-full rounded-2xl border border-[#0070f3]/30 bg-slate-50 p-3 text-[11px]">
                                        <div className="mb-2 flex items-center justify-between font-mono font-bold text-[#1e3a8a]">
                                            <span>Таймкод: {debugTime.toFixed(2)}s</span>
                                            <span>Сцена: {activeSceneRef.current}</span>
                                        </div>
                                        <div className="mb-2 flex flex-wrap gap-1">
                                            {(Object.keys(ranges) as SceneKey[]).map((key) => (
                                                <button
                                                    key={key}
                                                    type="button"
                                                    onClick={() => playSceneNow(key)}
                                                    className="rounded-lg bg-[#0070f3] px-2 py-1 font-bold text-white"
                                                >
                                                    {key}
                                                </button>
                                            ))}
                                        </div>
                                        <div className="grid grid-cols-2 gap-1.5 font-mono text-[10px]">
                                            {(Object.keys(ranges) as SceneKey[]).map((key) => (
                                                <div
                                                    key={key}
                                                    className="flex items-center justify-between rounded bg-white px-1.5 py-1"
                                                >
                                                    <span className="font-bold">{key}:</span>
                                                    <span>
                                                        <input
                                                            type="number"
                                                            step="0.1"
                                                            value={ranges[key].start}
                                                            onChange={(e) =>
                                                                setRanges((prev) => ({
                                                                    ...prev,
                                                                    [key]: {
                                                                        ...prev[key],
                                                                        start: Number(e.target.value),
                                                                    },
                                                                }))
                                                            }
                                                            className="w-11 border-b border-slate-300 text-center"
                                                        />
                                                        –
                                                        <input
                                                            type="number"
                                                            step="0.1"
                                                            value={ranges[key].end}
                                                            onChange={(e) =>
                                                                setRanges((prev) => ({
                                                                    ...prev,
                                                                    [key]: {
                                                                        ...prev[key],
                                                                        end: Number(e.target.value),
                                                                    },
                                                                }))
                                                            }
                                                            className="w-11 border-b border-slate-300 text-center"
                                                        />
                                                    </span>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                )}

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
                                    <div className="text-[11px] font-semibold leading-tight text-slate-400">
                                        Первый месяц обслуживания:
                                    </div>
                                    <div className="text-3xl font-black leading-none tracking-tight text-[#1e3a8a]">
                                        {firstMonthPromoPrice.toLocaleString("ru-RU")} ₽
                                    </div>
                                    <div className="mt-1 text-[11px] leading-tight text-slate-500">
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
                    <div className="flex flex-col justify-between space-y-3.5 lg:col-span-7 lg:space-y-4">
                        <div>
                            <h3 className="mb-1.5 text-base font-black leading-[1.12] tracking-tight text-[#1e3a8a] sm:text-xl">
                                1. Форма бизнеса.{" "}
                                <span className="font-semibold text-slate-400">
                                    Тип регистрации.
                                </span>
                            </h3>
                            <div className="grid grid-cols-2 gap-2.5">
                                <button
                                    type="button"
                                    onClick={() => setEntity("ip")}
                                    className={`flex flex-col justify-between rounded-2xl border p-3 text-left backdrop-blur-xl transition-all duration-200 sm:p-3.5 ${entity === "ip"
                                            ? "border-[#0070f3] bg-white/90 shadow-[0_10px_28px_rgba(0,112,243,0.14),inset_0_1px_0_rgba(255,255,255,1)] ring-1 ring-[#0070f3]"
                                            : "border-white/85 bg-white/60 shadow-[0_4px_16px_rgba(15,23,42,0.03),inset_0_1px_0_rgba(255,255,255,0.9)] hover:bg-white/80"
                                        }`}
                                >
                                    <div className="flex items-center justify-between">
                                        <span className="text-base font-black leading-none text-[#1e3a8a]">
                                            ИП
                                        </span>
                                        <span className="text-xs font-bold leading-none text-slate-600">
                                            от 9 000 ₽
                                        </span>
                                    </div>
                                    <div className="mt-1 text-[11px] leading-[1.15] text-slate-500 sm:text-xs">
                                        Без лишней отчётности и баланса
                                    </div>
                                </button>
                                <button
                                    type="button"
                                    onClick={() => setEntity("ooo")}
                                    className={`flex flex-col justify-between rounded-2xl border p-3 text-left backdrop-blur-xl transition-all duration-200 sm:p-3.5 ${entity === "ooo"
                                            ? "border-[#0070f3] bg-white/90 shadow-[0_10px_28px_rgba(0,112,243,0.14),inset_0_1px_0_rgba(255,255,255,1)] ring-1 ring-[#0070f3]"
                                            : "border-white/85 bg-white/60 shadow-[0_4px_16px_rgba(15,23,42,0.03),inset_0_1px_0_rgba(255,255,255,0.9)] hover:bg-white/80"
                                        }`}
                                >
                                    <div className="flex items-center justify-between">
                                        <span className="text-base font-black leading-none text-[#1e3a8a]">
                                            ООО
                                        </span>
                                        <span className="text-xs font-bold leading-none text-slate-600">
                                            от 15 000 ₽
                                        </span>
                                    </div>
                                    <div className="mt-1 text-[11px] leading-[1.15] text-slate-500 sm:text-xs">
                                        Бухгалтерский баланс и расчётные счета
                                    </div>
                                </button>
                            </div>
                        </div>

                        <div>
                            <h3 className="mb-1.5 text-base font-black leading-[1.12] tracking-tight text-[#1e3a8a] sm:text-xl">
                                2. Налоговый режим.{" "}
                                <span className="font-semibold text-slate-400">
                                    Система учёта.
                                </span>
                            </h3>
                            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                                {TAX_OPTIONS.map((opt) => {
                                    const selected = tax === opt.id;
                                    return (
                                        <button
                                            key={opt.id}
                                            type="button"
                                            onClick={() => setTax(opt.id)}
                                            className={`flex flex-col justify-between rounded-2xl border p-3 text-left backdrop-blur-xl transition-all duration-200 sm:p-3.5 ${selected
                                                    ? "border-[#0070f3] bg-white/90 shadow-[0_10px_28px_rgba(0,112,243,0.14),inset_0_1px_0_rgba(255,255,255,1)] ring-1 ring-[#0070f3]"
                                                    : "border-white/85 bg-white/60 shadow-[0_4px_16px_rgba(15,23,42,0.03),inset_0_1px_0_rgba(255,255,255,0.9)] hover:bg-white/80"
                                                }`}
                                        >
                                            <div className="flex items-start justify-between gap-2">
                                                <div className="text-sm font-black leading-[1.12] text-[#1e3a8a]">
                                                    {opt.label}
                                                </div>
                                                <span className="shrink-0 text-[11px] font-bold leading-none text-slate-600">
                                                    {opt.baseAdd === 0
                                                        ? "Базовый"
                                                        : `+${opt.baseAdd.toLocaleString("ru-RU")} ₽`}
                                                </span>
                                            </div>
                                            <div className="mt-1 text-[11px] leading-[1.15] text-slate-500 sm:text-xs">
                                                {opt.subtitle}
                                            </div>
                                        </button>
                                    );
                                })}
                            </div>
                        </div>
                        <div>
                            <h3 className="mb-1.5 text-base font-black leading-[1.12] tracking-tight text-[#1e3a8a] sm:text-xl">
                                3. Масштаб бизнеса.{" "}
                                <span className="font-semibold text-slate-400">
                                    Штат и операции.
                                </span>
                            </h3>
                            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                                <div className="rounded-2xl border border-white/85 bg-white/65 p-3.5 shadow-[0_4px_16px_rgba(15,23,42,0.03),inset_0_1px_0_rgba(255,255,255,0.9)] backdrop-blur-xl">
                                    <div className="mb-1.5 flex items-center justify-between">
                                        <span className="text-xs font-black leading-tight text-[#1e3a8a] sm:text-sm">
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
                                        onChange={(e) => setEmployees(Number(e.target.value))}
                                        aria-label="Количество сотрудников в штате"
                                        className="w-full accent-[#0070f3]"
                                    />
                                    <div className="mt-1 flex justify-between text-[10px] leading-none text-slate-400">
                                        <span>0 чел.</span>
                                        <span>15 чел.</span>
                                        <span>30+ чел.</span>
                                    </div>
                                </div>

                                <div className="rounded-2xl border border-white/85 bg-white/65 p-3.5 shadow-[0_4px_16px_rgba(15,23,42,0.03),inset_0_1px_0_rgba(255,255,255,0.9)] backdrop-blur-xl">
                                    <div className="mb-1.5 flex items-center justify-between">
                                        <span className="text-xs font-black leading-tight text-[#1e3a8a] sm:text-sm">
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
                                        onChange={(e) => setOperations(Number(e.target.value))}
                                        aria-label="Количество документов и операций в месяц"
                                        className="w-full accent-[#0070f3]"
                                    />
                                    <div className="mt-1 flex justify-between text-[10px] leading-none text-slate-400">
                                        <span>10 шт.</span>
                                        <span>120 шт.</span>
                                        <span>250+ шт.</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="rounded-[26px] border border-[#0070f3]/35 bg-white/80 p-4 shadow-[0_14px_34px_rgba(0,112,243,0.1),inset_0_1px_0_rgba(255,255,255,1)] backdrop-blur-2xl lg:hidden">
                            <div className="mb-2 flex items-center justify-between">
                                <span className="rounded-full border border-[#0070f3]/20 bg-[#0070f3]/10 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#0070f3]">
                                    Итоговый расчёт · −30%
                                </span>
                                <span className="text-xs font-bold text-slate-400">
                                    {entity === "ip" ? "ИП" : "ООО"} · {employees} чел.
                                </span>
                            </div>

                            <div className="text-[11px] font-semibold leading-tight text-slate-400">
                                Первый месяц обслуживания:
                            </div>
                            <div className="text-3xl font-black leading-none tracking-tight text-[#1e3a8a]">
                                {firstMonthPromoPrice.toLocaleString("ru-RU")} ₽
                            </div>
                            <div className="mt-1 mb-3 text-xs leading-tight text-slate-500">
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
                                className="inline-flex h-11 w-full items-center justify-center rounded-full bg-[#0070f3] px-7 text-sm font-bold text-white shadow-[0_8px_22px_rgba(0,112,243,0.3)] transition-all hover:bg-[#005bb5] active:scale-95"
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
                calculatorSummary={{
                    entityLabel: entity === "ip" ? "ИП" : "ООО",
                    taxLabel: selectedTaxObj.label,
                    employees,
                    operations,
                    firstMonthPromoPrice,
                    monthlyPrice,
                }}
            />
        </>
    );
}
