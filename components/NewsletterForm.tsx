"use client";

import { useRef, useState } from "react";
import Toast from "./Toast";

export default function NewsletterForm() {
  const [state, setState] = useState<"idle" | "loading" | "error">("idle");
  const [msg, setMsg] = useState("");
  const [toastId, setToastId] = useState(0);
  const sending = useRef(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (sending.current) return;
    sending.current = true;
    const form = e.currentTarget;
    const email = String(new FormData(form).get("email") ?? "");
    setState("loading");
    setMsg("");
    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || "Something went wrong.");
      form.reset();
      setState("idle");
      setToastId((n) => n + 1);
    } catch (err) {
      setState("error");
      setMsg(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      sending.current = false;
    }
  }

  return (
    <form onSubmit={onSubmit} noValidate className="mt-5">
      <div className="flex gap-[7px]">
        <label htmlFor="newsletter-email" className="sr-only">Email address</label>
        <input
          id="newsletter-email"
          name="email"
          type="email"
          required
          autoComplete="email"
          placeholder="Email address"
          className="h-10 min-w-0 flex-1 rounded-md border border-white/45 bg-white/[.04] px-[17px] text-[15px] text-white placeholder:text-white/60 focus:border-white focus:outline-none"
        />
        <button
          type="submit"
          disabled={state === "loading"}
          className="h-10 shrink-0 rounded-md bg-brand px-[13px] text-[15px] font-bold text-white transition-colors hover:bg-brand-dark disabled:opacity-60"
        >
          {state === "loading" ? "Sending…" : "Subscribe"}
        </button>
      </div>
      <p role="alert" className="mt-1.5 min-h-5 text-xs text-[#ff9c8f]">
        {state === "error" ? msg : ""}
      </p>
      <Toast id={toastId} message="Thanks for subscribing!" />
    </form>
  );
}
