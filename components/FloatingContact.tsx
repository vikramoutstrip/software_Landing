import Icon from "./Icon";
import { site } from "@/lib/site";

type Item = { key: string; label: string; icon: string; href?: string; external?: boolean };

/**
 * Fixed right-edge contact rail. Items without a configured value in lib/site.ts
 * are omitted, so the rail never links to placeholder details.
 */
export default function FloatingContact() {
  const items: Item[] = [
    { key: "linkedin", label: "LinkedIn", icon: "linkedin", href: site.linkedin, external: true },
    { key: "call", label: "Call Us", icon: "phone", href: site.phoneHref },
    { key: "email", label: "Email Us", icon: "mail", href: site.email ? `mailto:${site.email}` : undefined },
    { key: "facebook", label: "Facebook", icon: "facebook", href: site.facebook, external: true },
    { key: "youtube", label: "YouTube", icon: "youtube", href: site.youtube, external: true },
    { key: "whatsapp", label: "WhatsApp", icon: "whatsapp", href: site.whatsappHref, external: true },
  ];
  const visible = items.filter((i) => i.href);
  if (!visible.length) return null;

  return (
    <nav aria-label="Contact and social links" className="fixed right-0 top-1/2 z-40 -translate-y-1/2">
      <ul>
        {visible.map((i) => (
          <li key={i.key} className="relative h-12 w-12 border-b border-white/15 bg-brand last:border-b-0">
            {/* The slot above is a fixed 48px square, so expanding never shifts layout. The link grows to the left. */}
            <a
              href={i.href}
              {...(i.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              aria-label={i.label}
              className="fc-item absolute right-0 top-0 flex h-12 w-max items-center bg-brand text-white outline-none focus-visible:z-10 focus-visible:outline-2 focus-visible:outline-offset-[-3px] focus-visible:outline-white"
            >
              <span className="fc-label">
                <span className="overflow-hidden whitespace-nowrap text-sm font-semibold">
                  <span className="block pl-4 pr-1">{i.label}</span>
                </span>
              </span>
              <span className="grid h-12 w-12 shrink-0 place-items-center"><Icon name={i.icon} size={22} /></span>
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
