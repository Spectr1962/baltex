import { z } from "zod";
import nodemailer from "nodemailer";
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

    // Сохранение заявки в БД и отправка на почту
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
        .mutation(async ({ ctx, input }) => {
            // 1. Сохраняем заявку в PostgreSQL
            const lead = await ctx.db.lead.create({
                data: {
                    name: input.name,
                    email: input.email,
                    phone: input.phone,
                    company: input.company ?? null,
                    message: input.message,
                },
            });

            // 2. Отправляем уведомление на почту через SMTP Яндекса
            const smtpUser = process.env.SMTP_USER;
            const smtpPass = process.env.SMTP_PASS;
            const mailTo = process.env.LEAD_EMAIL_TO ?? "Larionov.igor1987@yandex.ru";

            if (smtpUser && smtpPass) {
                try {
                    const transporter = nodemailer.createTransport({
                        host: process.env.SMTP_HOST ?? "smtp.yandex.ru",
                        port: Number(process.env.SMTP_PORT ?? 465),
                        secure: true,
                        auth: {
                            user: smtpUser,
                            pass: smtpPass,
                        },
                    });

                    await transporter.sendMail({
                        from: `"Сайт Baltex" <${smtpUser}>`,
                        to: mailTo,
                        subject: `🔥 Новая заявка с сайта Baltex — ${input.name}`,
                        html: `
              <h2>Новая заявка с сайта baltexx.ru</h2>
              <p><strong>ID заявки:</strong> ${lead.id}</p>
              <p><strong>Имя:</strong> ${input.name}</p>
              <p><strong>Телефон:</strong> <a href="tel:${input.phone}">${input.phone}</a></p>
              <p><strong>Email клиента:</strong> ${input.email}</p>
              <p><strong>Компания / ниша:</strong> ${input.company ?? "Не указана"}</p>
              <p><strong>Задача:</strong></p>
              <blockquote style="background:#f4f4f5;padding:12px;border-left:4px solid #0070f3;">
                ${input.message.replace(/\n/g, "<br/>")}
              </blockquote>
            `,
                    });

                    console.log(`✅ [Lead] Заявка ${lead.id} сохранена в БД и отправлена на ${mailTo}`);
                } catch (error) {
                    console.error("❌ [Lead Email Error] Не удалось отправить письмо:", error);
                }
            } else {
                console.warn("⚠️ [Lead] SMTP_USER или SMTP_PASS не заданы — заявка сохранена только в БД.");
            }

            return {
                success: true,
                message:
                    "Ваша заявка успешно зарегистрирована. Ведущий специалист свяжется с вами в течение 15 минут.",
            };
        }),
});
