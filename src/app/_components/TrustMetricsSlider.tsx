"use client";

import { useState, useEffect, useRef } from "react";

interface MetricItem {
    target: number;
    suffix: string;
    label: string;
    accent: "navy" | "blue";
}

const METRICS: MetricItem[] = [
    {
        target: 16,
        suffix: " лет",
        label: "опыта защиты бизнеса с 2010 г.",
        accent: "navy",
    },
    {
        target: 100,
        suffix: "%",
        label: "финансовая гарантия от штрафов",
        accent: "blue",
    },
    {
        target: 1,
        suffix: " день",
        label: "подключение и экспресс-аудит 1С",
        accent: "navy",
    },
    {
        target: 15,
        suffix: " мин",
        label: "среднее время ответа эксперта",
        accent: "blue",
    },
];

function AnimatedMetricItem({
    item,
    isActive,
    isCard,
}: {
    item: MetricItem;
    isActive: boolean;
    isCard?: boolean;
}) {
    const [displayValue, setDisplayValue] = useState(0);
    const [inViewport, setInViewport] = useState(false);
    const itemRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const el = itemRef.current;
        if (!el) return;

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry) {
                    setInViewport(entry.isIntersecting);
                }
            },
            { threshold: 0.45 }
        );

        observer.observe(el);
        return () => observer.disconnect();
    }, []);

    const shouldAnimate = inViewport || isActive;

    useEffect(() => {
        if (!shouldAnimate) {
            setDisplayValue(0);
            return;
        }

        let rafId: number;
        const duration = 1450;
        const start = performance.now();

        const step = (now: number) => {
            const progress = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 5);
            setDisplayValue(Math.round(eased * item.target));

            if (progress < 1) {
                rafId = requestAnimationFrame(step);
            }
        };

        rafId = requestAnimationFrame(step);
        return () => cancelAnimationFrame(rafId);
    }, [shouldAnimate, item.target]);

    return (
        <div
            ref={itemRef}
            className={
                isCard
                    ? "rounded-2xl border border-slate-200/70 bg-white/85 px-5 py-4 text-center shadow-2xs backdrop-blur-sm"
                    : "px-4 py-3.5 text-center"
            }
        >
            <div
                className={`text-2xl font-black tabular-nums sm:text-[26px] ${item.accent === "blue" ? "text-[#0070f3]" : "text-[#1e3a8a]"
                    }`}
            >
                {displayValue}
                {item.suffix}
            </div>
            <div className="mt-0.5 text-xs font-medium leading-snug text-slate-500">
                {item.label}
            </div>
        </div>
    );
}

export function TrustMetricsSlider() {
    const [activeIndex, setActiveIndex] = useState(0);
    const [isPaused, setIsPaused] = useState(false);
    const touchStartX = useRef<number | null>(null);

    useEffect(() => {
        if (isPaused) return;
        const timer = setInterval(() => {
            setActiveIndex((prev) => (prev + 1) % METRICS.length);
        }, 3800);
        return () => clearInterval(timer);
    }, [isPaused]);

    const handleTouchStart = (e: React.TouchEvent) => {
        setIsPaused(true);
        touchStartX.current = e.touches[0]?.clientX ?? null;
    };

    const handleTouchEnd = (e: React.TouchEvent) => {
        const startX = touchStartX.current;
        const endX = e.changedTouches[0]?.clientX ?? null;
        if (startX !== null && endX !== null) {
            const diff = startX - endX;
            if (Math.abs(diff) > 36) {
                if (diff > 0) {
                    setActiveIndex((prev) => (prev + 1) % METRICS.length);
                } else {
                    setActiveIndex(
                        (prev) => (prev - 1 + METRICS.length) % METRICS.length
                    );
                }
            }
        }
        touchStartX.current = null;
        setTimeout(() => setIsPaused(false), 4500);
    };

    return (
        <div>
            {/* Мобильный зацикленный слайдер со свайпом */}
            <div
                className="sm:hidden"
                onTouchStart={handleTouchStart}
                onTouchEnd={handleTouchEnd}
            >
                <div className="overflow-hidden rounded-2xl">
                    <div
                        className="flex transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
                        style={{
                            transform: `translateX(-${activeIndex * 100}%)`,
                        }}
                    >
                        {METRICS.map((item, idx) => (
                            <div
                                key={item.label}
                                className="w-full shrink-0 px-1"
                            >
                                <AnimatedMetricItem
                                    item={item}
                                    isActive={activeIndex === idx}
                                    isCard
                                />
                            </div>
                        ))}
                    </div>
                </div>

                <div className="mt-3 flex items-center justify-center gap-1.5">
                    {METRICS.map((item, idx) => {
                        const selected = idx === activeIndex;
                        return (
                            <button
                                key={item.label}
                                type="button"
                                aria-label={`Слайд ${idx + 1}: ${item.label}`}
                                onClick={() => {
                                    setIsPaused(true);
                                    setActiveIndex(idx);
                                    setTimeout(() => setIsPaused(false), 4500);
                                }}
                                className={`h-1.5 rounded-full transition-all duration-300 ${selected
                                        ? "w-5 bg-[#0070f3]"
                                        : "w-1.5 bg-slate-300"
                                    }`}
                            />
                        );
                    })}
                </div>
            </div>

            {/* Десктопная единая Bento-плашка с разделителями */}
            <div className="hidden divide-x divide-slate-200/70 rounded-3xl border border-slate-200/80 bg-white/85 shadow-2xs backdrop-blur-md sm:grid sm:grid-cols-4">
                {METRICS.map((item) => (
                    <AnimatedMetricItem
                        key={item.label}
                        item={item}
                        isActive={false}
                    />
                ))}
            </div>
        </div>
    );
}
