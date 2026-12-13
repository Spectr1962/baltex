"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { api } from "~/trpc/react";

export interface CalculatorSummary {
    entityLabel: string;
    taxLabel: string;
    employees: number;
    operations: number;
    firstMonthPromoPrice: number;
    monthlyPrice: number;
}

export interface RadarSummary {
    nicheLabel: string;
    riskScore: number;
    zoneName: string;
    activeTriggersCount: number;
    totalParamsCount: number;
    details: string[];
    recommendations: string[];
}

export interface OfferSummary {
    badge: string;
    modalTitle: string;
    title: string;
    subtitle: string;
    benefits: string[];
    submitLabel: string;
}

interface ConsultationModalProps {
    isOpen: boolean;
    onClose: () => void;
    calculatorSummary?: CalculatorSummary;
    radarSummary?: RadarSummary;
    offerSummary?: OfferSummary;
    questionMode?: boolean;
}

function getRiskPillStyle(score: number): string {
    if (score < 20) return "bg-emerald-500/15 text-emerald-700 border border-emerald-500/25";
    if (score < 40) return "bg-amber-500/15 text-amber-700 border border-amber-500/25";
    if (score < 60) return "bg-orange-500/15 text-orange-700 border border-orange-500/25";
    if (score < 80) return "bg-red-500/15 text-red-700 border border-red-500/25";
    return "bg-rose-900/15 text-rose-900 border border-rose-900/30";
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

export function ConsultationModal({
    isOpen,
    onClose,
    calculatorSummary,
    radarSummary,
    offerSummary,
    questionMode = false,
}: ConsultationModalProps) {
    const [name, setName] = useState("");
    const [phoneDigits, setPhoneDigits] = useState("");
    const [email, setEmail] = useState("");
    const [questionText, setQuestionText] = useState("");
    const [agreedPrivacy, setAgreedPrivacy] = useState(false);
    const [agreedPersonalData, setAgreedPersonalData] = useState(false);
    const [showCheckboxWarnings, setShowCheckboxWarnings] = useState(false);
    const [errorText, setErrorText] = useState<string | null>(null);
    const [isSuccess, setIsSuccess] = useState(false);

    const nameInputRef = useRef<HTMLInputElement>(null);
    const phoneInputRef = useRef<HTMLInputElement>(null);
    const questionInputRef = useRef<HTMLTextAreaElement>(null);
    const consentSectionRef = useRef<HTMLDivElement>(null);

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

        const prevOverflow = document.documentElement.style.overflow;
        document.documentElement.style.overflow = "hidden";

        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === "Escape") onClose();
        };
        window.addEventListener("keydown", handleKeyDown);

        return () => {
            document.documentElement.style.overflow = prevOverflow;
            window.removeEventListener("keydown", handleKeyDown);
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

        const trimmedQuestion = questionText.trim();
        if (questionMode && trimmedQuestion.length < 5) {
            setErrorText("Напишите, пожалуйста, ваш вопрос (минимум 5 символов).");
            questionInputRef.current?.focus();
            return;
        }

        const trimmedEmail = email.trim();
        if (radarSummary) {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(trimmedEmail)) {
                setErrorText("Введите корректный Email для отправки PDF-плана защиты.");
                return;
            }
        }

        if (!agreedPrivacy || !agreedPersonalData) {
            setShowCheckboxWarnings(true);
            if (!agreedPrivacy && !agreedPersonalData) {
                setErrorText("Отметьте оба пункта согласия перед отправкой.");
            } else if (!agreedPrivacy) {
                setErrorText("Подтвердите ознакомление с Политикой конфиденциальности.");
            } else {
                setErrorText("Подтвердите согласие на обработку персональных данных.");
            }
            return;
        }

        const composedMessage = questionMode
            ? [
                "Вопрос эксперту из раздела FAQ (главная страница):",
                `• Суть вопроса: ${trimmedQuestion}`,
            ].join("\n")
            : offerSummary
                ? [
                    `Заявка по спецпредложению (${offerSummary.badge}):`,
                    `• Акция: ${offerSummary.title}`,
                    `• Условия: ${offerSummary.subtitle}`,
                    "• Включено в предложение:",
                    ...offerSummary.benefits.map((b) => `  - ${b}`),
                ].join("\n")
                : radarSummary
                    ? [
                        "Заявка из Экспресс-радара рисков 115-ФЗ (запрос PDF-плана защиты):",
                        `• Отрасль: ${radarSummary.nicheLabel}`,
                        `• Индекс риска: ${radarSummary.riskScore}% (${radarSummary.zoneName})`,
                        `• Сработало триггеров: ${radarSummary.activeTriggersCount} из ${radarSummary.totalParamsCount}`,
                        `• Email клиента для PDF: ${trimmedEmail}`,
                        "• Введённые показатели:",
                        ...radarSummary.details.map((d) => `  - ${d}`),
                        "• Сформированные рекомендации:",
                        ...radarSummary.recommendations.map((r) => `  - ${r}`),
                    ].join("\n")
                    : calculatorSummary
                        ? [
                            "Заявка из конфигуратора тарифа (скидка 30% на 1-й месяц):",
                            `• Форма бизнеса: ${calculatorSummary.entityLabel}`,
                            `• Налоговый режим: ${calculatorSummary.taxLabel}`,
                            `• Сотрудников в штате: ${calculatorSummary.employees} чел.`,
                            `• Документов в месяц: до ${calculatorSummary.operations} шт.`,
                            `• 1-й месяц (−30%): ${calculatorSummary.firstMonthPromoPrice.toLocaleString("ru-RU")} ₽`,
                            `• Со 2-го месяца: ${calculatorSummary.monthlyPrice.toLocaleString("ru-RU")} ₽ / мес`,
                        ].join("\n")
                        : "Заявка на быструю консультацию из шапки сайта";

        submitMutation.mutate({
            name: trimmedName,
            phone: `+7${phoneDigits}`,
            email: radarSummary ? trimmedEmail : "callback@baltexx.ru",
            message: composedMessage,
        });
    };

    const handleResetAndClose = () => {
        if (document.activeElement instanceof HTMLElement) {
            document.activeElement.blur();
        }
        setIsSuccess(false);
        setName("");
        setPhoneDigits("");
        setEmail("");
        setQuestionText("");
        setAgreedPrivacy(false);
        setAgreedPersonalData(false);
        setShowCheckboxWarnings(false);
        setErrorText(null);
        onClose();
    };

    return (
        <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="consultation-modal-title"
            className="fixed inset-0 z-[100] overflow-y-auto bg-slate-900/40 backdrop-blur-md"
        >
            <div
                onClick={handleResetAndClose}
                className="flex min-h-full items-center justify-center p-3 py-6 sm:p-4"
            >
                <div
                    onClick={(e) => e.stopPropagation()}
                    className="relative my-auto w-full max-w-md rounded-[32px] border border-white/85 bg-white/95 p-6 shadow-[0_24px_60px_rgba(15,23,42,0.22),inset_0_1px_0_rgba(255,255,255,1)] backdrop-blur-2xl sm:p-7"
                >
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
                                {questionMode
                                    ? "Вопрос передан эксперту!"
                                    : offerSummary
                                        ? "Спецпредложение закреплено!"
                                        : radarSummary
                                            ? "План защиты сформирован!"
                                            : calculatorSummary
                                                ? "Тариф закреплён!"
                                                : "Заявка принята!"}
                            </h3>
                            <p className="mb-6 text-sm leading-relaxed text-slate-600">
                                Спасибо, <span className="font-bold text-[#1e3a8a]">{name}</span>.
                                {questionMode ? (
                                    <>
                                        {" "}Профильный налоговый консультант изучит ваш вопрос и перезвонит по номеру{" "}
                                        <span className="font-bold text-[#1e3a8a]">{formattedPhone}</span> с готовым решением.
                                    </>
                                ) : radarSummary ? (
                                    <>
                                        {" "}Мы отправим PDF-план защиты на{" "}
                                        <span className="font-bold text-[#1e3a8a]">{email}</span>, а налоговый эксперт свяжется с вами по номеру{" "}
                                        <span className="font-bold text-[#1e3a8a]">{formattedPhone}</span>.
                                    </>
                                ) : (
                                    <>
                                        {" "}Ведущий налоговый эксперт свяжется с вами по номеру{" "}
                                        <span className="font-bold text-[#1e3a8a]">{formattedPhone}</span> в ближайшее время.
                                    </>
                                )}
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
                            <div className="mb-3.5 pr-8">
                                <span className="mb-1.5 inline-block rounded-full bg-[#0070f3]/10 px-3 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#0070f3]">
                                    {questionMode
                                        ? "Вопрос эксперту"
                                        : offerSummary
                                            ? offerSummary.badge
                                            : radarSummary
                                                ? "Комплаенс-аудит 115-ФЗ · PDF"
                                                : calculatorSummary
                                                    ? "Скидка −30% на 1-й месяц"
                                                    : "Экспресс-связь"}
                                </span>
                                <h2
                                    id="consultation-modal-title"
                                    className="mb-1 text-2xl font-black leading-none tracking-tight text-[#1e3a8a]"
                                >
                                    {questionMode
                                        ? "Задать вопрос эксперту"
                                        : offerSummary
                                            ? offerSummary.modalTitle
                                            : radarSummary
                                                ? "Получить план защиты счёта"
                                                : calculatorSummary
                                                    ? "Закрепление тарифа"
                                                    : "Запись на консультацию"}
                                </h2>
                                <p className="text-xs leading-[1.25] text-slate-500">
                                    {questionMode
                                        ? "Опишите задачу или вопрос по налогам, 1С или проверке ФНС — профильный эксперт подготовит ответ и перезвонит."
                                        : offerSummary
                                            ? "Оставьте имя и телефон — закрепим условия акции за вашей компанией и согласуем старт."
                                            : radarSummary
                                                ? "Укажите телефон и почту — направим персональный PDF-чек-лист для вашей отрасли и разберём риски."
                                                : calculatorSummary
                                                    ? "Оставьте контакты — закрепим условия расчёта и проведём бесплатный экспресс-аудит 1С."
                                                    : "Оставьте контакты — эксперт перезвонит в течение 15 минут и разберет вашу задачу."}
                                </p>
                            </div>

                            {offerSummary && !questionMode && (
                                <div className="mb-3.5 rounded-2xl border border-[#0070f3]/20 bg-slate-50/90 p-3.5 text-xs">
                                    <div className="mb-1 font-black leading-snug text-[#1e3a8a]">
                                        {offerSummary.title}
                                    </div>
                                    <div className="mb-2.5 text-[11px] leading-[1.25] text-slate-500">
                                        {offerSummary.subtitle}
                                    </div>
                                    <ul className="space-y-1 border-t border-slate-200/80 pt-2 text-[11px] text-slate-700">
                                        {offerSummary.benefits.map((item) => (
                                            <li key={item} className="flex items-start gap-1.5">
                                                <span className="font-black text-[#0070f3]">✓</span>
                                                <span className="font-semibold leading-tight">{item}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            )}

                            {radarSummary && !offerSummary && !questionMode && (
                                <div className="mb-3.5 rounded-2xl border border-slate-200/80 bg-slate-50/90 p-3.5 text-xs">
                                    <div className="mb-1 flex items-center justify-between gap-2">
                                        <span className="font-black text-[#1e3a8a]">
                                            {radarSummary.nicheLabel}
                                        </span>
                                        <span
                                            className={`rounded-full px-2.5 py-0.5 text-[11px] font-black ${getRiskPillStyle(
                                                radarSummary.riskScore
                                            )}`}
                                        >
                                            Риск {radarSummary.riskScore}%
                                        </span>
                                    </div>
                                    <div className="text-[11px] text-slate-500">
                                        {radarSummary.zoneName} · Триггеров:{" "}
                                        <strong className="text-slate-700">
                                            {radarSummary.activeTriggersCount} из {radarSummary.totalParamsCount}
                                        </strong>
                                    </div>
                                    <div className="mt-2.5 flex flex-wrap items-center gap-x-2 gap-y-1 border-t border-slate-200/70 pt-2 text-[10px] font-semibold text-slate-500">
                                        <span>• Методички ЦБ № 18-МР и ЗСК</span>
                                        <span>• Опыт в 14 банках</span>
                                        <span>• Конфиденциально (NDA)</span>
                                    </div>
                                </div>
                            )}

                            {calculatorSummary && !radarSummary && !offerSummary && !questionMode && (
                                <div className="mb-3.5 rounded-2xl border border-[#0070f3]/20 bg-slate-50/90 p-3.5 text-xs">
                                    <div className="mb-1.5 flex items-center justify-between gap-2">
                                        <span className="font-black text-[#1e3a8a]">
                                            {calculatorSummary.entityLabel} · {calculatorSummary.taxLabel}
                                        </span>
                                    </div>
                                    <div className="mb-2.5 text-[11px] text-slate-500">
                                        Штат: <strong className="text-slate-700">{calculatorSummary.employees} чел.</strong> · Документов: <strong className="text-slate-700">до {calculatorSummary.operations} / мес</strong>
                                    </div>
                                    <div className="flex items-baseline justify-between border-t border-slate-200/80 pt-2">
                                        <div>
                                            <span className="text-[11px] text-slate-500">1-й месяц: </span>
                                            <span className="text-base font-black text-[#0070f3]">
                                                {calculatorSummary.firstMonthPromoPrice.toLocaleString("ru-RU")} ₽
                                            </span>
                                        </div>
                                        <div className="text-[11px] text-slate-500">
                                            Далее:{" "}
                                            <strong className="text-slate-700">
                                                {calculatorSummary.monthlyPrice.toLocaleString("ru-RU")} ₽/мес
                                            </strong>
                                        </div>
                                    </div>
                                </div>
                            )}

                            <form onSubmit={handleSubmit} noValidate className="space-y-2.5">
                                <div>
                                    <label
                                        htmlFor="consult-name"
                                        className="mb-1 block text-xs font-bold text-[#1e3a8a]"
                                    >
                                        Ваше имя
                                    </label>
                                    <input
                                        ref={nameInputRef}
                                        id="consult-name"
                                        type="text"
                                        name="name"
                                        autoComplete="name"
                                        placeholder="Например, Александр"
                                        value={name}
                                        onChange={(e) => {
                                            setName(e.target.value);
                                            setErrorText(null);
                                        }}
                                        className="h-11 w-full rounded-2xl border border-slate-200/90 bg-slate-50/70 px-4 text-[16px] font-semibold text-[#0f172a] placeholder:font-normal placeholder:text-slate-400 transition-colors focus:border-[#0070f3] focus:bg-white focus:outline-none focus:ring-4 focus:ring-[#0070f3]/10 sm:text-sm"
                                    />
                                </div>

                                <div>
                                    <label
                                        htmlFor="consult-phone"
                                        className="mb-1 block text-xs font-bold text-[#1e3a8a]"
                                    >
                                        Телефон
                                    </label>
                                    <div className="relative">
                                        <input
                                            ref={phoneInputRef}
                                            id="consult-phone"
                                            type="tel"
                                            name="phone"
                                            autoComplete="tel"
                                            inputMode="tel"
                                            placeholder="+7 (999) 123-45-67"
                                            value={formattedPhone}
                                            onChange={handlePhoneChange}
                                            onKeyDown={handlePhoneKeyDown}
                                            className={`h-11 w-full rounded-2xl border bg-slate-50/70 px-4 pr-11 text-[16px] font-semibold tracking-wide text-[#0f172a] placeholder:font-normal placeholder:text-slate-400 transition-colors focus:bg-white focus:outline-none focus:ring-4 sm:text-sm ${isPhoneComplete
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

                                {questionMode && (
                                    <div>
                                        <label
                                            htmlFor="consult-question"
                                            className="mb-1 block text-xs font-bold text-[#1e3a8a]"
                                        >
                                            Ваш вопрос
                                        </label>
                                        <textarea
                                            ref={questionInputRef}
                                            id="consult-question"
                                            name="question"
                                            rows={3}
                                            placeholder="Например: как перейти на УСН с НДС 5% или разблокировать счёт по 115-ФЗ?"
                                            value={questionText}
                                            onChange={(e) => {
                                                setQuestionText(e.target.value);
                                                setErrorText(null);
                                            }}
                                            className="w-full resize-none rounded-2xl border border-slate-200/90 bg-slate-50/70 px-4 py-2.5 text-[16px] font-medium leading-snug text-[#0f172a] placeholder:font-normal placeholder:text-slate-400 transition-colors focus:border-[#0070f3] focus:bg-white focus:outline-none focus:ring-4 focus:ring-[#0070f3]/10 sm:text-sm"
                                        />
                                    </div>
                                )}

                                {radarSummary && !questionMode && (
                                    <div>
                                        <label
                                            htmlFor="consult-email"
                                            className="mb-1 block text-xs font-bold text-[#1e3a8a]"
                                        >
                                            Email для отправки PDF-плана защиты
                                        </label>
                                        <input
                                            id="consult-email"
                                            type="email"
                                            name="email"
                                            autoComplete="email"
                                            placeholder="name@company.ru"
                                            value={email}
                                            onChange={(e) => {
                                                setEmail(e.target.value);
                                                setErrorText(null);
                                            }}
                                            className="h-11 w-full rounded-2xl border border-slate-200/90 bg-slate-50/70 px-4 text-[16px] font-semibold text-[#0f172a] placeholder:font-normal placeholder:text-slate-400 transition-colors focus:border-[#0070f3] focus:bg-white focus:outline-none focus:ring-4 focus:ring-[#0070f3]/10 sm:text-sm"
                                        />
                                    </div>
                                )}

                                <div ref={consentSectionRef} className="space-y-1 pt-0.5">
                                    <div
                                        className={`rounded-xl px-2 py-1 transition-colors ${showCheckboxWarnings && !agreedPrivacy
                                                ? "border border-amber-300 bg-amber-50/80"
                                                : "border border-transparent"
                                            }`}
                                    >
                                        <label className="flex cursor-pointer items-start gap-2">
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
                                            <p className="mt-0.5 pl-6 text-[10px] font-semibold text-amber-700">
                                                Подтвердите ознакомление с документом.
                                            </p>
                                        )}
                                    </div>

                                    <div
                                        className={`rounded-xl px-2 py-1 transition-colors ${showCheckboxWarnings && !agreedPersonalData
                                                ? "border border-amber-300 bg-amber-50/80"
                                                : "border border-transparent"
                                            }`}
                                    >
                                        <label className="flex cursor-pointer items-start gap-2">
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
                                                Я даю согласие на обработку персональных данных согласно{" "}
                                                <Link
                                                    href="/personal-data"
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="font-bold text-[#0070f3] underline hover:text-[#1e3a8a]"
                                                >
                                                    Правилам обработки персональных данных
                                                </Link>
                                                .
                                            </span>
                                        </label>
                                        {showCheckboxWarnings && !agreedPersonalData && (
                                            <p className="mt-0.5 pl-6 text-[10px] font-semibold text-amber-700">
                                                Отметьте согласие на обработку персональных данных.
                                            </p>
                                        )}
                                    </div>
                                </div>

                                {errorText && (
                                    <p className="rounded-xl bg-red-50 px-3 py-2 text-xs font-semibold text-red-600">
                                        {errorText}
                                    </p>
                                )}

                                <button
                                    type="submit"
                                    disabled={submitMutation.isPending}
                                    className="w-full rounded-2xl bg-[#1e3a8a] py-3.5 text-sm font-bold text-white shadow-md transition-all hover:bg-[#172554] active:scale-[0.99] disabled:opacity-60"
                                >
                                    {submitMutation.isPending
                                        ? "Отправляем..."
                                        : questionMode
                                            ? "Отправить вопрос"
                                            : offerSummary
                                                ? offerSummary.submitLabel
                                                : radarSummary
                                                    ? "Получить PDF-план защиты"
                                                    : calculatorSummary
                                                        ? "Закрепить тариф со скидкой 30%"
                                                        : "Отправить"}
                                </button>
                            </form>
                        </>
                    )}
                </div>
            </div>
        </div>
    );
}

