"use client";

import { useEffect } from "react";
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
}

export function YandexMetrika() {
    const pathname = usePathname();
    const searchParams = useSearchParams();

    useEffect(() => {
        if (!YM_ID || typeof window.ym !== "function") return;
        const url = searchParams?.toString()
            ? `${pathname}?${searchParams.toString()}`
            : pathname;
        window.ym(YM_ID, "hit", url);
    }, [pathname, searchParams]);

    useEffect(() => {
        if (!YM_ID) return;

        const handleDocumentClick = (e: MouseEvent) => {
            const target = e.target as HTMLElement | null;
            const anchor = target?.closest("a");
            if (!anchor) return;

            const href = anchor.getAttribute("href") ?? "";
            if (href.includes("t.me")) {
                reachYmGoal("click_telegram", { href });
            } else if (href.startsWith("tel:")) {
                reachYmGoal("click_phone", { href });
            }
        };

        const handleFormSubmit = () => {
            reachYmGoal("form_submit", { page: pathname });
        };

        document.addEventListener("click", handleDocumentClick);
        document.addEventListener("submit", handleFormSubmit);

        return () => {
            document.removeEventListener("click", handleDocumentClick);
            document.removeEventListener("submit", handleFormSubmit);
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
