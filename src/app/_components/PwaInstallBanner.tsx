"use client";

import { useState, useEffect } from "react";

interface BeforeInstallPromptEvent extends Event {
    prompt: () => Promise<void>;
    userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
}

const DISMISS_KEY = "baltex_pwa_banner_dismissed_at";
const DISMISS_DAYS = 14;

export function PwaInstallBanner() {
    const [isVisible, setIsVisible] = useState(false);
    const [isIos, setIsIos] = useState(false);
    const [deferredPrompt, setDeferredPrompt] =
        useState<BeforeInstallPromptEvent | null>(null);

    useEffect(() => {
        if (typeof window === "undefined") return;

        const isStandalone =
            window.matchMedia("(display-mode: standalone)").matches ||
            Boolean((window.navigator as { standalone?: boolean }).standalone);
        if (isStandalone) return;

        try {
            const dismissedAt = window.localStorage.getItem(DISMISS_KEY);
            if (dismissedAt) {
                const daysPassed =
                    (Date.now() - Number(dismissedAt)) / (1000 * 60 * 60 * 24);
                if (daysPassed < DISMISS_DAYS) return;
            }
        } catch {
            // Игнорируем в приватном режиме
        }

        const ua = window.navigator.userAgent;
        const iosDevice =
            /iPad|iPhone|iPod/.test(ua) &&
            !(window as unknown as { MSStream?: unknown }).MSStream;
        setIsIos(iosDevice);

        let iosTimer: ReturnType<typeof setTimeout> | undefined;
        if (iosDevice) {
            iosTimer = setTimeout(() => setIsVisible(true), 6000);
        }

        const handleBeforeInstall = (e: Event) => {
            e.preventDefault();
            setDeferredPrompt(e as BeforeInstallPromptEvent);
            setTimeout(() => setIsVisible(true), 4000);
        };

        window.addEventListener("beforeinstallprompt", handleBeforeInstall);

        return () => {
            if (iosTimer) clearTimeout(iosTimer);
            window.removeEventListener(
                "beforeinstallprompt",
                handleBeforeInstall
            );
        };
    }, []);
    const handleDismiss = () => {
        try {
            window.localStorage.setItem(DISMISS_KEY, String(Date.now()));
        } catch {
            // Игнорируем
        }
        setIsVisible(false);
    };

    const handleInstallClick = async () => {
        if (!deferredPrompt) return;
        await deferredPrompt.prompt();
        const { outcome } = await deferredPrompt.userChoice;
        if (outcome === "accepted") {
            setIsVisible(false);
        }
        setDeferredPrompt(null);
    };

    if (!isVisible) return null;

    return (
        <div
            role="region"
            aria-label="Установка приложения БАЛТЭКС"
            className="fixed inset-x-0 top-24 z-50 flex justify-center px-4 md:top-28"
        >
            <div className="relative flex w-full max-w-md items-start gap-3.5 rounded-3xl border border-white/85 bg-white/95 p-4 shadow-[0_18px_48px_rgba(15,23,42,0.18),inset_0_1px_0_rgba(255,255,255,1)] backdrop-blur-2xl sm:max-w-lg sm:p-5">
                {/* Фирменная иконка приложения из папки public */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                    src="/icon-192x192.png?v=2"
                    alt="Логотип приложения БАЛТЭКС"
                    width={48}
                    height={48}
                    className="h-12 w-12 shrink-0 rounded-2xl object-cover shadow-sm"
                />
                <div className="flex-1 pr-5">
                    <div className="mb-1 text-sm font-black text-[#1e3a8a]">
                        Установите приложение «БАЛТЭКС»
                    </div>

                    {isIos ? (
                        <p className="text-xs leading-snug text-slate-600">
                            Нажмите внизу браузера кнопку{" "}
                            <span className="inline-flex items-center gap-1 rounded-md bg-[#1e3a8a]/8 px-1.5 py-0.5 font-bold text-[#1e3a8a]">
                                <span>Поделиться</span>
                                <svg
                                    className="h-3.5 w-3.5 shrink-0 text-[#1e3a8a]"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth={2.2}
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    aria-hidden="true"
                                >
                                    <path d="M12 3v12" />
                                    <path d="m8 7 4-4 4 4" />
                                    <path d="M5 11v8a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-8" />
                                </svg>
                            </span>{" "}
                            и выберите{" "}
                            <span className="font-bold text-[#1e3a8a]">
                                «На экран „Домой“»
                            </span>{" "}
                            — бухгалтерия и консультант будут всегда под рукой.
                        </p>
                    ) : (
                        <>
                            <p className="mb-3 text-xs leading-snug text-slate-600">
                                Добавьте иконку на экран «Домой» для быстрого доступа к расчёту налогов, базе знаний и чату с экспертом.
                            </p>
                            <button
                                type="button"
                                onClick={handleInstallClick}
                                className="rounded-xl bg-[#1e3a8a] px-4 py-2 text-xs font-bold text-white shadow-xs transition-colors hover:bg-[#172554] active:scale-95"
                            >
                                Установить на экран «Домой»
                            </button>
                        </>
                    )}
                </div>

                {/* Кнопка закрытия */}
                <button
                    type="button"
                    onClick={handleDismiss}
                    aria-label="Закрыть подсказку"
                    className="absolute right-3.5 top-3.5 flex h-7 w-7 items-center justify-center rounded-full bg-slate-100 text-xs font-bold text-slate-400 transition-colors hover:bg-slate-200 hover:text-[#1e3a8a]"
                >
                    ✕
                </button>
            </div>
        </div>
    );
}
