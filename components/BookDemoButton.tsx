"use client";
import type { ReactNode } from "react";
import { buttonClasses } from "./Button";
import { useDemoModal } from "./DemoModal";

/** Any "Book a demo" / "Request a demo" call to action. Opens the demo modal. */
export default function BookDemoButton({
  children = "Book a Demo",
  variant = "primary",
  className = "",
  product,
  onClick,
}: {
  children?: ReactNode;
  variant?: "primary" | "secondary";
  className?: string;
  /** Preselect a product (slug) in the form. */
  product?: string;
  onClick?: () => void;
}) {
  const { openDemo } = useDemoModal();
  return (
    <button
      type="button"
      aria-haspopup="dialog"
      onClick={() => {
        onClick?.();
        openDemo(product);
      }}
      className={buttonClasses(variant, className)}
    >
      {children}
    </button>
  );
}
