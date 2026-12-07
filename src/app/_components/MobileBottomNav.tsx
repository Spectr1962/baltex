"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV_ITEMS = [
    {
        href: "/",
        label: "Главная",
        icon: (
            <svg className="h-[24.5px] w-[24.5px]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
            </svg>
        ),
    },
    {
        href: "/services",
        label: "Услуги",
        icon: (
            <svg className="h-[24.5px] w-[24.5px]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
        ),
    },
    {
        href: "/consultation",
        label: "Консультация",
        icon: (
            <svg className="h-[24.5px] w-[24.5px]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
            </svg>
        ),
    },
    {
        href: "/blog",
        label: "Блог",
        icon: (
            <svg className="h-[24.5px] w-[24.5px]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
            </svg>
        ),
    },
    {
        href: "/contacts",
        label: "Контакты",
        icon: (
            <svg className="h-[24.5px] w-[24.5px]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" />
            </svg>
        ),
    },
];

export function MobileBottomNav() {
    const pathname = usePathname();
    const trackRef = useRef<HTMLDivElement>(null);
    const labelRefs = useRef<(HTMLSpanElement | null)[]>([]);
    const [pillStyle, setPillStyle] = useState<{ left: number; width: number } | null>(null);

    const foundIndex = NAV_ITEMS.findIndex((item) =>
        item.href === "/" ? pathname === "/" : pathname.startsWith(item.href)
    );
    const activeIndex = foundIndex >= 0 ? foundIndex : 0;

    const updatePillMetrics = useCallback(() => {
        const track = trackRef.current;
        const activeLabel = labelRefs.current[activeIndex];
        if (!track || !activeLabel) return;

        const trackRect = track.getBoundingClientRect();
        const labelRect = activeLabel.getBoundingClientRect();

        // Симметричный отступ 13px слева и справа от текста (как в iOS Tab Bar)
        const horizontalPad = 13;
        const minPillWidth = 68;
        const rawWidth = Math.max(minPillWidth, labelRect.width + horizontalPad * 2);
        const labelCenter = labelRect.left - trackRect.left + labelRect.width / 2;

        let left = labelCenter - rawWidth / 2;
        let width = rawWidth;

        // Не выходим за левую и правую границы внутренней капсулы
        if (left < 0) {
            left = 0;
        }
        if (left + width > trackRect.width) {
            left = Math.max(0, trackRect.width - width);
            if (width > trackRect.width) {
                width = trackRect.width;
            }
        }

        setPillStyle({ left, width });
    }, [activeIndex]);

    useEffect(() => {
        updatePillMetrics();
        window.addEventListener("resize", updatePillMetrics);
        return () => window.removeEventListener("resize", updatePillMetrics);
    }, [updatePillMetrics]);
    return (
        <div className="pointer-events-none fixed inset-x-0 bottom-0 z-50 flex justify-center px-4 pb-[18px] md:hidden">
            <nav
                aria-label="Нижнее мобильное меню"
                className="pointer-events-auto relative flex h-[62px] w-full max-w-md items-center rounded-full border border-white/65 bg-white/55 p-0.5 shadow-[0_10px_34px_rgba(15,23,42,0.12),inset_0_1px_0_rgba(255,255,255,0.9)] backdrop-blur-2xl backdrop-saturate-150"
            >
                <div
                    ref={trackRef}
                    className="relative grid h-full w-full grid-cols-5 items-center"
                >
                    {/* Адаптивная активная «линза» с равными полями вокруг текста как в iOS */}
                    <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-y-0 rounded-full bg-slate-900/[0.07] shadow-[inset_0_1px_1px_rgba(255,255,255,0.95)] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
                        style={
                            pillStyle
                                ? {
                                    transform: `translateX(${pillStyle.left}px)`,
                                    width: `${pillStyle.width}px`,
                                }
                                : {
                                    transform: `translateX(${activeIndex * 100}%)`,
                                    width: "20%",
                                }
                        }
                    />

                    {NAV_ITEMS.map((item, index) => {
                        const isActive = index === activeIndex;

                        return (
                            <Link
                                key={item.href}
                                href={item.href}
                                className={`relative z-10 flex h-full flex-col items-center justify-center rounded-full transition-colors duration-300 active:scale-95 ${isActive
                                        ? "text-[#0070f3]"
                                        : "text-slate-800/85 hover:text-[#1e3a8a]"
                                    }`}
                            >
                                <span
                                    className={`mb-1 transition-transform duration-300 ease-out ${isActive ? "-translate-y-0.5 scale-105" : "scale-100"
                                        }`}
                                >
                                    {item.icon}
                                </span>
                                <span
                                    ref={(el) => {
                                        labelRefs.current[index] = el;
                                    }}
                                    className={`whitespace-nowrap text-[11px] leading-none tracking-tight transition-all duration-300 ${isActive ? "font-bold" : "font-medium"
                                        }`}
                                >
                                    {item.label}
                                </span>
                            </Link>
                        );
                    })}
                </div>
            </nav>
        </div>
    );
}
