import Image from "next/image";
import Link from "next/link";
import Icon from "./Icon";
import type { Product } from "@/lib/products";

/**
 * Product card: a small illustration in the top-left corner, then name, description and link,
 * all left-aligned. Live products open their own website in a new tab; coming-soon products open
 * their internal detail page and carry a "Coming Soon" badge. Driven entirely by product.status / liveUrl.
 */
export default function ProductTile({ product }: { product: Product }) {
  const external = product.status === "live" && Boolean(product.liveUrl);
  const className =
    "group relative flex h-full flex-col items-start border border-line bg-surface p-5 text-left shadow-[0_1px_2px_rgba(17,24,39,.04)] transition-[transform,border-color,box-shadow] duration-300 hover:-translate-y-1 hover:border-brand/40 hover:shadow-[0_16px_30px_-20px_rgba(37,99,235,.35)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand";

  const content = (
    <>
      {product.status === "coming-soon" && (
        <span className="absolute right-3 top-3 rounded-full bg-gold/25 px-2.5 py-1 text-[11px] font-bold leading-none tracking-wide text-amber-dark">
          Coming Soon
        </span>
      )}

      <span className="block h-20 w-[100px] shrink-0 overflow-hidden bg-soft">
        <Image
          src={product.image}
          alt={product.imageAlt}
          width={600}
          height={540}
          loading="lazy"
          unoptimized
          className="h-full w-full object-contain transition-transform duration-500 ease-out group-hover:scale-105"
        />
      </span>

      <span className="mt-4 block text-[17px] font-semibold leading-snug text-ink">{product.name}</span>
      <span className="mt-1 line-clamp-2 block text-sm leading-relaxed text-muted">{product.tagline}</span>

      <span className="mt-auto flex items-center gap-1.5 pt-4 text-sm font-semibold text-brand">
        Explore more
        {external && <span className="sr-only"> (opens {product.name} in a new tab)</span>}
        <Icon name="arrow" size={16} className="transition-transform duration-300 group-hover:translate-x-1" />
      </span>
    </>
  );

  return external ? (
    <a href={product.liveUrl} target="_blank" rel="noopener noreferrer" className={className}>
      {content}
    </a>
  ) : (
    <Link href={`/products/${product.slug}`} className={className}>
      {content}
    </Link>
  );
}
