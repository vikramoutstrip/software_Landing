import { appendFile, mkdir } from "node:fs/promises";
import path from "node:path";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export async function POST(req: Request) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return Response.json({ error: "Invalid request." }, { status: 400 });
  }
  const email = typeof (body as { email?: unknown })?.email === "string" ? (body as { email: string }).email.trim() : "";
  if (!EMAIL.test(email) || email.length > 200) {
    return Response.json({ error: "Please enter a valid email address." }, { status: 422 });
  }
  try {
    const dir = path.join(process.cwd(), "data");
    await mkdir(dir, { recursive: true });
    await appendFile(path.join(dir, "subscribers.jsonl"), JSON.stringify({ email, at: new Date().toISOString() }) + "\n");
  } catch {
    return Response.json({ error: "Could not subscribe right now. Please try again." }, { status: 500 });
  }
  return Response.json({ ok: true }, { status: 201 });
}
