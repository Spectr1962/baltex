import type { Metadata } from "next";
import Link from "next/link";
import { api, HydrateClient } from "~/trpc/server";
import {
  GlobalSiteSearch,
  type GlobalSearchEntry,
} from "~/app/_components/GlobalSiteSearch";
import { ContactForm } from "~/app/_components/ContactForm";
import {
  buildUnifiedServicesList,
} from "./(marketing)/services/_data/service-tasks";
import { EDITORIAL_POSTS } from "./(marketing)/blog/_data/blog-posts";
import { ServicePriceCalculator } from "~/app/_components/ServicePriceCalculator";
import { ClientReviewsSection } from "~/app/_components/ClientReviewsSection";
import { TaskCardsSlider } from "~/app/_components/TaskCardsSlider";
import { IndustryCardsSlider } from "~/app/_components/IndustryCardsSlider";
import { RiskRadarWidget } from "./_components/RiskRadarWidget";

export const metadata: Metadata = {
  title: "БАЛТЭКС — Онлайн-бухгалтерия и налоговая безопасность бизнеса по всей России",
  description:
    "Бухгалтерский аутсорсинг, законная оптимизация налогов, защита счетов по 115-ФЗ, сопровождение маркетплейсов, производства, инфобизнеса и стартапов с 100% финансовой гарантией.",
};

const INDUSTRY_CARDS = [
  {
    slug: "marketplaces",
    badge: "Ozon · Wildberries · Яндекс Маркет",
    title: "Продавцам на маркетплейсах",
    desc: "Учет продаж до вычета комиссий площадок, сверка по API с 1С, контроль порогов НДС на УСН и работа с «Честным ЗНАКом».",
  },
  {
    slug: "manufacturing",
    badge: "Заводы · Фабрики · Цеха",
    title: "Производственным компаниям",
    desc: "Калькуляция себестоимости, учет сырья по ФИФО и НЗП, сменный кадровый учет со взносами 15% и защита вычетов по НДС.",
  },
  {
    slug: "infobusiness",
    badge: "Онлайн-школы · Продюсеры · Блогеры",
    title: "Инфобизнесу и онлайн-школам",
    desc: "Интеграция GetCourse и онлайн-касс, безопасное разделение потоков эксперта и продюсера, учет возвратов и комплаенс по 115-ФЗ.",
  },
  {
    slug: "startups",
    badge: "IT-проекты · SaaS · Основатели",
    title: "Стартапам и IT-компаниям",
    desc: "Финмодели, юнит-экономика (CAC, LTV), контроль Burn Rate, постановка ПО на баланс НМА, IT-льготы и отчетность для инвесторов.",
  },
];

const BUSINESS_CASES = [
  {
    niche: "Селлер на Wildberries и Ozon",
    result: "Экономия 1,4 млн ₽/год на налогах",
    desc: "Провели аудит 3 кабинетов, перевели бизнес на льготный региональный УСН, настроили автозагрузку отчетов агента и исключили переплату налога с комиссий площадки.",
  },
  {
    niche: "Онлайн-школа (оборот 18 млн ₽/мес)",
    result: "Снятие блокировки по 115-ФЗ за 2 дня",
    desc: "Подготовили экономическое обоснование для банка, разделили финансовые потоки продюсера и экспертов и перевели 24 кураторов на безопасные договоры.",
  },
  {
    niche: "Производственный цех в СПб",
    result: "Восстановление учёта за 3 квартала",
    desc: "Навели порядок в складских остатках и НЗП, провели сверку ЕНС, подали уточненные декларации без штрафов и снизили страховые взносы до 15%.",
  },
];

