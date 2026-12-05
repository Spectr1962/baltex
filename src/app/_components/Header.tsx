"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const DESKTOP_NAV = [
    { href: "/services", label: "Услуги" },
    { href: "/consultation", label: "Консультация" },
    { href: "/blog", label: "Блог" },
    { href: "/contacts", label: "Контакты" },
];

export function Header() {
    const pathname = usePathname();
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 36);
        };

        handleScroll();
        window.addEventListener("scroll", handleScroll, { passive: true });
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <>
            {/* 1. МОБИЛЬНАЯ ВЕРСИЯ: Парящая стеклянная капсула Liquid Glass */}
            <header className="pointer-events-none fixed inset-x-0 top-0 z-50 flex justify-center px-4 pt-[calc(0.75rem+env(safe-area-inset-top))] md:hidden">
                <div className="pointer-events-auto relative flex h-14 w-full max-w-md items-center justify-between rounded-full border border-white/75 bg-white/80 px-2.5 shadow-[0_10px_34px_rgba(15,23,42,0.12),inset_0_1px_0_rgba(255,255,255,0.9)] backdrop-blur-2xl">
                    {/* Логотип «БАЛТЭКС.»: единая система координат (%) для плавного скольжения в центр */}
                    <Link
                        href="/"
                        className={`absolute top-1/2 -translate-y-1/2 text-lg font-black tracking-tight text-[#1e3a8a] transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${isScrolled
                                ? "left-[50%] -translate-x-1/2"
                                : "left-[5%] translate-x-0"
                            }`}
                    >
                        БАЛТЭКС<span className="text-[#0070f3]">.</span>
                    </Link>

                    {/* Кнопка справа: «Консультация» -> кружок с трубкой и мягкой волновой пульсацией */}
                    <Link
                        href="/consultation"
                        aria-label="Консультация"
                        className={`relative ml-auto flex items-center justify-center rounded-full bg-[#1e3a8a] font-bold text-white shadow-sm transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-95 ${isScrolled ? "h-10 w-10 px-0" : "h-10 px-4 text-xs"
                            }`}
                    >
                        {/* Мягкая волновая пульсация с размытием по краям */}
                        <span
                            aria-hidden="true"
                            className="pointer-events-none absolute -inset-1 animate-ping rounded-full bg-[#0070f3]/30 blur-[6px] [animation-duration:2.8s]"
                        />

                        {isScrolled ? (
                            <svg
                                className="relative z-10 h-4 w-4 shrink-0"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2.1}
                                    d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"
                                />
                            </svg>
                        ) : (
                            <span className="relative z-10 whitespace-nowrap">
                                Консультация
                            </span>
                        )}
                    </Link>
                </div>
            </header>

            {/* Компенсатор высоты фиксированной мобильной шапки */}
            <div className="h-[76px] md:hidden" aria-hidden="true" />

            {/* 2. ДЕСКТОПНАЯ ВЕРСИЯ */}
            <header className="sticky top-0 z-40 hidden border-b border-slate-200/80 bg-white/85 backdrop-blur-xl md:block">
                <div className="container mx-auto flex h-20 max-w-6xl items-center justify-between px-6">
                    <Link
                        href="/"
                        className="text-2xl font-black tracking-tight text-[#1e3a8a]"
                    >
                        БАЛТЭКС<span className="text-[#0070f3]">.</span>
                    </Link>

                    <nav aria-label="Основное меню" className="flex items-center gap-8">
                        {DESKTOP_NAV.map((item) => {
                            const isActive = pathname.startsWith(item.href);
                            return (
                                <Link
                                    key={item.href}
                                    href={item.href}
                                    className={`text-sm font-bold transition-colors ${isActive
                                            ? "text-[#0070f3]"
                                            : "text-[#1e3a8a]/80 hover:text-[#0070f3]"
                                        }`}
                                >
                                    {item.label}
                                </Link>
                            );
                        })}
                    </nav>

                    <Link
                        href="/consultation"
                        className="relative inline-flex items-center justify-center rounded-full bg-[#1e3a8a] px-6 py-2.5 text-xs font-bold text-white shadow-sm transition-all hover:bg-[#172554]"
                    >
                        Консультация
                    </Link>
                </div>
            </header>
        </>
    );
}
