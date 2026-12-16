"use client";

import { useEffect, useRef } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import Script from "next/script";

declare global {
    interface Window {
        ym?: (id: number, method: string, ...args: unknown[]) => void;
    }
}

const YM_ID = Number(process.env.NEXT_PUBLIC_YM_ID ?? 114953839);
const YM_ORIGIN = ["https://mc", "yandex", "ru"].join(".");
const YM_TAG_URL = `${YM_ORIGIN}/metrika/tag.js?id=${YM_ID}`;
const YM_WATCH_URL = `${YM_ORIGIN}/watch/${YM_ID}`;

export function reachYmGoal(goalName: string, params?: Record<string, unknown>) {
    if (!YM_ID || typeof window === "undefined" || typeof window.ym !== "function") {
        return;
    }
    window.ym(YM_ID, "reachGoal", goalName, params);
    if (params) {
        window.ym(YM_ID, "params", { [goalName]: params });
    }
}

function getNearestSectionTitle(el: HTMLElement | null): string {
    const section = el?.closest("section, header, footer, nav, [role='dialog']");
    if (!section) return "Страница";
    const heading = section.querySelector("h1, h2, h3");
    const text = heading?.textContent?.trim();
    if (text) return text.slice(0, 80);
    if (section.tagName === "HEADER") return "Шапка сайта";
    if (section.tagName === "FOOTER") return "Подвал сайта";
    if (section.tagName === "NAV") return "Навигация";
    return "Секция";
}

export function YandexMetrika() {
    const pathname = usePathname();
    const searchParams = useSearchParams();
    const reachedScrollRef = useRef<Set<number>>(new Set());

    // 1. Отслеживание просмотров при переходе по страницам (SPA)
    useEffect(() => {
        reachedScrollRef.current.clear();
        if (!YM_ID || typeof window.ym !== "function") return;
        const url = searchParams?.toString()
            ? `${pathname}?${searchParams.toString()}`
            : pathname;
        window.ym(YM_ID, "hit", url);
    }, [pathname, searchParams]);

    // 2. Глобальный перехват ВСЕХ кликов (кнопки, ссылки, Telegram, телефон) и отправок форм
    useEffect(() => {
        if (!YM_ID) return;

        const handleDocumentClick = (e: MouseEvent) => {
            const target = e.target as HTMLElement | null;
            if (!target) return;

            const anchor = target.closest("a");
            if (anchor) {
                const href = anchor.getAttribute("href") ?? "";
                const label =
                    (anchor.getAttribute("aria-label") ?? (anchor.textContent || href))
                        .replace(/\s+/g, " ")
                        .trim()
                        .slice(0, 80);
                const section = getNearestSectionTitle(anchor);

                if (href.includes("t.me")) {
                    reachYmGoal("click_telegram", { href, label, section, page: pathname });
                } else if (href.startsWith("tel:")) {
                    reachYmGoal("click_phone", { href, label, section, page: pathname });
                } else {
                    reachYmGoal("any_link_click", { href, label, section, page: pathname });
                }
                return;
            }

            const button = target.closest("button, [role='button']");
            if (button instanceof HTMLElement) {
                const label =
                    (button.getAttribute("aria-label") ?? (button.textContent || "Кнопка"))
                        .replace(/\s+/g, " ")
                        .trim()
                        .slice(0, 80);
                const section = getNearestSectionTitle(button);
                reachYmGoal("any_button_click", { label, section, page: pathname });
            }
        };

        const handleFormSubmit = (e: Event) => {
            const form = e.target as HTMLElement | null;
            const section = getNearestSectionTitle(form);
            reachYmGoal("form_submit", { page: pathname, section });
        };

        document.addEventListener("click", handleDocumentClick, true);
        document.addEventListener("submit", handleFormSubmit, true);

        return () => {
            document.removeEventListener("click", handleDocumentClick, true);
            document.removeEventListener("submit", handleFormSubmit, true);
        };
    }, [pathname]);

    // 3. Отслеживание глубины прокрутки (25%, 50%, 75%, 100%)
    useEffect(() => {
        if (!YM_ID) return;

        const handleScroll = () => {
            const docHeight =
                document.documentElement.scrollHeight - window.innerHeight;
            if (docHeight <= 0) return;
            const percent = Math.round((window.scrollY / docHeight) * 100);

            for (const milestone of [25, 50, 75, 100]) {
                if (percent >= milestone && !reachedScrollRef.current.has(milestone)) {
                    reachedScrollRef.current.add(milestone);
                    reachYmGoal(`scroll_${milestone}`, { page: pathname });
                }
            }
        };

        window.addEventListener("scroll", handleScroll, { passive: true });
        return () => window.removeEventListener("scroll", handleScroll);
    }, [pathname]);

    // 4. Отслеживание времени на странице (30 и 60 секунд)
    useEffect(() => {
        if (!YM_ID) return;

        const timer30 = setTimeout(() => {
            reachYmGoal("engaged_30s", { page: pathname });
        }, 30000);

        const timer60 = setTimeout(() => {
            reachYmGoal("engaged_60s", { page: pathname });
        }, 60000);

        return () => {
            clearTimeout(timer30);
            clearTimeout(timer60);
        };
    }, [pathname]);

    if (!YM_ID) return null;

    return (
        <>
            <Script
                id="yandex-metrika-init"
                strategy="afterInteractive"
                dangerouslySetInnerHTML={{
                    __html: `
                        (function(m,e,t,r,i,k,a){
                            m[i]=m[i]||function(){(m[i].a=m[i].a||[]).push(arguments)};
                            m[i].l=1*new Date();
                            for (var j = 0; j < document.scripts.length; j++) {if (document.scripts[j].src === r) { return; }}
                            k=e.createElement(t),a=e.getElementsByTagName(t)[0],k.async=1,k.src=r,a.parentNode.insertBefore(k,a)
                        })(window, document, "script", "${YM_TAG_URL}", "ym");

                        ym(${YM_ID}, "init", {
                            ssr: true,
                            webvisor: true,
                            clickmap: true,
                            ecommerce: "dataLayer",
                            accurateTrackBounce: true,
                            trackLinks: true
                        });
                    `,
                }}
            />
            <noscript>
                <div>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                        src={YM_WATCH_URL}
                        style={{ position: "absolute", left: "-9999px" }}
                        alt=""
                    />
                </div>
            </noscript>
        </>
    );
}