const HOME_FAQS = [
  {
    question: "Чем онлайн-агентство ООО «БАЛТЭКС» отличается от штатного бухгалтера?",
    answer: "Вместо одного специалиста, который может заболеть или уволиться в разгар отчетности, на вас работает команда из главного бухгалтера, специалиста по первичке и налогового юриста. При этом стоимость обслуживания до 60% ниже содержания штата, а в договоре закреплена 100% финансовая гарантия от штрафов.",
  },
  {
    question: "Как быстро вы подключаете компанию и забираете дела у прошлого бухгалтера?",
    answer: "Подключение занимает 1 рабочий день. Мы сами запрашиваем выгрузку базы 1С и отчетность у прежнего специалиста, проводим бесплатную сверку с налоговой (ЕНС) и мягко принимаем учет без остановки платежей.",
  },
  {
    question: "Работаете ли вы с компаниями из регионов России?",
    answer: "Да, мы работаем полностью онлайн с ИП и ООО по всей России. Обмен документами идет через официальный ЭДО (Диадок, СБИС), учет ведется в облачной 1С, а связь с командой поддерживается в оперативном чате Telegram.",
  },
  {
    question: "Помогаете ли вы с НДС на УСН и защитой счетов по 115-ФЗ?",
    answer: "Да, наши налоговые консультанты рассчитывают выгодную ставку НДС (5%, 7% или 22%) под вашу структуру закупок и выстраивают прозрачную платежную дисциплину, чтобы расчетные счета оставались в «зеленой зоне» банковского контроля.",
  },
];
export default async function HomePage() {
  void api.services.getAll.prefetch();
  void api.blog.getAll.prefetch();

  const [dbServices, dbPosts] = await Promise.all([
    api.services.getAll(),
    api.blog.getAll(),
  ]);

  const unifiedServices = buildUnifiedServicesList(dbServices);

  const searchEntries: GlobalSearchEntry[] = [
    ...unifiedServices.map((s) => ({
      id: `srv-${s.id}`,
      kind: "service" as const,
      badge: s.badge,
      title: s.title,
      description: s.description,
      href: s.href,
    })),
    ...EDITORIAL_POSTS.map((p) => ({
      id: `ed-${p.slug}`,
      kind: "article" as const,
      badge: p.categoryLabel,
      title: p.title,
      description: p.excerpt,
      href: `/blog/${p.slug}`,
    })),
    ...dbPosts.map((p) => ({
      id: `dbp-${p.id}`,
      kind: "article" as const,
      badge: "Блог БАЛТЭКС",
      title: p.title,
      description: p.excerpt ?? p.content.slice(0, 140),
      href: `/blog/${p.slug}`,
    })),
  ];

  const latestPosts = EDITORIAL_POSTS.slice(0, 3);

  const homeJsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      name: "ООО «БАЛТЭКС»",
      url: "https://baltexx.ru",
      potentialAction: {
        "@type": "SearchAction",
        target: "https://baltexx.ru{search_term_string}",
        "query-input": "required name=search_term_string",
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "AccountingService",
      name: "ООО «БАЛТЭКС»",
      url: "https://baltexx.ru",
      telephone: "+7-965-208-37-77",
      email: "baltex.ru@gmail.com",
      foundingDate: "2010",
      taxID: "7816490602",
      areaServed: "RU",
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: HOME_FAQS.map((f) => ({
        "@type": "Question",
        name: f.question,
        acceptedAnswer: { "@type": "Answer", text: f.answer },
      })),
    },
  ];
  return (
    <HydrateClient>
      <div className="min-h-screen bg-slate-50/60 text-[#1e3a8a]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(homeJsonLd),
          }}
        />

        <div className="container mx-auto max-w-6xl px-6 pt-4 pb-16 sm:pt-2 sm:pb-24">
          {/* 1. HERO + ГЛОБАЛЬНЫЙ ПОИСК */}
          <section className="mb-4 text-center sm:mb-8">
            <h1 className="mx-auto mb-2.5 max-w-3xl text-[25px] font-black leading-[1.12] tracking-tight text-[#1e3a8a] sm:mb-3.5 sm:text-4xl lg:text-[44px]">
              Бухгалтерский{" "}
              <span className="text-[#0070f3]">аутсорсинг</span> и
              налоговая{" "}
              <span className="text-[#0070f3]">безопасность</span>{" "}
              вашего бизнеса
            </h1>

            <p className="mx-auto mb-4 max-w-2xl text-[13px] font-normal leading-snug text-slate-600 sm:mb-6 sm:text-lg">
              Берём на себя 1С, расчёт налогов, сдачу отчётности и защиту счетов по 115-ФЗ с полной финансовой гарантией по договору.
            </p>

            {/* Глобальный поисковик по услугам, новостям и акциям */}
            <GlobalSiteSearch entries={searchEntries} />
          </section>

          {/* 2. БАЗОВЫЕ БИЗНЕС-РАЗДЕЛЫ ПО ЗАДАЧАМ (С 3D-ИКОНКАМИ В СТИЛЕ Т-БАНКА) */}
          <TaskCardsSlider />

          {/* 3. ОТРАСЛЕВЫЕ ПАКЕТЫ СОПРОВОЖДЕНИЯ */}
          <IndustryCardsSlider />

          {/* Калькулятор */}
          <ServicePriceCalculator />

          {/* 4. РЕАЛЬНЫЕ КЕЙСЫ И РЕЗУЛЬТАТЫ КЛИЕНТОВ */}
          <section className="mb-14 sm:mb-20">
            <div className="mb-6 flex flex-col justify-between gap-2 sm:mb-8 sm:flex-row sm:items-end">
              <div>
                <span className="mb-1 block text-xs font-bold uppercase tracking-wider text-[#0070f3]">
                  Практика ООО «БАЛТЭКС»
                </span>
                <h2 className="text-2xl font-black tracking-tight text-[#1e3a8a] sm:text-4xl">
                  Примеры задач, которые мы уже решили
                </h2>
              </div>

              <Link
                href="/consultation"
                className="text-xs font-bold text-[#0070f3] hover:text-[#1e3a8a] sm:text-sm"
              >
                Обсудить вашу задачу ➔
              </Link>
            </div>

            <div className="grid grid-cols-1 gap-4 lg:grid-cols-3 lg:gap-5">
              {/* Кейс 1 */}
              <div className="group flex flex-col justify-between rounded-[28px] border border-white/90 bg-white/80 p-6 shadow-[0_12px_36px_rgba(30,58,138,0.06),inset_0_1px_0_rgba(255,255,255,1)] backdrop-blur-xl transition-all duration-300 hover:-translate-y-0.5 hover:border-[#0070f3]/40 sm:p-7">
                <div>
                  <div className="mb-4 flex items-center justify-between gap-2">
                    <span className="rounded-full bg-[#1e3a8a]/8 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-[#1e3a8a]">
                      Wildberries и Ozon
                    </span>
                    <span className="text-[11px] font-semibold text-slate-400">
                      УСН 6% → Льготный 1%
                    </span>
                  </div>

                  <div className="mb-1 text-3xl font-black tracking-tight text-[#0070f3] sm:text-4xl">
                    −1,4 млн ₽
                  </div>
                  <div className="mb-5 text-sm font-black text-[#1e3a8a]">
                    экономии в год на налогах
                  </div>

                  <div className="space-y-2.5 rounded-2xl bg-slate-50/90 p-4 text-xs leading-relaxed">
                    <div>
                      <span className="font-bold text-slate-400">
                        Было:{" "}
                      </span>
                      <span className="text-slate-600">
                        Налог считали со всей суммы продаж без учёта комиссий и возвратов.
                      </span>
                    </div>
                    <div>
                      <span className="font-bold text-[#1e3a8a]">
                        Сделали:{" "}
                      </span>
                      <span className="text-slate-700">
                        Перевели бизнес на льготную ставку и настроили автозагрузку отчётов по API.
                      </span>
                    </div>
                  </div>
                </div>

                <Link
                  href="/consultation"
                  className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold text-[#0070f3] transition-colors group-hover:text-[#1e3a8a]"
                >
                  Рассчитать такую же экономию ➔
                </Link>
              </div>
              {/* Кейс 2 */}
              <div className="group flex flex-col justify-between rounded-[28px] border border-white/90 bg-white/80 p-6 shadow-[0_12px_36px_rgba(30,58,138,0.06),inset_0_1px_0_rgba(255,255,255,1)] backdrop-blur-xl transition-all duration-300 hover:-translate-y-0.5 hover:border-[#0070f3]/40 sm:p-7">
                <div>
                  <div className="mb-4 flex items-center justify-between gap-2">
                    <span className="rounded-full bg-[#1e3a8a]/8 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-[#1e3a8a]">
                      Онлайн-школа
                    </span>
                    <span className="text-[11px] font-semibold text-slate-400">
                      Оборот 18 млн ₽/мес
                    </span>
                  </div>

                  <div className="mb-1 text-3xl font-black tracking-tight text-[#0070f3] sm:text-4xl">
                    За 2 дня
                  </div>
                  <div className="mb-5 text-sm font-black text-[#1e3a8a]">
                    сняли блокировку счёта по 115-ФЗ
                  </div>

                  <div className="space-y-2.5 rounded-2xl bg-slate-50/90 p-4 text-xs leading-relaxed">
                    <div>
                      <span className="font-bold text-slate-400">
                        Было:{" "}
                      </span>
                      <span className="text-slate-600">
                        Банк заморозил 6,4 млн ₽ из-за массовых выплат 24 кураторам.
                      </span>
                    </div>
                    <div>
                      <span className="font-bold text-[#1e3a8a]">
                        Сделали:{" "}
                      </span>
                      <span className="text-slate-700">
                        Собрали досье для комплаенса, разблокировали счёт и перевели команду на безопасные договоры.
                      </span>
                    </div>
                  </div>
                </div>

                <Link
                  href="/services/compliance"
                  className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold text-[#0070f3] transition-colors group-hover:text-[#1e3a8a]"
                >
                  Проверить риски по 115-ФЗ ➔
                </Link>
              </div>

              {/* Кейс 3 */}
              <div className="group flex flex-col justify-between rounded-[28px] border border-white/90 bg-white/80 p-6 shadow-[0_12px_36px_rgba(30,58,138,0.06),inset_0_1px_0_rgba(255,255,255,1)] backdrop-blur-xl transition-all duration-300 hover:-translate-y-0.5 hover:border-[#0070f3]/40 sm:p-7">
                <div>
                  <div className="mb-4 flex items-center justify-between gap-2">
                    <span className="rounded-full bg-[#1e3a8a]/8 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-[#1e3a8a]">
                      Производство в СПб
                    </span>
                    <span className="text-[11px] font-semibold text-slate-400">
                      ОСНО + НДС
                    </span>
                  </div>

                  <div className="mb-1 text-3xl font-black tracking-tight text-[#0070f3] sm:text-4xl">
                    0 ₽ штрафов
                  </div>
                  <div className="mb-5 text-sm font-black text-[#1e3a8a]">
                    восстановили учёт за 3 квартала
                  </div>

                  <div className="space-y-2.5 rounded-2xl bg-slate-50/90 p-4 text-xs leading-relaxed">
                    <div>
                      <span className="font-bold text-slate-400">
                        Было:{" "}
                      </span>
                      <span className="text-slate-600">
                        Расхождения по ЕНС, несданные декларации и переплата страховых взносов.
                      </span>
                    </div>
                    <div>
                      <span className="font-bold text-[#1e3a8a]">
                        Сделали:{" "}
                      </span>
                      <span className="text-slate-700">
                        Сверили остатки и ЕНС, подали уточнёнки без пеней и снизили взносы до 15%.
                      </span>
                    </div>
                  </div>
                </div>

                <Link
                  href="/services/recovery"
                  className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold text-[#0070f3] transition-colors group-hover:text-[#1e3a8a]"
                >
                  Заказать сверку и восстановление ➔
                </Link>
              </div>
            </div>
          </section>
          {/* Радар рисков */}
          <RiskRadarWidget />

          {/* Отзывы */}
          <ClientReviewsSection />

          {/* 5. АКТУАЛЬНЫЕ СТАТЬИ, НОВОСТИ 2026 И АКЦИИ */}
          <section className="mb-20">
            <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <span className="mb-2 block text-xs font-bold uppercase tracking-wider text-[#0070f3]">
                  База знаний и спецпредложения
                </span>
                <h2 className="text-2xl font-black tracking-tight text-[#1e3a8a] sm:text-4xl">
                  Полезные разборы и акции агентства
                </h2>
              </div>
              <Link
                href="/blog"
                className="text-sm font-bold text-[#0070f3] hover:text-[#1e3a8a]"
              >
                Все статьи и акции ➔
              </Link>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {latestPosts.map((post) => (
                <Link
                  key={post.slug}
                  href={`/blog/${post.slug}`}
                  className="group flex flex-col justify-between rounded-3xl border border-slate-200/80 bg-white p-6 shadow-sm transition-all hover:border-[#0070f3]/40 hover:shadow-md"
                >
                  <div>
                    <span className="mb-3 inline-block rounded-full bg-[#1e3a8a]/8 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-[#1e3a8a]">
                      {post.categoryLabel}
                    </span>
                    <h3 className="mb-2.5 text-base font-black leading-snug text-[#1e3a8a] group-hover:text-[#0070f3]">
                      {post.title}
                    </h3>
                    <p className="mb-4 line-clamp-3 text-xs leading-snug text-slate-600">
                      {post.excerpt}
                    </p>
                  </div>
                  <span className="text-xs font-bold text-[#0070f3]">
                    Читать материал ➔
                  </span>
                </Link>
              ))}
            </div>
          </section>

          {/* 6. ЧАСТЫЕ ВОПРОСЫ (FAQ) */}
          <section className="mb-20 rounded-3xl border border-slate-200/80 bg-white p-8 shadow-sm sm:p-12">
            <h2 className="mb-6 text-2xl font-black tracking-tight text-[#1e3a8a] sm:text-4xl">
              Частые вопросы предпринимателей
            </h2>
            <div className="space-y-4">
              {HOME_FAQS.map((faq) => (
                <div
                  key={faq.question}
                  className="rounded-2xl border border-slate-100 bg-slate-50/60 p-5"
                >
                  <h3 className="mb-2 text-sm font-black text-[#1e3a8a] sm:text-base">
                    {faq.question}
                  </h3>
                  <p className="text-xs leading-relaxed text-slate-600 sm:text-sm">
                    {faq.answer}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* 7. ФОРМА ЗАЯВКИ */}
          <section>
            <ContactForm />
          </section>
        </div>
      </div>
    </HydrateClient>
  );
}
