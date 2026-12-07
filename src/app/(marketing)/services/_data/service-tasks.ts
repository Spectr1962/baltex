export interface TaskCategoryMeta {
    slug: string;
    badge: string;
    title: string;
    shortTitle: string;
    description: string;
    problemHint: string;
    keywords: string[];
}

export interface UniversalServiceItem {
    id: string;
    slug: string;
    taskSlug: string;
    categorySlug: string;
    categoryName: string;
    subCategory: string;
    title: string;
    description: string;
    forWhom: string;
    deliverables: string[];
    resultSummary: string;
}

export const SERVICE_TASK_CATEGORIES: TaskCategoryMeta[] = [
    {
        slug: "taxes",
        badge: "Экономия и безопасность",
        title: "Налоги и законная оптимизация",
        shortTitle: "Налоги",
        description:
            "Помогаем выбрать выгодный налоговый режим, правильно рассчитать УСН, НДС и налог на прибыль, чтобы вы не переплачивали в бюджет и не получали доначислений.",
        problemHint: "Хочу платить меньше налогов законно и без рисков",
        keywords: [
            "налог",
            "усн",
            "ндс",
            "патент",
            "оптимизац",
            "вычет",
            "фнс",
            "дроблени",
            "льгот",
        ],
    },
    {
        slug: "accounting",
        badge: "Порядок в цифрах 24/7",
        title: "Ведение бухгалтерии на аутсорсе",
        shortTitle: "Ведение бухгалтерии",
        description:
            "Берём на себя ежедневный учет первичных документов, работу в 1С, сверку с контрагентами и расчет реальной прибыли бизнеса с полной финансовой гарантией.",
        problemHint: "Нужен надежный бухгалтер, чтобы не заниматься первичкой",
        keywords: [
            "учет",
            "1с",
            "первич",
            "сверк",
            "себестоимост",
            "склад",
            "фифо",
            "кабинет",
            "баланс",
        ],
    },
    {
        slug: "reporting",
        badge: "Точно в срок без штрафов",
        title: "Подготовка и сдача отчётности",
        shortTitle: "Сдача отчётности",
        description:
            "Формируем и вовремя сдаем декларации по УСН, НДС, ОСНО, нулевую отчетность и отчеты за сотрудников в ФНС, СФР и Росстат.",
        problemHint: "Скоро срок сдачи деклараций, нужно сдать без ошибок",
        keywords: [
            "отчет",
            "декларац",
            "нулев",
            "срок",
            "енс",
            "сфр",
            "баланс",
        ],
    },
    {
        slug: "recovery",
        badge: "Экспресс-реанимация базы",
        title: "Восстановление учёта и сверка с ФНС",
        shortTitle: "Восстановление учёта",
        description:
            "Наводим порядок в запущенной или потерянной базе 1С, исправляем ошибки прошлых бухгалтеров, закрываем долги по отчетности и снимаем аресты со счетов.",
        problemHint: "В базе хаос, прошлый бухгалтер пропал или пришли требования",
        keywords: [
            "восстановлен",
            "ошибк",
            "проверк",
            "требован",
            "енс",
            "разрыв",
            "арест",
        ],
    },
    {
        slug: "payroll",
        badge: "Штат, смены и самозанятые",
        title: "Кадры, зарплата и подрядчики",
        shortTitle: "Кадры и зарплата",
        description:
            "Оформляем сотрудников и самозанятых, рассчитываем зарплату, отпускные, больничные и пониженные страховые взносы 15% без претензий от трудовой инспекции.",
        problemHint: "Нужно правильно оформить команду и считать зарплату",
        keywords: [
            "кадр",
            "зарплат",
            "фот",
            "взнос",
            "смен",
            "самозанят",
            "куратор",
            "табел",
            "гит",
        ],
    },
    {
        slug: "compliance",
        badge: "Антиблокировка счетов",
        title: "Защита счетов и комплаенс по 115-ФЗ",
        shortTitle: "Защита и 115-ФЗ",
        description:
            "Выстраиваем безопасную структуру платежей, проверяем договоры с партнерами и блогерами, помогаем пройти банковский комплаенс и разблокировать расчетный счет.",
        problemHint: "Банк запросил документы по 115-ФЗ или боюсь блокировки",
        keywords: [
            "115-фз",
            "блокиров",
            "комплаенс",
            "безопасн",
            "эквайринг",
            "касс",
            "возврат",
            "партнер",
        ],
    },
];
export const UNIVERSAL_SERVICES: UniversalServiceItem[] = [
    {
        id: "univ-recovery-full",
        slug: "vosstanovlenie-buhgalterskogo-ucheta",
        taskSlug: "recovery",
        categorySlug: "tasks",
        categoryName: "Восстановление учёта",
        subCategory: "Экспресс-аудит и восстановление базы",
        title: "Восстановление бухгалтерского и налогового учёта с нуля",
        description:
            "Проведем полный аудит вашей базы 1С и банковских выписок, восстановим недостающую первичку, пересчитаем налоги и подадим уточненные декларации без штрафов.",
        forWhom:
            "Для собственников ИП и ООО, у которых учет не велся несколько кварталов, потеряна база или предыдущий бухгалтер допустил грубые ошибки.",
        deliverables: [
            "Экспресс-диагностика состояния базы 1С и выявление налоговых разрывов за 2 дня",
            "Восстановление первичных документов, банковских выписок и кассовых операций",
            "Перерасчет налогов, формирование корректных регистров и сдача уточненных деклараций",
        ],
        resultSummary:
            "Чистая и прозрачная база 1С, закрытые долги перед ФНС и снятие рисков блокировки счета.",
    },
    {
        id: "univ-ens-reconciliation",
        slug: "sverka-ens-i-otvet-na-trebovaniya-fns",
        taskSlug: "recovery",
        categorySlug: "tasks",
        categoryName: "Восстановление учёта",
        subCategory: "Работа с налоговой инспекцией",
        title: "Сверка с ЕНС и подготовка ответов на требования ФНС",
        description:
            "Разберемся в сальдо Единого налогового счета, найдем причину неожиданных списаний или пеней и подготовим юридически выверенные пояснения для налоговой.",
        forWhom:
            "Для компаний и предпринимателей, которым пришло требование о даче пояснений, уведомление о недоимке или непонятное списание с ЕНС.",
        deliverables: [
            "Детальная сверка начислений и платежей по Единому налоговому счету (ЕНС)",
            "Подготовка мотивированных ответов и пакета подтверждающих документов по требованию ФНС",
            "Сопровождение руководителя при вызове на комиссию в налоговую инспекцию",
        ],
        resultSummary:
            "Снятие необоснованных доначислений и защита расчетного счета от приостановки операций.",
    },
    {
        id: "univ-zero-reporting",
        slug: "sdacha-nulevoy-otchetnosti-ip-ooo",
        taskSlug: "reporting",
        categorySlug: "tasks",
        categoryName: "Сдача отчётности",
        subCategory: "Отчётность без деятельности",
        title: "Подготовка и сдача нулевой отчётности для ИП и ООО",
        description:
            "Сформируем и отправим полный комплект обязательной нулевой отчетности в ФНС и СФР, если бизнес временно не вел деятельность или только зарегистрирован.",
        forWhom:
            "Для недавно открытых компаний и ИП, а также организаций на паузе, которым важно избежать штрафов и блокировки счета за несданные нулевые отчеты.",
        deliverables: [
            "Проверка банковских выписок на отсутствие скрытых движений и комиссий",
            "Формирование всех обязательных деклараций и расчетов по сотрудникам (РСВ, ЕФС-1)",
            "Электронная отправка в контролирующие органы с квитанцией о приеме",
        ],
        resultSummary:
            "Полное соблюдение сроков сдачи отчетности и защита от штрафов даже при отсутствии оборотов.",
    },
    {
        id: "univ-quarterly-reporting",
        slug: "podgotovka-i-sdacha-kvartalnoy-otchetnosti",
        taskSlug: "reporting",
        categorySlug: "tasks",
        categoryName: "Сдача отчётности",
        subCategory: "Регулярная отчётность",
        title: "Подготовка и сдача квартальной и годовой отчётности",
        description:
            "Проверим закрытие периода, рассчитаем налоги и страховые взносы, подготовим бухгалтерский баланс и декларации по УСН, ОСНО и НДС строго в установленные сроки.",
        forWhom:
            "Для предпринимателей, которые ведут первичку самостоятельно, но доверяют проверку расчетов и сдачу деклараций профессиональным бухгалтерам.",
        deliverables: [
            "Экспресс-проверка корректности отражения доходов, расходов и закрытия месяца в 1С",
            "Точный расчет налоговой базы и формирование платежных поручений в бюджет",
            "Сдача всех деклараций и бухгалтерской отчетности по ТКС с контролем протоколов приема",
        ],
        resultSummary:
            "Безошибочная отчетность, сданная вовремя, без пеней и вопросов со стороны инспектора.",
    },
    {
        id: "univ-tax-regime-choice",
        slug: "vybor-i-smena-sistemy-nalogooblozheniya",
        taskSlug: "taxes",
        categorySlug: "tasks",
        categoryName: "Налоги и оптимизация",
        subCategory: "Налоговое планирование",
        title: "Выбор и безопасная смена системы налогообложения",
        description:
            "Сравним налоговую нагрузку на УСН «Доходы», УСН «Доходы минус расходы», АУСН, Патенте и ОСНО с НДС на цифрах вашего бизнеса и оформим переход.",
        forWhom:
            "Для действующих компаний при росте оборотов, появлении НДС или открытии нового направления, а также для предпринимателей на старте бизнеса.",
        deliverables: [
            "Финансовый расчет налоговой нагрузки по 4 режимам на основе вашей плановой выручки и расходов",
            "Анализ региональных льготных ставок УСН и условий применения освобождения от НДС",
            "Подготовка и подача уведомлений о переходе на выбранный режим в установленные законом сроки",
        ],
        resultSummary:
            "Законное снижение налоговой нагрузки до 30–50% без серых схем и риска дробления.",
    },
    {
        id: "univ-full-outsourcing",
        slug: "kompleksnoe-buhgalterskoe-soprovozhdenie",
        taskSlug: "accounting",
        categorySlug: "tasks",
        categoryName: "Ведение бухгалтерии",
        subCategory: "Бухгалтерия под ключ",
        title: "Комплексное ведение бухгалтерии ИП и ООО под ключ",
        description:
            "Закрепим за вами команду из главного бухгалтера, специалиста по первичке и налогового юриста: ведем 1С, платежи, кадры и отчетность с 100% финансовой ответственностью.",
        forWhom:
            "Для собственников бизнеса, которым нужно полностью делегировать бухгалтерию и получать понятные управленческие цифры вместо сложных проводок.",
        deliverables: [
            "Ежедневная обработка первичных документов, банковских выписок и сверка с контрагентами",
            "Ведение кадрового учета, расчет зарплаты, отпускных и страховых взносов",
            "Подготовка и сдача всей налоговой и бухгалтерской отчетности + страховка от штрафов",
        ],
        resultSummary:
            "Спокойствие собственника, порядок в документах и экономия до 60% на содержании штатного отдела.",
    },
];
export interface UnifiedServiceCardItem {
    id: string;
    slug: string;
    href: string;
    badge: string;
    subCategory: string;
    title: string;
    description: string;
    taskSlugs: string[];
}

