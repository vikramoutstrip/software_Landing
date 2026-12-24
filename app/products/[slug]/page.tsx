import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import BookDemoButton from "@/components/BookDemoButton";
import Button from "@/components/Button";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Icon from "@/components/Icon";
import ComingSoon from "@/components/ComingSoon";
import ProductTile from "@/components/ProductTile";
import SectionHeading from "@/components/SectionHeading";
import { products } from "@/lib/products";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = products.find((x) => x.slug === slug);
  if (!p) return {};
  return {
    title: `${p.name} Software`,
    description: `${p.tagline}. ${p.description}`,
    alternates: { canonical: `/products/${p.slug}` },
    openGraph: { title: `Outstrip ${p.name}`, description: p.description, url: `/products/${p.slug}` },
  };
}

async function ProductContent({ params }: Props) {
  const { slug } = await params;
  const product = products.find((x) => x.slug === slug);
  if (!product) notFound();
  const others = products.filter((x) => x.slug !== slug);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: `Outstrip ${product.name}`,
    applicationCategory: "BusinessApplication",
    description: product.description,
    featureList: product.features,
    publisher: { "@type": "Organization", name: "Outstrip" },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <main>
        <section className="relative overflow-hidden bg-page">
          <div className="mx-auto max-w-6xl px-5 pb-36 pt-5 sm:pb-44 sm:pt-6 lg:px-8">
            <nav aria-label="Breadcrumb" className="text-left text-sm text-muted">
              <Link href="/#products" className="hover:text-brand">&larr; All products</Link>
            </nav>
            <div className="mx-auto max-w-3xl text-center">
              <SectionHeading as="h1" className="mt-2 sm:mt-0" size="lg" text={`Outstrip ${product.name}`} highlights={[{ word: product.name, style: "underline", accent: "amber" }]} />
              <p className="hand mt-3 text-3xl font-semibold text-brand sm:text-4xl">{product.tagline}</p>
              <p className="mx-auto mt-4 max-w-xl text-lg leading-relaxed text-muted">{product.description}</p>
              {product.status === "coming-soon" ? (
                <ComingSoon />
              ) : (
                <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
                  <BookDemoButton product={product.slug} className="w-full sm:w-auto">Request a Demo <Icon name="arrow" size={18} /></BookDemoButton>
                  <Button href="/#products" variant="secondary" className="w-full sm:w-auto">Browse all products</Button>
                </div>
              )}
            </div>
          </div>
          <svg className="absolute bottom-0 left-0 block h-20 w-full text-soft sm:h-28" viewBox="0 0 1440 160" preserveAspectRatio="none" aria-hidden="true">
            <path fill="currentColor" d="M0 160V120C240 40 480 0 720 0s480 40 720 120v40z" />
          </svg>
        </section>

        <section className="bg-soft pb-16 lg:pb-24">
          <div className="mx-auto max-w-5xl px-5">
            <SectionHeading size="md" text="What you get" highlights={[{ word: "get", style: "underline", accent: "amber" }]} />
            <ul className="mt-8 grid gap-4 sm:grid-cols-3">
              {product.features.map((f) => (
                <li key={f} className="flex items-start gap-3 rounded-2xl border border-line bg-surface p-5">
                  <span className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full bg-tint text-brand"><Icon name="check" size={16} /></span>
                  <span className="font-medium">{f}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="py-16 lg:py-24">
          <div className="mx-auto max-w-5xl px-5">
            <SectionHeading size="md" text="Works better together" highlights={[{ word: "together", style: "underline", accent: "teal" }]} />
            <p className="mt-2 text-muted">Every Outstrip product shares the same data. Add more whenever you&rsquo;re ready.</p>
            <ul className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
              {others.slice(0, 4).map((p) => (
                <li key={p.slug}><ProductTile product={p} /></li>
              ))}
            </ul>
          </div>
        </section>
      </main>
    </>
  );
}

/**
 * The route param is read inside Suspense so the header and footer form the instant static shell;
 * every product page is still prerendered via generateStaticParams.
 */
export default function ProductPage({ params }: Props) {
  return (
    <>
      <Header />
      <Suspense fallback={<main className="min-h-[70vh] bg-page" aria-busy="true" />}>
        <ProductContent params={params} />
      </Suspense>
      <Footer />
    </>
  );
}
