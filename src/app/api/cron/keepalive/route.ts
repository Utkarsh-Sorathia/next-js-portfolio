// Daily keep-alive for the free Upstash databases.
//
// Upstash deletes free databases after 14 days without traffic. Redis is only
// touched when someone uses the chat/contact/newsletter routes, so a quiet
// fortnight wiped it once (Nov 2026). Vercel Cron calls this daily (see
// vercel.json) and sends `Authorization: Bearer $CRON_SECRET`.
import { NextResponse } from "next/server";
import { redis } from "@/lib/ratelimit";
import { vectorIndex } from "@/lib/vector";

export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  const secret = process.env.CRON_SECRET;
  if (!secret || req.headers.get("authorization") !== `Bearer ${secret}`) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const [redisResult, vectorResult] = await Promise.allSettled([
    // A real write, so it definitely counts as activity; expires on its own.
    redis.set("keepalive:last", new Date().toISOString(), { ex: 60 * 60 * 24 * 3 }),
    vectorIndex ? vectorIndex.info() : Promise.resolve(null),
  ]);

  const result = {
    redis: redisResult.status === "fulfilled" ? "ok" : String(redisResult.reason),
    vector: vectorIndex
      ? vectorResult.status === "fulfilled" ? "ok" : String(vectorResult.reason)
      : "not configured",
  };
  const ok = result.redis === "ok" && (!vectorIndex || result.vector === "ok");

  if (!ok) console.error("[keepalive] failed:", result);
  return NextResponse.json(result, { status: ok ? 200 : 500 });
}
