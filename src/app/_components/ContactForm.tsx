"use client";

import { useState } from "react";
import { api } from "~/trpc/react";

export function ContactForm() {
    const [name, setName] = useState("");
    const [phone, setPhone] = useState("");
    const [email, setEmail] = useState("");
    const [company, setCompany] = useState("");
    const [message, setMessage] = useState("");
    const [statusMessage, setStatusMessage] = useState<{
        type: "success" | "error";
        text: string;
    } | null>(null);

    const submitMutation = api.services.submitContactForm.useMutation({
        onSuccess: (data) => {
            setStatusMessage({ type: "success", text: data.message });
            setName("");
            setPhone("");
            setEmail("");
            setCompany("");
            setMessage("");
        },
        onError: (error) => {
            const firstIssue = error.data?.zodError?.fieldErrors
                ? Object.values(error.data.zodError.fieldErrors).flat()[0]
                : null;
            setStatusMessage({
                type: "error",
                text: firstIssue ?? "Проверьте правильность заполнения полей формы.",
            });
        },
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setStatusMessage(null);
        submitMutation.mutate({
            name,
            phone,
            email,
            company: company.trim() || undefined,
            message,
        });
    };

    return (
        <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm sm:p-10">
            <div className="mb-8">
                <span className="mb-3 inline-block rounded-full bg-[#1e3a8a]/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#1e3a8a]">
                    Обратная связь
                </span>
                <h3 className="mb-2 text-2xl font-black tracking-tight text-[#1e3a8a] sm:text-3xl">
                    Начать сотрудничество
                </h3>
                <p className="text-sm text-slate-600">
                    Заполните экспресс-бриф, и ведущий специалист свяжется с вами в течение 15 минут.
                </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                        <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#1e3a8a]">
                            Ваше имя *
                        </label>
                        <input
                            type="text"
                            required
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="Иван Петров"
                            className="w-full rounded-xl border border-slate-300 bg-slate-50/50 px-4 py-3 text-sm text-[#0f172a] placeholder:text-slate-400 focus:border-[#1e3a8a] focus:bg-white focus:outline-none"
                        />
                    </div>

                    <div>
                        <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#1e3a8a]">
                            Телефон *
                        </label>
                        <input
                            type="tel"
                            required
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                            placeholder="+7 (999) 123-45-67"
                            className="w-full rounded-xl border border-slate-300 bg-slate-50/50 px-4 py-3 text-sm text-[#0f172a] placeholder:text-slate-400 focus:border-[#1e3a8a] focus:bg-white focus:outline-none"
                        />
                    </div>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                        <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#1e3a8a]">
                            Email для связи *
                        </label>
                        <input
                            type="email"
                            required
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="name@company.ru"
                            className="w-full rounded-xl border border-slate-300 bg-slate-50/50 px-4 py-3 text-sm text-[#0f172a] placeholder:text-slate-400 focus:border-[#1e3a8a] focus:bg-white focus:outline-none"
                        />
                    </div>

                    <div>
                        <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#1e3a8a]">
                            Компания / Ниша бизнеса
                        </label>
                        <input
                            type="text"
                            value={company}
                            onChange={(e) => setCompany(e.target.value)}
                            placeholder="ООО «Вектор» / Маркетплейсы"
                            className="w-full rounded-xl border border-slate-300 bg-slate-50/50 px-4 py-3 text-sm text-[#0f172a] placeholder:text-slate-400 focus:border-[#1e3a8a] focus:bg-white focus:outline-none"
                        />
                    </div>
                </div>

                <div>
                    <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#1e3a8a]">
                        Детали задачи или текущие проблемы с учетом *
                    </label>
                    <textarea
                        required
                        rows={4}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Опишите систему налогообложения, количество операций или вопрос..."
                        className="w-full rounded-xl border border-slate-300 bg-slate-50/50 px-4 py-3 text-sm text-[#0f172a] placeholder:text-slate-400 focus:border-[#1e3a8a] focus:bg-white focus:outline-none"
                    />
                </div>

                {statusMessage && (
                    <div
                        className={`rounded-xl border p-4 text-sm font-medium ${statusMessage.type === "success"
                                ? "border-emerald-200 bg-emerald-50 text-emerald-800"
                                : "border-red-200 bg-red-50 text-red-700"
                            }`}
                    >
                        {statusMessage.text}
                    </div>
                )}

                <button
                    type="submit"
                    disabled={submitMutation.isPending}
                    className="w-full rounded-xl bg-[#1e3a8a] py-4 text-sm font-bold text-white shadow-lg shadow-[#1e3a8a]/20 transition-all hover:bg-[#172554] disabled:cursor-not-allowed disabled:opacity-60"
                >
                    {submitMutation.isPending ? "Отправка заявки..." : "Отправить бриф эксперту"}
                </button>
            </form>
        </div>
    );
}
