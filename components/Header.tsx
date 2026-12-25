"use client";
import Link from "next/link";
import { useState } from "react";
import BookDemoButton from "./BookDemoButton";
import Icon from "./Icon";
import Image from "next/image";

const links = [
  { href: "/#products", label: "Products" },
  { href: "/#why", label: "Why Outstrip" },
  { href: "/#how", label: "How it works" },
  { href: "/#faq", label: "FAQ" },
  { href: "/#contact", label: "Contact" },
];

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link
      href="/"
      className={`flex shrink-0 items-center ${
        light ? "text-white" : "text-ink"
      }`}
      aria-label="Outstrip home"
    >
      <Image
        src="/logo.png"
        alt="Outstrip Logo"
        width={220}
        height={54}
        priority
        className="h-10 w-auto object-contain md:h-14"
      />
    </Link>
  );
}

export default function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 border-b border-line bg-surface/90 backdrop-blur-lg">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 lg:px-8">
        <Logo />
        <nav aria-label="Main" className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="text-sm font-medium text-muted transition hover:text-brand">
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="hidden items-center gap-3 md:flex">
          <BookDemoButton className="px-6 py-3">Book a Demo</BookDemoButton>
        </div>
        <button
          className="grid h-10 w-10 place-items-center rounded-none md:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          <Icon name={open ? "close" : "menu"} />
        </button>
      </div>
      {open && (
        <nav aria-label="Mobile" className="border-t border-line bg-surface px-5 pb-5 md:hidden">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="block border-b border-line py-3.5 font-medium text-ink"
            >
              {l.label}
            </Link>
          ))}
          <BookDemoButton className="mt-4 w-full" onClick={() => setOpen(false)}>Book a Demo</BookDemoButton>
        </nav>
      )}
    </header>
  );
}
