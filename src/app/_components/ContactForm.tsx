"use client";

import { useState, useRef } from "react";
import Link from "next/link";
import { api } from "~/trpc/react";
import { reachYmGoal } from "./YandexMetrika";

const QUICK_TOPICS = [
    "Бухгалтерия под ключ",
    "Защита счёта / 115-ФЗ",
    "Аудит 1С и переезд",
    "Налоги, УСН и НДС",
];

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

export function ContactForm() {
    const [selectedTopic, setSelectedTopic] = useState<string>(QUICK_TOPICS[0]!);
    const [name, setName] = useState("");
    const [phoneDigits, setPhoneDigits] = useState("");
    const [email, setEmail] = useState("");
    const [company, setCompany] = useState("");
    const [message, setMessage] = useState("");
    const [agreedPrivacy, setAgreedPrivacy] = useState(false);
    const [agreedPersonalData, setAgreedPersonalData] = useState(false);
    const [showCheckboxWarnings, setShowCheckboxWarnings] = useState(false);
    const [errorText, setErrorText] = useState<string | null>(null);
    const [isSuccess, setIsSuccess] = useState(false);

    const nameInputRef = useRef<HTMLInputElement>(null);
    const phoneInputRef = useRef<HTMLInputElement>(null);
    const submitMutation = api.services.submitContactForm.useMutation({
        onSuccess: () => {
            reachYmGoal("footer_contact_submit", { topic: selectedTopic });
            setIsSuccess(true);
            setErrorText(null);
            setShowCheckboxWarnings(false);
        },
        onError: (error) => {
            const firstIssue = error.data?.zodError?.fieldErrors
                ? Object.values(error.data.zodError.fieldErrors).flat()[0]
                : null;
            setErrorText(
                firstIssue ??
                error.message ??
                "Не удалось отправить заявку. Проверьте заполнение полей."
            );
        },
    });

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

        const trimmedEmail = email.trim();
        if (trimmedEmail.length > 0) {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(trimmedEmail)) {
                setErrorText("Укажите корректный Email или оставьте поле пустым.");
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

        const composedMessage = [
            "Заявка из блока «Обратная связь» (нижняя форма):",
            `• Направление: ${selectedTopic}`,
            company.trim() ? `• Компания / Ниша: ${company.trim()}` : null,
            message.trim()
                ? `• Комментарий клиента: ${message.trim()}`
                : "• Комментарий: без дополнительного описания (запрос звонка)",
        ]
            .filter(Boolean)
            .join("\n");

        submitMutation.mutate({
            name: trimmedName,
            phone: `+7${phoneDigits}`,
            email: trimmedEmail || "callback@baltexx.ru",
            company: company.trim() || undefined,
            message: composedMessage,
        });
    };

    const handleNewRequest = () => {
        setIsSuccess(false);
        setName("");
        setPhoneDigits("");
        setEmail("");
        setCompany("");
        setMessage("");
        setAgreedPrivacy(false);
        setAgreedPersonalData(false);
        setShowCheckboxWarnings(false);
        setErrorText(null);
    };
    return (
        <div className="relative lg:overflow-hidden lg:rounded-[32px] lg:border lg:border-white/95 lg:bg-white/80 lg:p-4 lg:shadow-[0_20px_50px_rgba(30,58,138,0.08),inset_0_1px_0_rgba(255,255,255,1)] lg:backdrop-blur-2xl">
            <div className="grid grid-cols-1 items-stretch gap-5 lg:grid-cols-12 lg:gap-6">
                {/* Левая часть (5/12): Градиентная карточка ценности */}
                <div className="relative flex flex-col justify-between overflow-hidden rounded-[28px] bg-gradient-to-br from-[#1e3a8a] via-[#1d4ed8] to-[#0070f3] p-5 text-white shadow-[0_14px_34px_rgba(30,58,138,0.2)] sm:p-7 lg:col-span-5">
                    <div
                        aria-hidden="true"
                        className="pointer-events-none absolute -top-16 -right-16 h-48 w-48 rounded-full bg-white/15 blur-2xl"
                    />

                    <div>
                        <span className="mb-3 inline-block rounded-full border border-white/25 bg-white/15 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white">
                            Старт за 1 день · Без рисков
                        </span>

                        <h3 className="mb-2.5 text-2xl font-black leading-[1.12] tracking-tight text-white sm:text-3xl">
                            Обсудим ваш учёт и подготовим расчёт
                        </h3>

                        <p className="mb-5 text-xs leading-[1.35] text-blue-100/95 sm:mb-6 sm:text-sm">
                            Оставьте заявку — профильный налоговый эксперт перезвонит в течение 15 минут и разберёт вашу задачу.
                        </p>

                        <div className="space-y-2.5 text-xs">
                            <div className="flex items-start gap-3 rounded-2xl bg-white/10 p-3 backdrop-blur-xs">
                                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white text-xs font-black text-[#1e3a8a]">
                                    1
                                </span>
                                <div>
                                    <div className="font-black leading-tight text-white">
                                        Бесплатный экспресс-аудит 1С
                                    </div>
                                    <div className="mt-0.5 leading-[1.25] text-blue-100/90">
                                        Проверим сальдо ЕНС и выявим налоговые риски до подписания договора.
                                    </div>
                                </div>
                            </div>

                            <div className="flex items-start gap-3 rounded-2xl bg-white/10 p-3 backdrop-blur-xs">
                                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white text-xs font-black text-[#1e3a8a]">
                                    2
                                </span>
                                <div>
                                    <div className="font-black leading-tight text-white">
                                        Фиксация скидки −30% на 1-й месяц
                                    </div>
                                    <div className="mt-0.5 leading-[1.25] text-blue-100/90">
                                        Подберём прозрачный тариф без скрытых доплат за отчётность.
                                    </div>
                                </div>
                            </div>

                            <div className="flex items-start gap-3 rounded-2xl bg-white/10 p-3 backdrop-blur-xs">
                                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white text-xs font-black text-[#1e3a8a]">
                                    3
                                </span>
                                <div>
                                    <div className="font-black leading-tight text-white">
                                        100% финансовая гарантия в договоре
                                    </div>
                                    <div className="mt-0.5 leading-[1.25] text-blue-100/90">
                                        Компенсируем любые штрафы и пени по нашей вине за счёт страховки.
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="mt-5 border-t border-white/15 pt-3.5 text-[11px] font-semibold text-blue-100/90 sm:mt-6 sm:pt-4">
                        Конфиденциально (NDA) · Работаем с ИП и ООО по всей России
                    </div>
                </div>
                {/* Правая часть (7/12): Форма заявки на всю ширину контейнера на мобильных */}
                <div className="flex flex-col justify-center rounded-[28px] border border-white/95 bg-white/95 p-4 shadow-[0_14px_36px_rgba(30,58,138,0.06)] sm:p-7 lg:col-span-7 lg:rounded-[26px] lg:border-0 lg:shadow-none">
                    {isSuccess ? (
                        <div className="py-10 text-center">
                            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
                                <svg className="h-7 w-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                                </svg>
                            </div>
                            <h4 className="mb-2 text-2xl font-black tracking-tight text-[#1e3a8a]">
                                Заявка успешно отправлена!
                            </h4>
                            <p className="mx-auto mb-6 max-w-md text-sm leading-relaxed text-slate-600">
                                Спасибо, <span className="font-bold text-[#1e3a8a]">{name}</span>. Ведущий специалист по направлению{" "}
                                <span className="font-bold text-[#1e3a8a]">«{selectedTopic}»</span> свяжется с вами по номеру{" "}
                                <span className="font-bold text-[#1e3a8a]">{formattedPhone}</span> в течение 15 минут.
                            </p>
                            <button
                                type="button"
                                onClick={handleNewRequest}
                                className="inline-flex h-11 items-center justify-center rounded-full bg-[#1e3a8a] px-7 text-xs font-bold text-white shadow-sm transition-all hover:bg-[#0070f3]"
                            >
                                Отправить ещё одну заявку
                            </button>
                        </div>
                    ) : (
                        <form onSubmit={handleSubmit} noValidate className="space-y-3.5">
                            <div>
                                <div className="mb-2 text-xs font-bold text-[#1e3a8a]">
                                    Выберите интересующее направление:
                                </div>
                                <div className="flex flex-wrap gap-1.5">
                                    {QUICK_TOPICS.map((topic) => {
                                        const active = selectedTopic === topic;
                                        return (
                                            <button
                                                key={topic}
                                                type="button"
                                                onClick={() => setSelectedTopic(topic)}
                                                className={`rounded-full px-3 py-1.5 text-xs font-bold transition-all sm:px-3.5 ${active
                                                        ? "bg-[#0070f3] text-white shadow-[0_4px_12px_rgba(0,112,243,0.25)]"
                                                        : "border border-slate-200/80 bg-slate-50/80 text-slate-600 hover:border-[#0070f3]/40 hover:bg-white hover:text-[#1e3a8a]"
                                                    }`}
                                            >
                                                {topic}
                                            </button>
                                        );
                                    })}
                                </div>
                            </div>
                            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                                <div>
                                    <label
                                        htmlFor="footer-contact-name"
                                        className="mb-1 block text-xs font-bold text-[#1e3a8a]"
                                    >
                                        Ваше имя *
                                    </label>
                                    <input
                                        ref={nameInputRef}
                                        id="footer-contact-name"
                                        type="text"
                                        name="name"
                                        autoComplete="name"
                                        value={name}
                                        onChange={(e) => {
                                            setName(e.target.value);
                                            setErrorText(null);
                                        }}
                                        placeholder="Например, Александр"
                                        className="h-11 w-full rounded-2xl border border-slate-200/90 bg-slate-50/70 px-4 text-[16px] font-semibold text-[#0f172a] placeholder:font-normal placeholder:text-slate-400 transition-colors focus:border-[#0070f3] focus:bg-white focus:outline-none focus:ring-4 focus:ring-[#0070f3]/10 sm:text-sm"
                                    />
                                </div>

                                <div>
                                    <label
                                        htmlFor="footer-contact-phone"
                                        className="mb-1 block text-xs font-bold text-[#1e3a8a]"
                                    >
                                        Телефон *
                                    </label>
                                    <div className="relative">
                                        <input
                                            ref={phoneInputRef}
                                            id="footer-contact-phone"
                                            type="tel"
                                            name="phone"
                                            autoComplete="tel"
                                            inputMode="tel"
                                            value={formattedPhone}
                                            onChange={handlePhoneChange}
                                            onKeyDown={handlePhoneKeyDown}
                                            placeholder="+7 (999) 123-45-67"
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
                            </div>
                            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                                <div>
                                    <label
                                        htmlFor="footer-contact-company"
                                        className="mb-1 block text-xs font-bold text-[#1e3a8a]"
                                    >
                                        Компания или ИНН{" "}
                                        <span className="font-normal text-slate-400">(необязательно)</span>
                                    </label>
                                    <input
                                        id="footer-contact-company"
                                        type="text"
                                        name="company"
                                        value={company}
                                        onChange={(e) => setCompany(e.target.value)}
                                        placeholder="ООО «Вектор» или ИНН"
                                        className="h-11 w-full rounded-2xl border border-slate-200/90 bg-slate-50/70 px-4 text-[16px] font-medium text-[#0f172a] placeholder:font-normal placeholder:text-slate-400 transition-colors focus:border-[#0070f3] focus:bg-white focus:outline-none focus:ring-4 focus:ring-[#0070f3]/10 sm:text-sm"
                                    />
                                </div>

                                <div>
                                    <label
                                        htmlFor="footer-contact-email"
                                        className="mb-1 block text-xs font-bold text-[#1e3a8a]"
                                    >
                                        Email для КП{" "}
                                        <span className="font-normal text-slate-400">(необязательно)</span>
                                    </label>
                                    <input
                                        id="footer-contact-email"
                                        type="email"
                                        name="email"
                                        autoComplete="email"
                                        value={email}
                                        onChange={(e) => {
                                            setEmail(e.target.value);
                                            setErrorText(null);
                                        }}
                                        placeholder="name@company.ru"
                                        className="h-11 w-full rounded-2xl border border-slate-200/90 bg-slate-50/70 px-4 text-[16px] font-medium text-[#0f172a] placeholder:font-normal placeholder:text-slate-400 transition-colors focus:border-[#0070f3] focus:bg-white focus:outline-none focus:ring-4 focus:ring-[#0070f3]/10 sm:text-sm"
                                    />
                                </div>
                            </div>

                            <div>
                                <label
                                    htmlFor="footer-contact-message"
                                    className="mb-1 block text-xs font-bold text-[#1e3a8a]"
                                >
                                    Кратко о задаче{" "}
                                    <span className="font-normal text-slate-400">(необязательно)</span>
                                </label>
                                <textarea
                                    id="footer-contact-message"
                                    name="message"
                                    rows={3}
                                    value={message}
                                    onChange={(e) => setMessage(e.target.value)}
                                    placeholder="Например: ИП на УСН, маркетплейсы, нужен аудит 1С..."
                                    className="w-full resize-none rounded-2xl border border-slate-200/90 bg-slate-50/70 px-4 py-3 text-[16px] font-medium leading-[1.3] text-[#0f172a] placeholder:font-normal placeholder:text-slate-400 transition-colors focus:border-[#0070f3] focus:bg-white focus:outline-none focus:ring-4 focus:ring-[#0070f3]/10 sm:text-sm"
                                />
                            </div>
                            <div className="space-y-1 pt-0.5">
                                <div
                                    className={`rounded-xl px-1.5 py-1 transition-colors ${showCheckboxWarnings && !agreedPrivacy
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
                                    className={`rounded-xl px-1.5 py-1 transition-colors ${showCheckboxWarnings && !agreedPersonalData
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
                                className="inline-flex h-12 w-full items-center justify-center rounded-full bg-[#1e3a8a] px-6 text-sm font-bold text-white shadow-[0_10px_24px_rgba(30,58,138,0.22)] transition-all hover:bg-[#0070f3] active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-60"
                            >
                                {submitMutation.isPending
                                    ? "Отправляем заявку..."
                                    : "Обсудить задачу с экспертом"}
                            </button>
                        </form>
                    )}
                </div>
            </div>
        </div>
    );
}
