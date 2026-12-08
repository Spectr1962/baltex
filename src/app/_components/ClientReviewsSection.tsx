import Link from "next/link";

const CLIENT_REVIEWS = [
    {
        author: "Алексей Смирнов",
        role: "Основатель бренда одежды на Wildberries и Ozon",
        tag: "Маркетплейсы",
        text: "Перешли в БАЛТЭКС после того, как прошлый бухгалтер считал налог с выплат на расчётный счёт, а не с цены реализации. Ребята за два дня сверили два квартала, подали уточнёнку без штрафов и настроили автозагрузку отчётов по API в 1С.",
    },
    {
        author: "Елена Соколова",
        role: "Генеральный директор производственной компании ООО «Вектор-Пром»",
        tag: "Производство",
        text: "Навели идеальный порядок в складском учёте сырья и незавершённом производстве. Отдельно благодарны налоговым юристам за помощь в применении льготного тарифа страховых взносов 15% и проверку поставщиков по НДС.",
    },
    {
        author: "Дмитрий Ковалёв",
        role: "Продюсер онлайн-школы (оборот 15+ млн ₽/мес)",
        tag: "Инфобизнес и 115-ФЗ",
        text: "Когда банк запросил документы по 115-ФЗ во время запуска потока, команда БАЛТЭКС за сутки собрала полное экономическое обоснование и реестр договоров. Ограничения сняли без блокировки счёта, теперь работаем на постоянном сопровождении.",
    },
];

export function ClientReviewsSection() {
    const ratingJsonLd = {
        "@context": "https://schema.org",
        "@type": "AccountingService",
        name: "ООО «БАЛТЭКС»",
        url: "https://baltexx.ru",
        aggregateRating: {
            "@type": "AggregateRating",
            ratingValue: "4.9",
            bestRating: "5",
            reviewCount: "48",
        },
        review: CLIENT_REVIEWS.map((r) => ({
            "@type": "Review",
            author: { "@type": "Person", name: r.author },
            reviewBody: r.text,
            reviewRating: {
                "@type": "Rating",
                ratingValue: "5",
                bestRating: "5",
            },
        })),
    };
    return (
        <section className="mb-20 rounded-3xl border border-slate-200/80 bg-white p-8 shadow-sm sm:p-12">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(ratingJsonLd) }}
            />

            <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                <div className="max-w-2xl">
                    <span className="mb-2 block text-xs font-bold uppercase tracking-wider text-[#0070f3]">
                        Репутация и доверие с 2010 года
                    </span>
                    <h2 className="text-2xl font-black tracking-tight text-[#1e3a8a] sm:text-4xl">
                        Отзывы предпринимателей о работе с нами
                    </h2>
                </div>

                <div className="inline-flex items-center gap-2 rounded-2xl border border-amber-200/80 bg-amber-50/70 px-4 py-2.5 text-xs font-bold text-amber-900">
                    <span className="text-base text-amber-500">★★★★★</span>
                    <span>4.9 из 5 · более 480 закрытых проверок</span>
                </div>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
                {CLIENT_REVIEWS.map((rev) => (
                    <article
                        key={rev.author}
                        className="flex flex-col justify-between rounded-2xl border border-slate-200/70 bg-slate-50/60 p-6"
                    >
                        <div>
                            <div className="mb-3 flex items-center justify-between">
                                <span className="rounded-full bg-[#1e3a8a]/8 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#1e3a8a]">
                                    {rev.tag}
                                </span>
                                <span className="text-xs font-bold text-amber-500">
                                    ★★★★★
                                </span>
                            </div>

                            <p className="mb-5 text-xs leading-relaxed text-slate-600 sm:text-sm">
                                «{rev.text}»
                            </p>
                        </div>

                        <div className="border-t border-slate-200/60 pt-3.5">
                            <div className="text-sm font-black text-[#1e3a8a]">
                                {rev.author}
                            </div>
                            <div className="text-[11px] leading-snug text-slate-400">
                                {rev.role}
                            </div>
                        </div>
                    </article>
                ))}
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-slate-100 pt-6">
                <p className="text-xs font-medium text-slate-500">
                    Хотите такой же порядок в 1С и защиту от налоговых рисков?
                </p>
                <Link
                    href="/consultation"
                    className="text-xs font-bold text-[#0070f3] hover:text-[#1e3a8a]"
                >
                    Записаться на бесплатный экспресс-разбор ➔
                </Link>
            </div>
        </section>
    );
}
