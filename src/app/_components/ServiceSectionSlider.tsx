"use client";

import { useState, useEffect, useCallback, useMemo, useRef } from "react";
import Link from "next/link";
import {
    ServicePackageCard,
    type PackageServiceItem,
} from "./ServicePackageCard";

export interface SliderPackageItem {
    id: string;
    badge: string;
    title: string;
    subtitle: string;
    desc: string;
    highlight?: boolean;
    inheritedNote?: string | null;
    items: PackageServiceItem[];
    buttonLabel: string;
}

export interface SliderPopularServiceItem {
    id: string;
    categorySlug: string;
    slug: string;
    title: string;
    description: string;
    subCategory?: string;
}

interface ServiceSectionSliderProps {
    packages: SliderPackageItem[];
    popularServices: SliderPopularServiceItem[];
}

type CombinedSlide =
    | { kind: "package"; key: string; data: SliderPackageItem }
    | { kind: "service"; key: string; data: SliderPopularServiceItem };

const SLIDE_DURATION_MS = 4500;
const TRANSITION_MS = 500;
export function ServiceSectionSlider({
    packages,
    popularServices,
}: ServiceSectionSliderProps) {
    const [activeIndex, setActiveIndex] = useState(0);
    const [visibleCount, setVisibleCount] = useState(3);
    const [isPaused, setIsPaused] = useState(false);
    const [isAnimating, setIsAnimating] = useState(true);
    const [collapseSignal, setCollapseSignal] = useState(0);

    const prevDotIndexRef = useRef(0);
    const elapsedRef = useRef(0);
    const activeBarRef = useRef<HTMLSpanElement>(null);

    const { baseSlides, extendedSlides, totalBase } = useMemo(() => {
        const base: CombinedSlide[] = [
            ...packages.map((p) => ({
                kind: "package" as const,
                key: p.id,
                data: p,
            })),
            ...popularServices.map((s) => ({
                kind: "service" as const,
                key: s.id,
                data: s,
            })),
        ];
        const clones = base.slice(0, 3).map((item, idx) => ({
            ...item,
            key: `${item.key}-clone-${idx}`,
        }));
        return {
            baseSlides: base,
            extendedSlides: [...base, ...clones],
            totalBase: base.length,
        };
    }, [packages, popularServices]);

    useEffect(() => {
        const updateVisible = () => {
            if (window.innerWidth < 640) {
                setVisibleCount(1);
            } else if (window.innerWidth < 1024) {
                setVisibleCount(2);
            } else {
                setVisibleCount(3);
            }
        };
        updateVisible();
        window.addEventListener("resize", updateVisible);
        return () => window.removeEventListener("resize", updateVisible);
    }, []);
    const normalizedDotIndex = totalBase > 0 ? activeIndex % totalBase : 0;

    useEffect(() => {
        if (prevDotIndexRef.current !== normalizedDotIndex) {
            prevDotIndexRef.current = normalizedDotIndex;
            if (visibleCount === 1) {
                setCollapseSignal((prev) => prev + 1);
            }
        }
    }, [normalizedDotIndex, visibleCount]);

    useEffect(() => {
        if (totalBase === 0 || activeIndex < totalBase) return;
        const resetTimer = setTimeout(() => {
            setIsAnimating(false);
            setActiveIndex(activeIndex % totalBase);
        }, TRANSITION_MS);
        return () => clearTimeout(resetTimer);
    }, [activeIndex, totalBase]);

    useEffect(() => {
        if (isAnimating) return;
        const raf = requestAnimationFrame(() => {
            requestAnimationFrame(() => {
                setIsAnimating(true);
            });
        });
        return () => cancelAnimationFrame(raf);
    }, [isAnimating]);

    const syncBar = (ratio: number) => {
        if (activeBarRef.current) {
            const clamped = Math.min(1, Math.max(0, ratio));
            activeBarRef.current.style.transform = `scaleX(${clamped})`;
        }
    };

    const goToSlide = useCallback((idx: number) => {
        setIsAnimating(true);
        setActiveIndex(idx);
        elapsedRef.current = 0;
        syncBar(0);
    }, []);

    const goNext = useCallback(() => {
        setIsAnimating(true);
        setActiveIndex((prev) => (prev >= totalBase ? 1 : prev + 1));
        elapsedRef.current = 0;
        syncBar(0);
    }, [totalBase]);

    const goPrev = useCallback(() => {
        setIsAnimating(true);
        setActiveIndex((prev) => (prev <= 0 ? totalBase - 1 : prev - 1));
        elapsedRef.current = 0;
        syncBar(0);
    }, [totalBase]);

    useEffect(() => {
        if (isPaused || totalBase <= 1) return;
        let rafId: number;
        let lastTime = performance.now();

        const tick = (now: number) => {
            const delta = now - lastTime;
            lastTime = now;
            elapsedRef.current += delta;

            if (elapsedRef.current >= SLIDE_DURATION_MS) {
                elapsedRef.current = 0;
                syncBar(0);
                setIsAnimating(true);
                setActiveIndex((curr) => (curr >= totalBase ? 1 : curr + 1));
            } else {
                syncBar(elapsedRef.current / SLIDE_DURATION_MS);
            }

            rafId = requestAnimationFrame(tick);
        };

        rafId = requestAnimationFrame(tick);
        return () => cancelAnimationFrame(rafId);
    }, [isPaused, totalBase]);
    const [touchStartX, setTouchStartX] = useState<number | null>(null);

    const handleTouchStart = (e: React.TouchEvent) => {
        setIsPaused(true);
        setTouchStartX(e.touches[0]?.clientX ?? null);
    };

    const handleTouchEnd = (e: React.TouchEvent) => {
        if (touchStartX === null) return;
        const touchEndX = e.changedTouches[0]?.clientX ?? touchStartX;
        const delta = touchStartX - touchEndX;
        if (delta > 40) goNext();
        if (delta < -40) goPrev();
        setTouchStartX(null);
        setIsPaused(false);
    };

    const stepPercent = 100 / visibleCount;

    return (
        <div
            className="w-full overflow-hidden"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
        >
            <div className="overflow-hidden py-1.5">
                <div
                    className={`-mx-2.5 flex items-stretch will-change-transform ${isAnimating
                            ? "transition-transform duration-500 ease-out"
                            : ""
                        }`}
                    style={{
                        transform: `translate3d(-${activeIndex * stepPercent}%, 0, 0)`,
                    }}
                >
                    {extendedSlides.map((slide) => {
                        if (slide.kind === "package") {
                            const pkg = slide.data;
                            return (
                                <div
                                    key={slide.key}
                                    className="w-full shrink-0 px-2.5 sm:w-1/2 lg:w-1/3"
                                >
                                    <ServicePackageCard
                                        badge={pkg.badge}
                                        title={pkg.title}
                                        subtitle={pkg.subtitle}
                                        desc={pkg.desc}
                                        highlight={pkg.highlight}
                                        inheritedNote={pkg.inheritedNote}
                                        items={pkg.items}
                                        buttonLabel={pkg.buttonLabel}
                                        collapseSignal={collapseSignal}
                                    />
                                </div>
                            );
                        }
                        const service = slide.data;
                        return (
                            <div
                                key={slide.key}
                                className="w-full shrink-0 px-2.5 sm:w-1/2 lg:w-1/3"
                            >
                                <div className="flex h-full flex-col justify-between rounded-[28px] border border-white/95 bg-white/85 p-5 shadow-[0_12px_34px_rgba(30,58,138,0.06),inset_0_1px_0_rgba(255,255,255,1)] backdrop-blur-xl transition-all duration-300 hover:-translate-y-0.5 hover:border-[#0070f3]/45 hover:bg-white hover:shadow-[0_18px_40px_rgba(0,112,243,0.1)] sm:p-6">
                                    <div>
                                        <div className="mb-3 flex items-center justify-between gap-2">
                                            <span className="rounded-full bg-[#0070f3]/10 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-[#0070f3]">
                                                Популярная услуга
                                            </span>
                                        </div>

                                        <h3 className="mb-1.5 text-lg font-black leading-[1.15] tracking-tight text-[#1e3a8a] sm:text-xl lg:min-h-[3.2rem]">
                                            {service.title}
                                        </h3>

                                        <p className="mb-3 text-[11px] font-bold uppercase leading-tight tracking-wider text-slate-400 lg:min-h-[1.75rem]">
                                            {service.subCategory ?? "Отраслевая услуга"}
                                        </p>

                                        <p className="mb-4 line-clamp-4 text-xs leading-[1.26] text-slate-600 sm:text-sm lg:min-h-[4.4rem]">
                                            {service.description}
                                        </p>
                                    </div>

                                    <div className="mt-auto">
                                        <Link
                                            href={`/services/${service.categorySlug}/${service.slug}`}
                                            className="inline-flex h-11 w-full items-center justify-center rounded-full border border-[#1e3a8a]/15 bg-[#1e3a8a]/5 px-5 text-xs font-bold text-[#1e3a8a] transition-all duration-200 hover:bg-[#1e3a8a] hover:text-white sm:text-sm"
                                        >
                                            Подробнее об услуге ➔
                                        </Link>

                                        <div className="mt-2 flex items-center justify-center text-center lg:min-h-[1.15rem]">
                                            <p className="text-[11px] font-semibold leading-tight text-slate-400">
                                                Можно заказать отдельно
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
            {baseSlides.length > 1 && (
                <div className="mt-3.5 flex items-center justify-center gap-1.5">
                    {baseSlides.map((slide, idx) => {
                        const isActive = idx === normalizedDotIndex;
                        return (
                            <button
                                key={slide.key}
                                type="button"
                                onClick={() => goToSlide(idx)}
                                aria-label={`Перейти к карточке ${idx + 1}`}
                                className={`relative h-1.5 overflow-hidden rounded-full transition-[width] duration-300 ${isActive
                                        ? "w-7 bg-slate-200/90"
                                        : "w-1.5 bg-slate-300/75 hover:bg-slate-400"
                                    }`}
                            >
                                {isActive && (
                                    <span
                                        ref={activeBarRef}
                                        className="absolute inset-0 origin-left rounded-full bg-[#1e3a8a] will-change-transform"
                                        style={{
                                            transform: isPaused
                                                ? "scaleX(1)"
                                                : "scaleX(0)",
                                        }}
                                    />
                                )}
                            </button>
                        );
                    })}
                </div>
            )}
        </div>
    );
}
