"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export function Header() {
    const pathname = usePathname();

    const menuItems = [
        { label: "Главная", href: "/" },
        { label: "Услуги", href: "/services" },
        { label: "Консультация", href: "/consultation" },
        { label: "Блог", href: "/blog" },
        { label: "Контакты", href: "/contacts" },
    ];

    return (
        <header className="sticky top-0 z-40 w-full border-b border-slate-200 bg-white/90 text-[#0f172a] antialiased backdrop-blur-md">
            <div className="mx-auto flex h-20 max-w-[1200px] items-center justify-between px-4 sm:px-6">
                {/* Логотип */}
                <Link
                    href="/"
                    className="text-xl font-black tracking-tighter text-[#1e3a8a] no-underline transition-colors hover:text-[#172554]"
                >
                    BALTEX<span className="text-[#0070f3]">.</span>
                </Link>

                {/* ДЕСКТОПНОЕ МЕНЮ (На мобильных навигация вынесена в нижнюю панель) */}
                <nav className="hidden items-center gap-8 md:flex">
                    {menuItems.map((item) => {
                        const isActive =
                            item.href === "/"
                                ? pathname === "/"
                                : pathname.startsWith(item.href);

                        return (
                            <Link
                                key={item.href}
                                href={item.href}
                                className={`text-sm font-semibold no-underline transition-colors duration-200 ${
                                    isActive
                                        ? "text-[#1e3a8a] underline decoration-2 underline-offset-8"
                                        : "text-slate-600 hover:text-[#1e3a8a]"
                                }`}
                            >
                                {item.label}
                            </Link>
                        );
                    })}
                </nav>

                {/* Кнопка действия (на мобильных ведёт на страницу консультации) */}
                <div>
                    <Link
                        href="/consultation"
                        className="rounded-full bg-[#1e3a8a] px-5 py-2.5 text-xs font-bold text-white no-underline shadow-sm transition-all duration-200 hover:bg-[#172554]"
                    >
                        Обсудить проект
                    </Link>
                </div>
            </div>
        </header>
    );
}
