import { randomUUID } from "node:crypto";
import { appendFile, mkdir } from "node:fs/promises";
import path from "node:path";
import { NextResponse } from "next/server";
import { sendDemoRequestEmails } from "@/lib/mailer";
import { emptyDemo, validateDemo, type DemoValues } from "@/lib/demo-form";

// Demo requests are appended (one JSON object per line) to data/demo-requests.jsonl.
// This needs a writable disk (local machine, VPS, container with a volume). On
// read-only/serverless hosting, replace `saveRequest` with a database or email call.
const FILE = path.join(process.cwd(), "data", "demo-requests.jsonl");

async function saveRequest(values: DemoValues): Promise<string> {
  await mkdir(path.dirname(FILE), { recursive: true });
  const record = { id: randomUUID(), createdAt: new Date().toISOString(), ...values };
  await appendFile(FILE, JSON.stringify(record) + "\n", "utf8");
  return record.id;
}

// Minimal in-memory throttle: 5 requests per minute per IP.
const hits = new Map<string, number[]>();
function limited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 60_000);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > 5;
}

export async function POST(request: Request) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  if (limited(ip)) {
    return NextResponse.json({ error: "Too many requests. Please try again in a minute." }, { status: 429 });
  }

  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  // Honeypot: real users never fill this hidden field.
  if (typeof body.website === "string" && body.website) return NextResponse.json({ ok: true }, { status: 201 });

  const values: DemoValues = { ...emptyDemo, interestedProducts: [] };
  for (const key of Object.keys(emptyDemo) as (keyof DemoValues)[]) {
    if (key === "interestedProducts") continue;
    const v = body[key];
    values[key] = typeof v === "string" ? v.trim() : "";
  }
  // interestedProducts must be an array of product slugs; duplicates are dropped.
  const raw = body.interestedProducts;
  if (Array.isArray(raw)) {
    values.interestedProducts = [...new Set(raw.filter((p): p is string => typeof p === "string").map((p) => p.trim()))];
  }

  const errors = validateDemo(values);
  if (Object.keys(errors).length) {
    return NextResponse.json({ error: "Please correct the highlighted fields.", errors }, { status: 422 });
  }

  let id: string;
  try {
    id = await saveRequest(values);
  } catch (err) {
    console.error("Failed to store demo request", err);
    return NextResponse.json({ error: "We couldn't save your request. Please try again." }, { status: 500 });
  }
  // The request is saved; email problems are logged inside and never fail the response.
  await sendDemoRequestEmails(id, values);
  return NextResponse.json({ ok: true }, { status: 201 });
}
