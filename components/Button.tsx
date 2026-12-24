import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

type Variant = "primary" | "secondary";

/** Shared square-cornered button styling. Use directly on <button>/<a>/<Link> or via <Button>. */
export function buttonClasses(variant: Variant = "primary", className = "") {
  const base =
    "inline-flex items-center justify-center gap-2 rounded-none border px-7 py-3.5 text-[15px] font-semibold leading-none transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand disabled:cursor-not-allowed disabled:opacity-60";
  const tone =
    variant === "primary"
      ? "border-brand bg-brand text-white hover:border-brand-dark hover:bg-brand-dark"
      : "border-line bg-soft text-brand hover:border-brand hover:bg-white";
  return `${base} ${tone} ${className}`.trim();
}

type Common = { variant?: Variant; className?: string; children: ReactNode };

export default function Button(
  props: Common & ({ href: string } & Omit<ComponentProps<typeof Link>, "href" | "className" | "children"> | ({ href?: undefined } & Omit<ComponentProps<"button">, "className" | "children">)),
) {
  const { variant, className, children, ...rest } = props;
  const cls = buttonClasses(variant, className);
  if ("href" in rest && rest.href !== undefined) {
    return <Link {...(rest as ComponentProps<typeof Link>)} className={cls}>{children}</Link>;
  }
  return <button type="button" {...(rest as ComponentProps<"button">)} className={cls}>{children}</button>;
}
