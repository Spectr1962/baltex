"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { api } from "~/trpc/react";

interface ConsultationModalProps {
    isOpen: boolean;
    onClose: () => void;
}

function extractRuMobileDigits(rawInput: string): string {
    let digits = rawInput.replace(/\D/g, "");

    if (digits.startsWith("7") || digits.startsWith("8")) {
        digits = digits.slice(1);
    }

    while (digits.length > 0 && !digits.startsWith("9")) {
        digits = digits.slice(1);
    }

    return digits.slice(0, 10);
}

function formatRuPhoneMask(digits: string): string {
    if (!digits) return "";

    const p1 = digits.slice(0, 3);
    const p2 = digits.slice(3, 6);
    const p3 = digits.slice(6, 8);
    const p4 = digits.slice(8, 10);

    let result = `+7 (${p1}`;
    if (digits.length >= 3) result += `) ${p2}`;
    if (digits.length >= 6) result += `-${p3}`;
    if (digits.length >= 8) result += `-${p4}`;

    return result;
}

export function ConsultationModal({ isOpen, onClose }: ConsultationModalProps) {
    const [name, setName] = useState("");
    const [phoneDigits, setPhoneDigits] = useState("");
    const [agreedPrivacy, setAgreedPrivacy] = useState(false);
    const [agreedPersonalData, setAgreedPersonalData] = useState(false);
    const [showCheckboxWarnings, setShowCheckboxWarnings] = useState(false);
    const [errorText, setErrorText] = useState<string | null>(null);
    const [isSuccess, setIsSuccess] = useState(false);
    const [contentHeight, setContentHeight] = useState<number | undefined>(undefined);

    const nameInputRef = useRef<HTMLInputElement>(null);
    const phoneInputRef = useRef<HTMLInputElement>(null);
    const innerContentRef = useRef<HTMLDivElement>(null);

    const submitMutation = api.services.submitContactForm.useMutation({
        onSuccess: () => {
            setIsSuccess(true);
            setErrorText(null);
            setShowCheckboxWarnings(false);
        },
        onError: (err) => {
            setErrorText(
                err.message || "Не удалось отправить заявку. Попробуйте еще раз."
            );
        },
    });

    useEffect(() => {
        if (!isOpen) return;
        const node = innerContentRef.current;
        if (!node) return;

        const updateHeight = () => {
            setContentHeight(node.offsetHeight);
        };

        updateHeight();

        const observer = new ResizeObserver(() => {
            updateHeight();
        });
        observer.observe(node);

        return () => observer.disconnect();
    }, [isOpen, isSuccess, showCheckboxWarnings, errorText, agreedPrivacy, agreedPersonalData]);

    useEffect(() => {
        if (!isOpen) return;

        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === "Escape") onClose();
        };

        document.body.style.overflow = "hidden";
        window.addEventListener("keydown", handleKeyDown);

        const focusTimer = setTimeout(() => {
            nameInputRef.current?.focus();
        }, 120);

        return () => {
            document.body.style.overflow = "";
            window.removeEventListener("keydown", handleKeyDown);
            clearTimeout(focusTimer);
        };
    }, [isOpen, onClose]);

    if (!isOpen) return null;
    const formattedPhone = formatRuPhoneMask(phoneDigits);
    const isPhoneComplete = phoneDigits.length === 10;

    const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const val = e.target.value;

        if (val === "+" || val === "+7" || val === "+7 (" || val.trim() === "") {
            setPhoneDigits("");
            setErrorText(null);
            return;
        }

        const nextDigits = extractRuMobileDigits(val);
        setPhoneDigits(nextDigits);
        setErrorText(null);
    };

    const handlePhoneKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        if (e.key === "Backspace" && phoneDigits.length > 0) {
            const input = e.currentTarget;
            const selectionStart = input.selectionStart ?? 0;
            const selectionEnd = input.selectionEnd ?? 0;

            if (selectionStart === selectionEnd && selectionEnd === input.value.length) {
                e.preventDefault();
                setPhoneDigits((prev) => prev.slice(0, -1));
            }
        }
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        const trimmedName = name.trim();
        if (trimmedName.length < 2) {
            setErrorText("Пожалуйста, укажите ваше имя.");
            nameInputRef.current?.focus();
            return;
        }

        if (!isPhoneComplete) {
            setErrorText(
                "Введите корректный 10-значный номер мобильного телефона (начинается с 9)."
            );
            phoneInputRef.current?.focus();
            return;
        }

        if (!agreedPrivacy || !agreedPersonalData) {
            setShowCheckboxWarnings(true);
            if (!agreedPrivacy && !agreedPersonalData) {
                setErrorText(
                    "Пожалуйста, отметьте оба пункта согласия перед отправкой заявки."
                );
            } else if (!agreedPrivacy) {
                setErrorText(
                    "Пожалуйста, подтвердите ознакомление с Политикой конфиденциальности."
                );
            } else {
                setErrorText(
                    "Пожалуйста, подтвердите согласие на обработку персональных данных."
                );
            }
            return;
        }

        submitMutation.mutate({
            name: trimmedName,
            phone: `+7${phoneDigits}`,
            email: "baltex.ru@gmail.com",
            message: "Заявка на быструю консультацию из шапки сайта",
        });

    };

    const handleResetAndClose = () => {
        setIsSuccess(false);
        setName("");
        setPhoneDigits("");
        setAgreedPrivacy(false);
        setAgreedPersonalData(false);
        setShowCheckboxWarnings(false);
        setErrorText(null);
        setContentHeight(undefined);
        onClose();
    };
    return (
        <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="consultation-modal-title"
            className="fixed inset-0 z-[100] flex items-center justify-center p-4"
        >
            <div
                onClick={handleResetAndClose}
                aria-hidden="true"
                className="fixed inset-0 bg-slate-900/35 backdrop-blur-md transition-opacity"
            />

            <div
                style={{ height: contentHeight ? `${contentHeight}px` : "auto" }}
                className="relative z-10 w-full max-w-md overflow-hidden rounded-[32px] border border-white/85 bg-white/95 shadow-[0_24px_60px_rgba(15,23,42,0.22),inset_0_1px_0_rgba(255,255,255,1)] backdrop-blur-2xl transition-[height] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
            >
                <div ref={innerContentRef} className="relative p-7 sm:p-8">
                    <button
                        type="button"
                        onClick={handleResetAndClose}
                        aria-label="Закрыть окно"
                        className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full bg-slate-100/90 text-slate-500 transition-colors hover:bg-slate-200 hover:text-[#1e3a8a]"
                    >
                        <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.4} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>

                    {isSuccess ? (
                        <div className="py-6 text-center">
                            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
                                <svg className="h-7 w-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                                </svg>
                            </div>
                            <h3 className="mb-2 text-2xl font-black tracking-tight text-[#1e3a8a]">
                                Заявка принята!
                            </h3>
                            <p className="mb-6 text-sm leading-relaxed text-slate-600">
                                Спасибо, <span className="font-bold text-[#1e3a8a]">{name}</span>. Ведущий налоговый эксперт свяжется с вами по номеру{" "}
                                <span className="font-bold text-[#1e3a8a]">{formattedPhone}</span> в ближайшее время.
                            </p>
                            <button
                                type="button"
                                onClick={handleResetAndClose}
                                className="w-full rounded-2xl bg-[#1e3a8a] py-3.5 text-sm font-bold text-white shadow-md transition-all hover:bg-[#172554]"
                            >
                                Отлично
                            </button>
                        </div>
                    ) : (
                        <>
                            <div className="mb-6 pr-8">
                                <span className="mb-2 inline-block rounded-full bg-[#0070f3]/10 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-[#0070f3]">
                                    Экспресс-связь
                                </span>
                                <h2
                                    id="consultation-modal-title"
                                    className="mb-1.5 text-2xl font-black leading-tight tracking-tight text-[#1e3a8a]"
                                >
                                    Запись на консультацию
                                </h2>
                                <p className="text-xs leading-relaxed text-slate-500 sm:text-sm">
                                    Оставьте контакты — эксперт перезвонит в течение 15 минут и разберет вашу задачу.
                                </p>
                            </div>

                            <form onSubmit={handleSubmit} noValidate className="space-y-4">
                                <div>
                                    <label
                                        htmlFor="consult-name"
                                        className="mb-1.5 block text-xs font-bold text-[#1e3a8a]"
                                    >
                                        Ваше имя
                                    </label>
                                    <input
                                        ref={nameInputRef}
                                        id="consult-name"
                                        type="text"
                                        name="name"
                                        autoComplete="given-name"
                                        placeholder="Например, Александр"
                                        value={name}
                                        onChange={(e) => {
                                            setName(e.target.value);
                                            setErrorText(null);
                                        }}
                                        className="h-12 w-full rounded-2xl border border-slate-200/90 bg-slate-50/70 px-4 text-sm font-medium text-[#0f172a] placeholder:text-slate-400 transition-all focus:border-[#0070f3] focus:bg-white focus:outline-none focus:ring-4 focus:ring-[#0070f3]/10"
                                    />
                                </div>

                                <div>
                                    <div className="mb-1.5 flex items-center justify-between">
                                        <label
                                            htmlFor="consult-phone"
                                            className="block text-xs font-bold text-[#1e3a8a]"
                                        >
                                            Номер телефона
                                        </label>
                                        <span className="text-[11px] font-medium text-slate-400">
                                            {phoneDigits.length > 0
                                                ? `${phoneDigits.length} из 10 цифр`
                                                : "Начинается с +7 (9...)"}
                                        </span>
                                    </div>

                                    <div className="relative">
                                        <input
                                            ref={phoneInputRef}
                                            id="consult-phone"
                                            type="tel"
                                            inputMode="tel"
                                            name="phone"
                                            autoComplete="tel"
                                            placeholder="+7 (999) 000-00-00"
                                            value={formattedPhone}
                                            onChange={handlePhoneChange}
                                            onKeyDown={handlePhoneKeyDown}
                                            className={`h-12 w-full rounded-2xl border bg-slate-50/70 px-4 pr-11 text-sm font-semibold tracking-wide text-[#0f172a] placeholder:font-normal placeholder:text-slate-400 transition-all focus:bg-white focus:outline-none focus:ring-4 ${isPhoneComplete
                                                ? "border-emerald-400 focus:border-emerald-500 focus:ring-emerald-500/10"
                                                : "border-slate-200/90 focus:border-[#0070f3] focus:ring-[#0070f3]/10"
                                                }`}
                                        />

                                        {isPhoneComplete && (
                                            <span className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-emerald-500">
                                                <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                                                </svg>
                                            </span>
                                        )}
                                    </div>
                                </div>
                                <div className="space-y-2.5 pt-1">
                                    <div
                                        className={`rounded-xl p-2 transition-colors ${showCheckboxWarnings && !agreedPrivacy
                                            ? "border border-amber-300 bg-amber-50/80"
                                            : "border border-transparent"
                                            }`}
                                    >
                                        <label className="flex cursor-pointer items-start gap-2.5">
                                            <input
                                                type="checkbox"
                                                checked={agreedPrivacy}
                                                onChange={(e) => {
                                                    const checked = e.target.checked;
                                                    setAgreedPrivacy(checked);
                                                    if (checked && agreedPersonalData) {
                                                        setShowCheckboxWarnings(false);
                                                    }
                                                    setErrorText(null);
                                                }}
                                                className="mt-0.5 h-4 w-4 shrink-0 rounded border-slate-300 text-[#1e3a8a] focus:ring-[#0070f3]"
                                            />
                                            <span className="text-[11px] leading-snug text-slate-600">
                                                Я ознакомился(ась) с{" "}
                                                <Link
                                                    href="/privacy"
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="font-bold text-[#0070f3] underline hover:text-[#1e3a8a]"
                                                >
                                                    Политикой конфиденциальности
                                                </Link>
                                                .
                                            </span>
                                        </label>
                                        {showCheckboxWarnings && !agreedPrivacy && (
                                            <p className="mt-1 pl-6 text-[11px] font-semibold text-amber-700">
                                                Напоминание: необходимо подтвердить ознакомление с документом.
                                            </p>
                                        )}
                                    </div>

                                    <div
                                        className={`rounded-xl p-2 transition-colors ${showCheckboxWarnings && !agreedPersonalData
                                            ? "border border-amber-300 bg-amber-50/80"
                                            : "border border-transparent"
                                            }`}
                                    >
                                        <label className="flex cursor-pointer items-start gap-2.5">
                                            <input
                                                type="checkbox"
                                                checked={agreedPersonalData}
                                                onChange={(e) => {
                                                    const checked = e.target.checked;
                                                    setAgreedPersonalData(checked);
                                                    if (checked && agreedPrivacy) {
                                                        setShowCheckboxWarnings(false);
                                                    }
                                                    setErrorText(null);
                                                }}
                                                className="mt-0.5 h-4 w-4 shrink-0 rounded border-slate-300 text-[#1e3a8a] focus:ring-[#0070f3]"
                                            />
                                            <span className="text-[11px] leading-snug text-slate-600">
                                                Я даю согласие на обработку персональных данных в соответствии с{" "}
                                                <Link
                                                    href="/personal-data"
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="font-bold text-[#0070f3] underline hover:text-[#1e3a8a]"
                                                >
                                                    Правилами обработки персональных данных
                                                </Link>
                                                .
                                            </span>
                                        </label>
                                        {showCheckboxWarnings && !agreedPersonalData && (
                                            <p className="mt-1 pl-6 text-[11px] font-semibold text-amber-700">
                                                Напоминание: отметьте согласие на обработку персональных данных.
                                            </p>
                                        )}
                                    </div>
                                </div>

                                {errorText && (
                                    <p className="rounded-xl bg-red-50 px-3.5 py-2.5 text-xs font-semibold text-red-600">
                                        {errorText}
                                    </p>
                                )}

                                <button
                                    type="submit"
                                    disabled={submitMutation.isPending}
                                    className="w-full rounded-2xl bg-[#1e3a8a] py-3.5 text-sm font-bold text-white shadow-md transition-all hover:bg-[#172554] active:scale-[0.99] disabled:opacity-60"
                                >
                                    {submitMutation.isPending ? "Отправляем..." : "Отправить"}
                                </button>
                            </form>
                        </>
                    )}
                </div>
            </div>
        </div>
    );
}
