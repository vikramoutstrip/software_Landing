"use client";
import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { buttonClasses } from "./Button";
import Icon from "./Icon";
import { emptyDemo, productOptions, validateDemo, type DemoErrors, type DemoTextKey, type DemoValues } from "@/lib/demo-form";

type Ctx = { openDemo: (productSlug?: string) => void };
const DemoCtx = createContext<Ctx>({ openDemo: () => { } });
export const useDemoModal = () => useContext(DemoCtx);

type Status = "idle" | "submitting" | "success" | "error";

const field =
  "block w-full rounded-none border bg-white px-3.5 py-2 text-sm text-ink outline-none transition-colors placeholder:text-[13px] placeholder:text-muted/70 focus:border-brand focus:ring-1 focus:ring-brand aria-[invalid=true]:border-red-700";

/** Green circle + white tick with a soft ring and a few celebratory dots. Animates once (see globals.css). */
function SuccessCheck({ size = 104 }: { size?: number }) {
  const dots = [
    { x: 14, y: 30, r: 3, c: "#22c55e", d: ".95s" },
    { x: 84, y: 22, r: 2.5, c: "#86efac", d: "1.05s" },
    { x: 90, y: 66, r: 3, c: "#22c55e", d: "1s" },
    { x: 20, y: 82, r: 2.5, c: "#86efac", d: "1.1s" },
    { x: 52, y: 6, r: 2, c: "#4ade80", d: "1.15s" },
    { x: 70, y: 90, r: 2, c: "#4ade80", d: "1.2s" },
  ];
  return (
    <svg viewBox="0 0 104 104" width={size} height={size} aria-hidden="true" className="mx-auto block overflow-visible">
      <circle className="sc-ring" cx="52" cy="52" r="46" fill="#22c55e" fillOpacity=".16" />
      <circle className="sc-circle" cx="52" cy="52" r="33" fill="#16a34a" />
      <path className="sc-tick" pathLength={1} d="M38 53l10 10 19-21" fill="none" stroke="#fff" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
      {dots.map((d, i) => (
        <circle key={i} className="sc-dot" cx={d.x} cy={d.y} r={d.r} fill={d.c} style={{ "--d": d.d } as React.CSSProperties} />
      ))}
    </svg>
  );
}

