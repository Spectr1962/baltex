import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
    title: "Блог и аналитика по налогам и учету",
    description:
        "Практические гайды по защите активов, учету маркетплейсов и легальной оптимизации налогов для собственников бизнеса.",
};

const ARTICLES = [
    {
        slug: "kompensacii-marketplejsov",
        category: "Маркетплейсы",
        date: "05.10.2026",
        title: "Как учитывать компенсации маркетплейсов за утерянный и сгоревший товар",
        excerpt:
            "Разбираем правила налогообложения выплат от Ozon и Wildberries в 1С. Как не попасть на скрытые доначисления УСН.",
        readTime: "6 мин",
        featured: true,
    },
    {
        slug: "nalogovaya-amnistiya-droblenie",
        category: "Налоговые риски",
        date: "28.09.2026",
        title: "Налоговая амнистия: как онлайн-школе уйти от рисков дробления",
        excerpt:
            "Критерии взаимозависимости родственных ИП. Как легально разделить доходы и зоны ответственности между продюсером и экспертом.",
        readTime: "8 мин",
        featured: false,
    },
];

export default function BlogPage() {
    const [featuredArticle, ...otherArticles] = ARTICLES;

    return (
        <div className="min-h-screen bg-slate-50/60 text-[#1e3a8a]">
            <div className="container mx-auto max-w-6xl px-6 py-20">
                {/* Заголовок страницы */}
                <div className="mb-16 max-w-3xl">
                    <span className="mb-4 inline-block rounded-full border border-[#1e3a8a]/15 bg-[#1e3a8a]/5 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-[#1e3a8a]">
                        База знаний Baltex
                    </span>
                    <h1 className="mb-5 text-4xl font-black leading-[1.1] tracking-tight text-[#1e3a8a] sm:text-5xl">
                        Аналитика, налоги и право
                    </h1>
                    <p className="text-lg leading-relaxed text-slate-600">
                        Пишем просто о сложных изменениях в законодательстве. Практические гайды по защите активов и легальной оптимизации налогов для собственников бизнеса.
                    </p>
                </div>

                {/* Главная статья */}
                {featuredArticle && (
                    <Link
                        href={`/blog/${featuredArticle.slug}`}
                        className="group mb-12 grid grid-cols-1 overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-sm transition-all hover:shadow-md lg:grid-cols-12"
                    >
                        <div className="flex min-h-[240px] items-center justify-center bg-gradient-to-br from-slate-100 to-blue-50 p-8 lg:col-span-5">
                            <span className="text-2xl font-black tracking-widest text-[#1e3a8a]/25">
                                BALTEX INSIGHTS
                            </span>
                        </div>
                        <div className="flex flex-col justify-between p-8 sm:p-10 lg:col-span-7">
                            <div>
                                <div className="mb-4 flex items-center gap-3 text-xs font-bold uppercase tracking-wider text-[#0070f3]">
                                    <span>{featuredArticle.category}</span>
                                    <span className="text-slate-300">•</span>
                                    <span className="text-slate-500">{featuredArticle.date}</span>
                                </div>
                                <h2 className="mb-4 text-2xl font-black leading-snug text-[#1e3a8a] transition-colors group-hover:text-[#0070f3] sm:text-3xl">
                                    {featuredArticle.title}
                                </h2>
                                <p className="mb-6 text-sm leading-relaxed text-slate-600 sm:text-base">
                                    {featuredArticle.excerpt}
                                </p>
                            </div>
                            <div className="flex items-center justify-between text-xs font-bold text-[#1e3a8a]">
                                <span>Читать разбор ➔</span>
                                <span className="text-slate-400">Время чтения: {featuredArticle.readTime}</span>
                            </div>
                        </div>
                    </Link>
                )}

                {/* Остальные статьи */}
                <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
                    {otherArticles.map((article) => (
                        <Link
                            key={article.slug}
                            href={`/blog/${article.slug}`}
                            className="group flex flex-col justify-between rounded-3xl border border-slate-200/80 bg-white p-8 shadow-sm transition-all hover:shadow-md"
                        >
                            <div>
                                <div className="mb-4 flex items-center gap-3 text-xs font-bold uppercase tracking-wider text-[#0070f3]">
                                    <span>{article.category}</span>
                                    <span className="text-slate-300">•</span>
                                    <span className="text-slate-500">{article.date}</span>
                                </div>
                                <h3 className="mb-3 text-xl font-black leading-snug text-[#1e3a8a] transition-colors group-hover:text-[#0070f3]">
                                    {article.title}
                                </h3>
                                <p className="mb-6 text-sm leading-relaxed text-slate-600">
                                    {article.excerpt}
                                </p>
                            </div>
                            <div className="flex items-center justify-between border-t border-slate-100 pt-4 text-xs font-bold text-[#1e3a8a]">
                                <span>Читать статью ➔</span>
                                <span className="text-slate-400">{article.readTime}</span>
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
        </div>
    );
}