interface RawDbService {
    id: string;
    categorySlug: string;
    categoryName: string;
    subCategory: string;
    slug: string;
    title: string;
    description: string;
}

export function detectServiceTasks(
    title: string,
    description: string,
    subCategory: string
): string[] {
    const haystack = `${title} ${description} ${subCategory}`.toLowerCase();
    const matched = SERVICE_TASK_CATEGORIES.filter((cat) =>
        cat.keywords.some((kw) => haystack.includes(kw))
    ).map((cat) => cat.slug);

    return matched.length > 0 ? matched : ["accounting"];
}

export function buildUnifiedServicesList(
    dbServices: RawDbService[]
): UnifiedServiceCardItem[] {
    const universalItems: UnifiedServiceCardItem[] = UNIVERSAL_SERVICES.map(
        (u) => ({
            id: u.id,
            slug: u.slug,
            href: `/services/${u.taskSlug}/${u.slug}`,
            badge: u.categoryName,
            subCategory: u.subCategory,
            title: u.title,
            description: u.description,
            taskSlugs: [u.taskSlug],
        })
    );

    const dbItems: UnifiedServiceCardItem[] = dbServices.map((s) => ({
        id: s.id,
        slug: s.slug,
        href: `/services/${s.categorySlug}/${s.slug}`,
        badge: s.categoryName,
        subCategory: s.subCategory,
        title: s.title,
        description: s.description,
        taskSlugs: detectServiceTasks(s.title, s.description, s.subCategory),
    }));

    return [...universalItems, ...dbItems];
}