export function DemoModalProvider({ children }: { children: ReactNode }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const [values, setValues] = useState<DemoValues>(emptyDemo);
  const [errors, setErrors] = useState<DemoErrors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [serverError, setServerError] = useState("");
  const [submitted, setSubmitted] = useState({ name: "", email: "" });
  const submittedName = submitted.name.trim().split(/\s+/)[0];
  const sending = useRef(false);
  const submittedEmail = submitted.email.trim();

  const openDemo = useCallback((productSlug?: string) => {
    setValues({ ...emptyDemo, interestedProducts: productOptions.some((o) => o.value === productSlug) ? [productSlug!] : [] });
    setErrors({});
    setServerError("");
    setStatus("idle");
    document.documentElement.style.overflow = "hidden";
    dialogRef.current?.showModal();
  }, []);

  const close = () => dialogRef.current?.close();

  useEffect(() => () => { document.documentElement.style.overflow = ""; }, []);

  const set = (k: DemoTextKey) => (e: { target: { value: string } }) => {
    setValues((v) => ({ ...v, [k]: e.target.value }));
    if (errors[k]) setErrors((er) => ({ ...er, [k]: undefined }));
  };

  const toggleProduct = (slug: string) => {
    setValues((v) => ({
      ...v,
      interestedProducts: v.interestedProducts.includes(slug)
        ? v.interestedProducts.filter((p) => p !== slug)
        : productOptions.map((o) => o.value).filter((p) => p === slug || v.interestedProducts.includes(p)),
    }));
    if (errors.interestedProducts) setErrors((er) => ({ ...er, interestedProducts: undefined }));
  };

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (sending.current) return;
    const errs = validateDemo(values);
    setErrors(errs);
    setServerError("");
    const first = Object.keys(errs)[0];
    if (first) {
      formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }
    sending.current = true;
    setStatus("submitting");
    try {
      const fd = new FormData(e.currentTarget);
      const res = await fetch("/api/demo-requests", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, website: fd.get("website") ?? "" }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok) {
        setSubmitted({ name: values.name, email: values.email });
        setStatus("success");
        setValues(emptyDemo);
        return;
      }
      if (data.errors) setErrors(data.errors);
      setServerError(data.error ?? "Something went wrong. Please try again.");
      setStatus("error");
    } catch {
      setServerError("We couldn't reach the server. Check your connection and try again.");
      setStatus("error");
    } finally {
      sending.current = false;
    }
  }

  const busy = status === "submitting";
  const err = (k: DemoTextKey) => (errors[k] ? `${k}-err` : undefined);
  const props = (k: DemoTextKey, required = false) => ({
    id: `demo-${k}`,
    name: k,
    value: values[k],
    onChange: set(k),
    disabled: busy,
    "aria-required": required || undefined,
    "aria-invalid": errors[k] ? true : undefined,
    "aria-describedby": err(k),
    className: `${field} ${errors[k] ? "border-red-700" : "border-line"}`,
  });
  const err_ = (k: DemoTextKey) =>
    errors[k] ? <p id={`${k}-err`} className="mt-1.5 text-sm text-red-700">{errors[k]}</p> : null;
  const label = "mb-1.5 block text-sm font-semibold text-ink";

  return (
    <DemoCtx.Provider value={{ openDemo }}>
      {children}
      <dialog
        ref={dialogRef}
        aria-labelledby={status === "success" ? undefined : "demo-title"}
        aria-label={status === "success" ? "Demo request received" : undefined}
        onClose={() => { document.documentElement.style.overflow = ""; }}
        onClick={(e) => { if (e.target === dialogRef.current && !busy) close(); }}
        className={`m-auto max-h-[92dvh] ${status === "success" ? "w-[min(92vw,400px)]" : "w-[min(94vw,640px)]"} overflow-y-auto rounded-none border border-line bg-white p-0 text-ink shadow-[0_24px_60px_-20px_rgba(17,24,39,.35)] backdrop:bg-ink/45`}
      >
        <div className={status === "success" ? "p-4 sm:p-5" : "p-5 sm:p-7"}>
          <div className={`flex items-start gap-4 ${status === "success" ? "justify-end" : "justify-between"}`}>
            {status !== "success" && (
              <div>
                <h2 id="demo-title" className="text-3xl font-extrabold tracking-tight sm:text-[2rem]">Book a demo</h2>
                <p className="mt-1.5 text-muted">Tell us a little about your business and we&rsquo;ll set up a walkthrough.</p>
              </div>
            )}
            <button type="button" onClick={close} aria-label="Close dialog" className="-m-2 grid h-10 w-10 shrink-0 cursor-pointer place-items-center rounded-none text-ink transition-colors hover:bg-soft focus-visible:outline-2 focus-visible:outline-brand">
              <Icon name="close" />
            </button>
          </div>

          {status === "success" ? (
            <div role="status" className="px-2 pb-4 text-center">
              <SuccessCheck size={100} />
              <h3 className="mt-4 text-xl font-bold">Thank you, {submittedName}.</h3>
              <p className="mx-auto mt-2 max-w-sm break-words text-muted">We&rsquo;ve received your demo request. Our team will reach out to you at {submittedEmail}.</p>
            </div>
          ) : (
            <form ref={formRef} onSubmit={onSubmit} noValidate className="mt-4 grid gap-x-4 gap-y-5 sm:grid-cols-2">
              {status === "error" && (
                <p role="alert" className="border border-red-700/40 bg-red-50 px-4 py-3 text-sm text-red-800 sm:col-span-2">{serverError}</p>
              )}
              <div>
                <label htmlFor="demo-name" className={label}>Full Name <span aria-hidden="true" className="text-red-600">*</span></label>
                <input type="text" autoComplete="name" placeholder="Rahul Sharma" {...props("name", true)} />
                {err_("name")}
              </div>
              <div>
                <label htmlFor="demo-company" className={label}>Company Name <span aria-hidden="true" className="text-red-600">*</span></label>
                <input type="text" autoComplete="organization" placeholder="Acme Technologies" {...props("company", true)} />
                {err_("company")}
              </div>
              <div>
                <label htmlFor="demo-email" className={label}>Email Address <span aria-hidden="true" className="text-red-600">*</span></label>
                <input type="email" autoComplete="email" inputMode="email" placeholder="rahul@acme.com" {...props("email", true)} />
                {err_("email")}
              </div>
              <div>
                <label htmlFor="demo-mobile" className={label}>Mobile Number <span aria-hidden="true" className="text-red-600">*</span></label>
                <input type="tel" autoComplete="tel" inputMode="tel" placeholder="+91 98765 43210" {...props("mobile", true)} />
                {err_("mobile")}
              </div>
              <fieldset className="sm:col-span-2" aria-describedby={errors.interestedProducts ? "interestedProducts-err" : undefined}>
                <div className="mb-2 flex items-center gap-3">
                  <legend className="block text-sm font-semibold text-ink">Interested Products</legend>
                  <p className="text-xs text-muted">(Optional – select any that apply)</p>
                </div>
                <div className="grid grid-cols-2 gap-2.5">
                  {productOptions.map((o) => {
                    const on = values.interestedProducts.includes(o.value);
                    return (
                      <label
                        key={o.value}
                        className={`flex cursor-pointer items-center gap-2 border px-2.5 py-2 text-sm transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-brand ${on ? "border-brand/50 bg-brand/15 text-ink" : errors.interestedProducts ? "border-red-700 bg-blue-50" : "border-line bg-blue-50 hover:border-brand/40"
                          }`}
                      >
                        <input
                          type="checkbox"
                          name="interestedProducts"
                          value={o.value}
                          checked={on}
                          onChange={() => toggleProduct(o.value)}
                          disabled={busy}
                          aria-invalid={errors.interestedProducts ? true : undefined}
                          className="size-3.5 shrink-0 accent-brand"
                        />
                        <Icon name={o.icon} size={16} className="hidden shrink-0 text-ink min-[420px]:block" />
                        <span className="min-w-0 text-[13px] font-semibold leading-tight sm:text-sm">{o.label}</span>
                      </label>
                    );
                  })}
                </div>
                {errors.interestedProducts && <p id="interestedProducts-err" className="mt-1.5 text-sm text-red-700">{errors.interestedProducts}</p>}
              </fieldset>
              <div className="sm:col-span-2">
                <label htmlFor="demo-message" className={label}>Message / Requirements</label>
                <textarea rows={3} maxLength={1000} placeholder="e.g. Tell us about your requirements, current setup, or any specific use case." {...props("message")} />
                {err_("message")}
              </div>
              {/* honeypot */}
              <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
                <label>Website <input type="text" name="website" tabIndex={-1} autoComplete="off" /></label>
              </div>
              <div className="flex flex-col-reverse gap-3 pt-0.5 sm:col-span-2 sm:flex-row sm:justify-end">
                <button type="button" onClick={close} disabled={busy} className={buttonClasses("secondary")}>Cancel</button>
                <button type="submit" disabled={busy} aria-busy={busy} className={buttonClasses("primary", "min-w-40")}>
                  {busy ? (<><span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" aria-hidden="true" />Sending…</>) : "Request Demo"}
                </button>
              </div>
            </form>
          )}
        </div>
      </dialog>
    </DemoCtx.Provider>
  );
}
