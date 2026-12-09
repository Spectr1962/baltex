"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

const STORAGE_KEY = "baltex_cookie_consent_v1";

export function CookieConsentBanner() {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        try {
            const saved = window.localStorage.getItem(STORAGE_KEY);
            if (!saved) {
                const timer = setTimeout(() => setIsVisible(true), 1200);
                return () => clearTimeout(timer);
            }
        } catch {
            // Игнорируем в приватном режиме
        }
    }, []);

    const handleAccept = () => {
        try {
            window.localStorage.setItem(STORAGE_KEY, "accepted");
        } catch {
            // Игнорируем
        }
        setIsVisible(false);
    };

    if (!isVisible) return null;

    return (
        <div
            role="region"
            aria-label="Уведомление об использовании файлов cookie"
            className="fixed inset-x-0 bottom-24 z-40 flex justify-center px-4 md:bottom-6"
        >
            <div className="flex w-full max-w-4xl flex-col items-start justify-between gap-4 rounded-3xl border border-white/85 bg-white/92 p-4 shadow-[0_16px_44px_rgba(15,23,42,0.16),inset_0_1px_0_rgba(255,255,255,1)] backdrop-blur-2xl sm:flex-row sm:items-center sm:px-6">
                <p className="text-xs leading-snug text-slate-600">
                    Мы используем файлы cookie и сервис аналитики «Яндекс.Метрика» для корректной работы сайта и анализа посещаемости. Продолжая пользоваться сайтом, вы соглашаетесь с{" "}
                    <Link
                        href="/privacy"
                        className="font-bold text-[#0070f3] underline-offset-2 hover:underline"
                    >
                        Политикой конфиденциальности
                    </Link>{" "}
                    и{" "}
                    <Link
                        href="/terms"
                        className="font-bold text-[#0070f3] underline-offset-2 hover:underline"
                    >
                        Правилами пользования сайтом
                    </Link>
                    .
                </p>

                <button
                    type="button"
                    onClick={handleAccept}
                    className="shrink-0 rounded-full bg-[#1e3a8a] px-5 py-2.5 text-xs font-bold text-white shadow-xs transition-colors hover:bg-[#172554] active:scale-95"
                >
                    Хорошо, понятно
                </button>
            </div>
        </div>
    );
}
