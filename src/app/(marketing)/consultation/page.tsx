import type { Metadata } from "next";
import { ContactForm } from "~/app/_components/ContactForm";

export const metadata: Metadata = {
    title: "Бесплатная консультация эксперта",
    description:
        "Запишитесь на экспресс-разбор вашей бухгалтерии и налоговой модели. Проанализируем риски по УСН, НДС и 115-ФЗ за 30 минут.",
};

const CONSULTATION_STEPS = [
    {
        step: "01",
        title: "Экспресс-аудит ситуации",
        desc: "Разбираем вашу текущую схему работы, обороты, систему налогообложения и точки возможных рисков.",
    },
    {
        step: "02",
        title: "Поиск точек экономии",
        desc: "Проверяем возможность применения пониженных ставок, льгот по страховым взносам и безопасной оптимизации.",
    },
    {
        step: "03",
        title: "Пошаговый план действий",
        desc: "Вы получаете понятную дорожную карту: что исправить в первую очередь и сколько будет стоить сопровождение.",
    },
];

export default function ConsultationPage() {
    return (
        <div className="min-h-screen bg-slate-50/60 text-[#1e3a8a]">
            <div className="container mx-auto max-w-6xl px-6 pt-4 pb-16 sm:pt-6 sm:pb-20">
                <div className="mx-auto mb-14 max-w-3xl text-center">
                    <span className="mb-4 inline-block rounded-full border border-[#1e3a8a]/15 bg-[#1e3a8a]/5 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-[#1e3a8a]">
                        Персональный разбор
                    </span>
                    <h1 className="mb-5 text-3xl font-black leading-[1.1] tracking-tight text-[#1e3a8a] sm:text-5xl">
                        Экспресс-разбор вашей задачи
                    </h1>
                    <p className="text-base leading-relaxed text-slate-600 sm:text-lg">
                        Оставьте заявку на 30-минутную онлайн-встречу с ведущим налоговым консультантом Baltex. Разберем ваши вопросы без сложных терминов и навязывания лишних услуг.
                    </p>
                </div>

                <div className="mb-16 grid grid-cols-1 gap-6 md:grid-cols-3">
                    {CONSULTATION_STEPS.map((item) => (
                        <div
                            key={item.step}
                            className="rounded-3xl border border-slate-200/80 bg-white p-7 shadow-sm"
                        >
                            <span className="mb-4 inline-block rounded-xl bg-[#1e3a8a]/10 px-3 py-1 text-xs font-black text-[#1e3a8a]">
                                Шаг {item.step}
                            </span>
                            <h2 className="mb-2 text-lg font-black text-[#1e3a8a]">
                                {item.title}
                            </h2>
                            <p className="text-sm leading-relaxed text-slate-600">
                                {item.desc}
                            </p>
                        </div>
                    ))}
                </div>

                <div className="mx-auto max-w-3xl">
                    <ContactForm />
                </div>
            </div>
        </div>
    );
}
