import type { MetadataRoute } from "next";
import { api } from "~/trpc/server";
import {
    SERVICE_TASK_CATEGORIES,
    UNIVERSAL_SERVICES,
} from "./(marketing)/services/_data/service-tasks";
import { EDITORIAL_POSTS } from "./(marketing)/blog/_data/blog-posts";

const BASE_URL = "https://baltexx.ru";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
    const now = new Date();

    const staticRoutes: MetadataRoute.Sitemap = [
        {
            url: BASE_URL,
            lastModified: now,
            changeFrequency: "weekly",
            priority: 1.0,
        },
        {
            url: `${BASE_URL}/services`,
            lastModified: now,
            changeFrequency: "weekly",
            priority: 0.95,
        },
        {
            url: `${BASE_URL}/consultation`,
            lastModified: now,
            changeFrequency: "monthly",
            priority: 0.9,
        },
        {
            url: `${BASE_URL}/blog`,
            lastModified: now,
            changeFrequency: "daily",
            priority: 0.85,
        },
        {
            url: `${BASE_URL}/contacts`,
            lastModified: now,
            changeFrequency: "monthly",
            priority: 0.8,
        },
        {
            url: `${BASE_URL}/privacy`,
            lastModified: now,
            changeFrequency: "yearly",
            priority: 0.3,
        },
        {
            url: `${BASE_URL}/personal-data`,
            lastModified: now,
            changeFrequency: "yearly",
            priority: 0.3,
        },
        {
            url: `${BASE_URL}/terms`,
            lastModified: now,
            changeFrequency: "yearly",
            priority: 0.3,
        },
    ];

    const taskCategoryRoutes: MetadataRoute.Sitemap =
        SERVICE_TASK_CATEGORIES.map((task) => ({
            url: `${BASE_URL}/services/${task.slug}`,
            lastModified: now,
            changeFrequency: "weekly",
            priority: 0.85,
        }));

    const universalServiceRoutes: MetadataRoute.Sitemap =
        UNIVERSAL_SERVICES.map((srv) => ({
            url: `${BASE_URL}/services/${srv.taskSlug}/${srv.slug}`,
            lastModified: now,
            changeFrequency: "monthly",
            priority: 0.8,
        }));
    const [dbServices, dbPosts] = await Promise.all([
        api.services.getAll(),
        api.blog.getAll(),
    ]);

    const industrySlugs = Array.from(
        new Set(dbServices.map((s) => s.categorySlug))
    );

    const industryCategoryRoutes: MetadataRoute.Sitemap = industrySlugs.map(
        (slug) => ({
            url: `${BASE_URL}/services/${slug}`,
            lastModified: now,
            changeFrequency: "weekly",
            priority: 0.85,
        })
    );

    const dbServiceRoutes: MetadataRoute.Sitemap = dbServices.map((srv) => ({
        url: `${BASE_URL}/services/${srv.categorySlug}/${srv.slug}`,
        lastModified: now,
        changeFrequency: "monthly",
        priority: 0.75,
    }));

    const editorialBlogRoutes: MetadataRoute.Sitemap = EDITORIAL_POSTS.map(
        (post) => ({
            url: `${BASE_URL}/blog/${post.slug}`,
            lastModified: new Date(post.publishedAt),
            changeFrequency: "monthly",
            priority: 0.75,
        })
    );

    const editorialSlugs = new Set(EDITORIAL_POSTS.map((p) => p.slug));

    const dbBlogRoutes: MetadataRoute.Sitemap = dbPosts
        .filter((p) => !editorialSlugs.has(p.slug))
        .map((post) => ({
            url: `${BASE_URL}/blog/${post.slug}`,
            lastModified: now,
            changeFrequency: "monthly",
            priority: 0.7,
        }));

    return [
        ...staticRoutes,
        ...taskCategoryRoutes,
        ...industryCategoryRoutes,
        ...universalServiceRoutes,
        ...dbServiceRoutes,
        ...editorialBlogRoutes,
        ...dbBlogRoutes,
    ];
}
