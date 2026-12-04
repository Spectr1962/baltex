import Link from "next/link";
import { ContactForm } from "~/app/_components/ContactForm";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white text-[#1e3a8a]">
      {/* 1. ГЛАВНЫЙ ЭКРАН (HERO) */}
      <section className="border-b border-slate-200/80 bg-gradient-to-b from-slate-50/80 to-white py-20 sm:py-28">
        <div className="mx-auto max-w-5xl px-6 text-center">
          <span className="mb-6 inline-block rounded-full border border-[#1e3a8a]/15 bg-[#1e3a8a]/5 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-[#1e3a8a]">
            Агентство налоговой безопасности
          </span>

          <h1 className="mb-6 text-4xl font-black leading-[1.08] tracking-tight text-[#1e3a8a] sm:text-6xl">
            Профессиональный учет и{" "}
            <span className="text-[#0070f3]">налоговая безопасность</span>{" "}
            вашего бизнеса
          </h1>

          <p className="mx-auto mb-10 max-w-2xl text-base font-normal leading-relaxed text-slate-600 sm:text-xl">
            Агентство Baltex берет на себя полную ответственность за вашу бухгалтерию. Защищаем от доначислений ФНС, легально оптимизируем налоги и настраиваем прозрачный финансовый учет под ключ.
          </p>

          <div className="mb-16 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link
              href="/services"
              className="w-full rounded-full bg-[#1e3a8a] px-8 py-4 text-sm font-bold text-white shadow-lg shadow-[#1e3a8a]/20 transition-all hover:bg-[#172554] sm:w-auto"
            >
              Отраслевые решения
            </Link>
            <Link
              href="/consultation"
              className="w-full rounded-full border border-slate-300 bg-white px-8 py-4 text-sm font-bold text-[#1e3a8a] transition-all hover:border-[#1e3a8a] hover:bg-slate-50 sm:w-auto"
            >
              Записаться на консультацию
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-6 border-t border-slate-200/80 pt-8 text-left sm:grid-cols-3">
            <div className="rounded-2xl bg-slate-50/80 p-6 shadow-sm">
              <div className="mb-2 text-3xl font-black text-[#1e3a8a]">100%</div>
              <p className="text-sm text-slate-600">
                Финансовая ответственность, официально прописанная в договоре
              </p>
            </div>
            <div className="rounded-2xl bg-slate-50/80 p-6 shadow-sm">
              <div className="mb-2 text-3xl font-black text-[#1e3a8a]">40+</div>
              <p className="text-sm text-slate-600">
                Успешно пройденных выездных и камеральных налоговых проверок
              </p>
            </div>
            <div className="rounded-2xl bg-slate-50/80 p-6 shadow-sm">
              <div className="mb-2 text-3xl font-black text-[#1e3a8a]">98%</div>
              <p className="text-sm text-slate-600">
                Наших клиентов проходят аудит ФНС без штрафов и доначислений
              </p>
            </div>
          </div>
        </div>
      </section>
      {/* 2. ОСНОВНЫЕ НАПРАВЛЕНИЯ ДЕЯТЕЛЬНОСТИ */}
      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-6">
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <h2 className="mb-4 text-3xl font-black tracking-tight text-[#1e3a8a] sm:text-4xl">
              Основные направления деятельности
            </h2>
            <p className="text-base text-slate-600">
              Узкая отраслевая специализация: знаем специфику документооборота и налоговых рисков вашей ниши
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            {[
              {
                tag: "E-commerce",
                title: "Для маркетплейсов",
                desc: "Учет УСН со всей суммы продаж до вычета комиссий WB/Ozon. Контроль лимитов выручки, белый импорт и интеграция с системой «Честный ЗНАК».",
              },
              {
                tag: "Промышленность",
                title: "Для производства",
                desc: "Точная калькуляция себестоимости единицы продукции, учет брака и технологических потерь сырья. Защита от разрывов НДС по поставщикам.",
              },
              {
                tag: "Online-Школы",
                title: "Для инфобизнеса",
                desc: "Исключение рисков дробления бизнеса, применение налоговой амнистии. Автоматизация чеков GetCourse, рассрочек и эквайрингов в 1С.",
              },
              {
                tag: "IT & Venture",
                title: "Для стартапов",
                desc: "Защита от кассовых разрывов через платежные календари. Правильная постановка разработанного ПО и патентов на баланс в качестве НМА.",
              },
            ].map((item, idx) => (
              <div
                key={idx}
                className="flex flex-col justify-between rounded-3xl bg-slate-50/70 p-8 shadow-sm transition-all hover:shadow-md"
              >
                <div>
                  <span className="mb-4 inline-block rounded-full bg-[#1e3a8a]/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#1e3a8a]">
                    {item.tag}
                  </span>
                  <h3 className="mb-3 text-2xl font-black text-[#1e3a8a]">
                    {item.title}
                  </h3>
                  <p className="mb-6 text-sm leading-relaxed text-slate-600">
                    {item.desc}
                  </p>
                </div>
                <Link
                  href="/services"
                  className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0070f3] transition-colors hover:text-[#1e3a8a]"
                >
                  Подробнее →
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* 3. КОМФОРТНЫЙ ПЕРЕХОД НА НАШ УЧЕТ ЗА 3 ШАГА */}
      <section className="border-y border-slate-200/80 bg-slate-50/70 py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-6">
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <h2 className="mb-4 text-3xl font-black tracking-tight text-[#1e3a8a] sm:text-4xl">
              Комфортный переход на наш учет за 3 шага
            </h2>
            <p className="text-base text-slate-600">
              Полностью контролируем процесс и берем на себя все переговоры с вашим прошлым бухгалтером
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {[
              {
                step: "01 / Экспресс-аудит",
                desc: "Подключаемся к вашей 1С, находим скрытые налоговые риски, ошибки прошлых периодов и переплаты по налогам. Безболезненно для текущих процессов.",
              },
              {
                step: "02 / Прием дел и баз",
                desc: "Сами запрашиваем архив документов и ключи у предыдущего бухгалтера. Закрепляем за вами профильного главбуха, знающего специфику вашей ниши.",
              },
              {
                step: "03 / Регулярное ведение",
                desc: "Сдаем отчетность без задержек, контролируем лимиты, оптимизируем НДС, берем на себя требования ФНС и присылаем понятные отчеты о налогах.",
              },
            ].map((item, idx) => (
              <div
                key={idx}
                className="rounded-3xl bg-white p-8 shadow-sm transition-all hover:shadow-md"
              >
                <div className="mb-4 text-lg font-black text-[#0070f3]">
                  {item.step}
                </div>
                <p className="text-sm leading-relaxed text-slate-600">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* 4. ЧТО ГОВОРЯТ О НАС КЛИЕНТЫ */}
      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-6">
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <h2 className="mb-4 text-3xl font-black tracking-tight text-[#1e3a8a] sm:text-4xl">
              Что говорят о нас клиенты
            </h2>
            <p className="text-base text-slate-600">
              Истории реального бизнеса, защищенного от штрафов и доначислений
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {/* Карточки отзывов клиентов (Михаил Краснов, Елена Некрасова, Виктор Поляков) */}
          </div>
        </div>
      </section>

      {/* 5. ЧАСТО ЗАДАВАЕМЫЕ ВОПРОСЫ (FAQ) */}
      <section className="border-y border-slate-200/80 bg-slate-50/70 py-20 sm:py-24">
        <div className="mx-auto max-w-4xl px-6">
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <h2 className="mb-4 text-3xl font-black tracking-tight text-[#1e3a8a] sm:text-4xl">
              Часто задаваемые вопросы
            </h2>
            <p className="text-base text-slate-600">
              Отвечаем на главные вопросы собственников бизнеса о налогах, учете и ответственности
            </p>
          </div>

          <div className="space-y-4">
            {[
              {
                q: "Какую финансовую ответственность вы несете в случае ошибок?",
                a: "Полную материальную ответственность мы официально фиксируем в договоре. При штрафах по нашей вине компенсируем убытки за свой счет, деятельность застрахована.",
              },
              {
                q: "Как происходит процесс передачи документов от старого бухгалтера?",
                a: "Мы самостоятельно связываемся с предыдущим специалистом, запрашиваем базы 1С и архив, проводим аудит остатков и принимаем дела.",
              },
              {
                q: "Как рассчитывается стоимость бухгалтерского сопровождения?",
                a: "Цена зависит от системы налогообложения (УСН, ОСНО, Патент), объема документооборота и специфических задач (маркировка, валютный контроль).",
              },
              {
                q: "Можете ли вы помочь, если нам грозит выездная налоговая проверка?",
                a: "Да, мы готовим ответы для ФНС, сопровождаем на проверках, проверяем контрагентов и снижаем риски доначислений.",
              },
            ].map((item, idx) => (
              <div
                key={idx}
                className="rounded-2xl bg-white p-6 shadow-sm sm:p-8"
              >
                <h3 className="mb-3 text-lg font-bold text-[#1e3a8a]">
                  {item.q}
                </h3>
                <p className="text-sm leading-relaxed text-slate-600">
                  {item.a}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* 6. ПОЛЕЗНО ЗНАТЬ: БЛОГ КОМПАНИИ */}
      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-6">
          <div className="mb-12 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2 className="text-3xl font-black tracking-tight text-[#1e3a8a] sm:text-4xl">
                Полезно знать: Блог компании
              </h2>
            </div>
            <Link
              href="/blog"
              className="text-sm font-bold text-[#0070f3] transition-colors hover:text-[#1e3a8a]"
            >
              Все статьи →
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            {[
              {
                tag: "Маркетплейсы",
                title: "Как учитывать компенсации маркетплейсов за утерянный товар",
                desc: "Разбираем правила налогообложения выплат от Ozon и Wildberries в 1С. Как не попасть на скрытые доначисления УСН.",
              },
              {
                tag: "Налоговые риски",
                title: "Налоговая амнистия: как онлайн-школе уйти от рисков дробления",
                desc: "Критерии взаимозависимости родственных ИП. Как легально разделить доходы и зоны ответственности между продюсером и экспертом.",
              },
            ].map((post, idx) => (
              <Link
                key={idx}
                href="/blog"
                className="group rounded-3xl bg-slate-50/70 p-8 shadow-sm transition-all hover:shadow-md"
              >
                <span className="mb-4 inline-block rounded-full bg-[#1e3a8a]/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#1e3a8a]">
                  {post.tag}
                </span>
                <h3 className="mb-3 text-xl font-black text-[#1e3a8a] transition-colors group-hover:text-[#0070f3]">
                  {post.title}
                </h3>
                <p className="text-sm leading-relaxed text-slate-600">
                  {post.desc}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 7. ФОРМА ОБРАТНОЙ СВЯЗИ */}
      <section className="border-t border-slate-200/80 bg-slate-50/70 py-20 sm:py-24">
        <div className="mx-auto max-w-3xl px-6">
          <ContactForm />
        </div>
      </section>
    </div>
  );
}
