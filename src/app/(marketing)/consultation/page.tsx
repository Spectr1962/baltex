import type { Metadata } from "next";
import { ContactForm } from "~/app/_components/ContactForm";

export const metadata: Metadata = {
    title: "Экспертная консультация по налогам и учету",
    description:
        "Индивидуальный разбор вашей бухгалтерии, налоговых рисков, лимитов УСН и маркетплейсов от ведущих специалистов Baltex.",
};

const CONSULTATION_TOPICS = [
    {
        title: "Экспресс-аудит налогов и УСН / НДС",
        desc: "Проверим корректность расчета налоговой базы, риски превышения лимитов и дробления бизнеса до претензий ФНС.",
    },
    {
        title: "Разбор учета на маркетплейсах",
        desc: "Сверим отчеты Ozon, WB и Яндекс Маркет с 1С, поможем отделить живые деньги от виртуальной прибыли.",
    },
    {
        title: "Финансовая модель и безопасность",
        desc: "Оценим договорную схему с подрядчиками, самозанятыми и защитим расчетные счета от блокировок по 115-ФЗ.",
    },
];

export default function ConsultationPage() {
    return (
        <div className="min-h-screen bg-slate-50 text-[#0f172a] py-16 sm:py-20">
            <div className="container mx-auto max-w-6xl px-6">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
                    {/* Левая часть: описание консультации */}
                    <div className="lg:col-span-6 space-y-8">
                        <div>
                            <span className="inline-block rounded-full border border-[#1e3a8a]/20 bg-[#1e3a8a]/5 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-[#1e3a8a] mb-4">
                                Индивидуальный разбор
                            </span>
                            <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-[#0f172a] leading-[1.12] mb-5">
                                Консультация налогового и финансового эксперта
                            </h1>
                            <p className="text-base sm:text-lg text-slate-600 leading-relaxed">
                                Оставьте заявку на персональную консультацию: мы изучим вводные вашей компании, выявим скрытые риски и предложим пошаговый план решения задачи.
                            </p>
                        </div>

                        <div className="space-y-4">
                            {CONSULTATION_TOPICS.map((item) => (
                                <div
                                    key={item.title}
                                    className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
                                >
                                    <h2 className="text-base font-bold text-[#1e3a8a] mb-1.5">
                                        {item.title}
                                    </h2>
                                    <p className="text-sm text-slate-600 leading-relaxed">
                                        {item.desc}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Правая часть: форма записи на консультацию */}
                    <div className="lg:col-span-6">
                        <ContactForm />
                    </div>
                </div>
            </div>
        </div>
    );
}
