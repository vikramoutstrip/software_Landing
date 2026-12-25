import Link from "next/link";
import Icon from "./Icon";
import NewsletterForm from "./NewsletterForm";
import { products } from "@/lib/products";
import { site } from "@/lib/site";
import Image from "next/image";

const offices = [
  { name: "Jaipur Office", address: "122/191 Opp. Tarani Hospital, Near Vijay Path, Mansarovar, Jaipur - 302020" },
];
const phones = ["+91-9785566636", "+91-8769006030"];

const socials = [
  { label: "LinkedIn", href: site.linkedin, icon: "linkedin" },
  { label: "Facebook", href: site.facebook, icon: "facebook" },
  { label: "YouTube", href: site.youtube, icon: "youtube" },
  { label: "WhatsApp", href: site.whatsappHref, icon: "whatsapp" },
].filter((s) => s.href);

const col = "lg:border-l lg:border-white/15 lg:pl-5";
const link = "block text-[15px] leading-5 text-white/85 transition-colors hover:text-white";
const h = "text-xl font-semibold leading-7 text-white";

export default function Footer() {
  return (
    <footer className="bg-footer text-white">
      <div className="mx-auto max-w-[1600px] px-5 pt-12 sm:px-8 lg:px-10">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[254fr_179fr_151fr_287fr_371fr] lg:gap-0 lg:pb-1">
          <div className="lg:pr-3">
            <Link
              href="/"
              aria-label="Outstrip home"
              className="inline-flex items-center"
            >
              <Image
                src="/logo.png"
                alt="Outstrip Logo"
                width={220}
                height={54}
                className="h-14 w-auto object-contain"
              />
            </Link>

            <p className="mt-2 max-w-[19rem] text-[15px] leading-[22px] text-white/90">
              Integrated software for accounting, compliance and office operations.
            </p>
          </div>

          <nav aria-label="Products" className={col}>
            <h3 className={h}>Products</h3>
            <ul className="mt-3.5 space-y-[10px] pl-0.5">
              {products.map((p) => (
                <li key={p.slug}><Link href={`/products/${p.slug}`} className={link}>{p.name}</Link></li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Company" className={col}>
            <h3 className={h}>Company</h3>
            <ul className="mt-3.5 space-y-[10px] pl-1">
              <li><Link href="/#why" className={link}>Why Outstrip</Link></li>
              <li><Link href="/#how" className={link}>How it works</Link></li>
              <li><Link href="/#faq" className={link}>FAQ</Link></li>
              <li><Link href="/#contact" className={link}>Contact</Link></li>
            </ul>
          </nav>

          <div className={col}>
            <h3 className={h}>Contact us</h3>
            <ul className="mt-3 space-y-2.5">
              {offices.map((o) => (
                <li key={o.name} className="flex gap-3.5">
                  <Icon name="pin" size={20} className="mt-0.5 shrink-0 text-tint" />
                  <div className="max-w-[13rem]">
                    <p className="text-base font-semibold leading-5 text-white">{o.name}</p>
                    <p className="mt-0.5 text-[13px] leading-[17px] text-white/90">{o.address}</p>
                  </div>
                </li>
              ))}
              <li className="flex gap-3.5">
                <Icon name="phone" size={20} className="mt-0.5 shrink-0 text-tint" />
                <div>
                  <p className="text-base font-semibold leading-5 text-white">Call us</p>
                  {phones.map((n) => (
                    <a key={n} href={`tel:${n.replace(/[^\d+]/g, "")}`} className="mt-0.5 block text-[15px] leading-[19px] text-white/90 hover:text-white">{n}</a>
                  ))}
                </div>
              </li>
            </ul>
          </div>

          <div className={`${col} lg:pr-0`}>
            <h3 className="text-2xl font-semibold leading-7 text-white">Stay connected</h3>
            <p className="mt-3 text-[15px] leading-5 text-white/90">Get product updates and news from Outstrip.</p>
            <NewsletterForm />
            {socials.length > 0 && (
              <ul className="mt-1 flex gap-4">
                {socials.map((s) => (
                  <li key={s.label}>
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={s.label}
                      className="grid size-9 place-items-center rounded-full border border-white/60 text-white transition-colors hover:border-white hover:bg-white/10"
                    >
                      <Icon name={s.icon} size={17} />
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
      <div className="mx-auto mt-8 max-w-[1600px] px-5 sm:px-8 lg:px-10">
        <div className="border-t border-white/15 py-5 text-center text-[15px] text-white/90">© 2026 Outstrip. All rights reserved.</div>
      </div>
    </footer>
  );
}
