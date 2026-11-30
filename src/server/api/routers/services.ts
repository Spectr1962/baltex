import { z } from "zod";
import { createTRPCRouter, publicProcedure } from "~/server/api/trpc";

export const servicesRouter = createTRPCRouter({
    // Получить реквизиты и контакты компании из БД
    getCompanyInfo: publicProcedure.query(async ({ ctx }) => {
        const info = await ctx.db.companyInfo.findUnique({
            where: { id: "default" },
        });
        return info ?? null;
    }),

    // Получить абсолютно все услуги с данными их категорий из БД
    getAll: publicProcedure.query(async ({ ctx }) => {
        const services = await ctx.db.service.findMany({
            include: { category: true },
            orderBy: { createdAt: "asc" },
        });

        return services.map((s) => ({
            id: s.id,
            categorySlug: s.category.slug,
            categoryName: s.category.title,
            subCategory: s.subCategory,
            title: s.title,
            slug: s.slug,
            description: s.description,
            basePrice: s.basePrice,
            features: s.features,
        }));
    }),

    // Получить уникальные категории из БД
    getCategories: publicProcedure.query(async ({ ctx }) => {
        const categories = await ctx.db.serviceCategory.findMany({
            orderBy: { createdAt: "asc" },
        });

        return categories.map((c) => ({
            slug: c.slug,
            name: c.title,
            description: c.description,
        }));
    }),

    // Получить услуги конкретного сегмента из БД
    getByCategory: publicProcedure
        .input(z.object({ categorySlug: z.string() }))
        .query(async ({ ctx, input }) => {
            const services = await ctx.db.service.findMany({
                where: { category: { slug: input.categorySlug } },
                include: { category: true },
                orderBy: { createdAt: "asc" },
            });

            return services.map((s) => ({
                id: s.id,
                categorySlug: s.category.slug,
                categoryName: s.category.title,
                subCategory: s.subCategory,
                title: s.title,
                slug: s.slug,
                description: s.description,
                basePrice: s.basePrice,
                features: s.features,
            }));
        }),

    // Детальная страница конкретной услуги из БД
    getBySlug: publicProcedure
        .input(z.object({ serviceSlug: z.string() }))
        .query(async ({ ctx, input }) => {
            const s = await ctx.db.service.findUnique({
                where: { slug: input.serviceSlug },
                include: { category: true },
            });

            if (!s) return null;

            return {
                id: s.id,
                categorySlug: s.category.slug,
                categoryName: s.category.title,
                subCategory: s.subCategory,
                title: s.title,
                slug: s.slug,
                description: s.description,
                basePrice: s.basePrice,
                features: s.features,
            };
        }),

    // Отправка заявки из формы контактов
    submitContactForm: publicProcedure
        .input(
            z.object({
                name: z
                    .string()
                    .min(2, { message: "Имя должно содержать не менее 2 символов" })
                    .max(50, { message: "Имя слишком длинное" }),
                email: z
                    .string()
                    .email({ message: "Пожалуйста, введите корректный Email адрес" }),
                phone: z
                    .string()
                    .min(10, { message: "Введите корректный номер телефона" })
                    .regex(/^[+]*[(]{0,1}[0-9]{1,4}[)]{0,1}[-\s\./0-9]*$/, {
                        message: "Неверный формат телефона",
                    }),
                company: z.string().optional(),
                message: z
                    .string()
                    .min(10, {
                        message: "Опишите вашу задачу подробнее (минимум 10 символов)",
                    })
                    .max(1000, { message: "Сообщение не должно превышать 1000 символов" }),
            })
        )
        .mutation(async ({ input }) => {
            console.log("🔥 [Lead] Получена профессиональная заявка:", input);

            return {
                success: true,
                message:
                    "Ваша заявка успешно зарегистрирована. Ведущий специалист свяжется с вами в течение 15 минут.",
            };
        }),
});
