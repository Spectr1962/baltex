import { NextResponse } from "next/server";
import { db } from "~/server/db";

export const dynamic = "force-dynamic";
export const revalidate = 0;

const NO_CACHE_HEADERS = {
    "Cache-Control": "no-store, no-cache, must-revalidate, proxy-revalidate",
    Pragma: "no-cache",
    Expires: "0",
};

export async function GET() {
    const start = performance.now();
    const mem = process.memoryUsage();
    const rssMb = Math.round(mem.rss / 1024 / 1024);
    const heapUsedMb = Math.round(mem.heapUsed / 1024 / 1024);

    try {
        await Promise.race([
            db.$queryRaw`SELECT 1`,
            new Promise((_, reject) =>
                setTimeout(() => reject(new Error("DB_PING_TIMEOUT")), 3000),
            ),
        ]);

        const dbLatencyMs = Math.round(performance.now() - start);
        const isMemoryWarning = rssMb > 750;

        return NextResponse.json(
            {
                status: isMemoryWarning ? "degraded" : "ok",
                timestamp: new Date().toISOString(),
                uptimeSec: Math.round(process.uptime()),
                db: {
                    status: "connected",
                    latencyMs: dbLatencyMs,
                },
                memory: {
                    rssMb,
                    heapUsedMb,
                },
            },
            {
                status: 200,
                headers: NO_CACHE_HEADERS,
            },
        );
    } catch (error) {
        const message =
            error instanceof Error ? error.message : "Unknown database error";

        console.error(
            JSON.stringify({
                level: "error",
                event: "HEALTHCHECK_FAILED",
                timestamp: new Date().toISOString(),
                error: message,
                rssMb,
            }),
        );

        return NextResponse.json(
            {
                status: "error",
                timestamp: new Date().toISOString(),
                uptimeSec: Math.round(process.uptime()),
                db: {
                    status: "disconnected",
                    error: message,
                },
                memory: {
                    rssMb,
                    heapUsedMb,
                },
            },
            {
                status: 503,
                headers: NO_CACHE_HEADERS,
            },
        );
    }
}
