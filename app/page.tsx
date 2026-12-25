import Header from "@/components/Header";
import Icon from "@/components/Icon";
import BookDemoButton from "@/components/BookDemoButton";
import Button from "@/components/Button";
import Faq from "@/components/Faq";
import Footer from "@/components/Footer";
import ProductDemoVideo from "@/components/ProductDemoVideo";
import ProductTile from "@/components/ProductTile";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import SectionLabel from "@/components/SectionLabel";
import Testimonials from "@/components/Testimonials";
import { benefits, faqs, products, steps } from "@/lib/products";
import { testimonials } from "@/lib/testimonials";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://outstrip.example";

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "Organization", name: "Outstrip", url: siteUrl, description: "Integrated business software for accounting, compliance and operations." },
    {
      "@type": "ItemList",
      itemListElement: products.map((p, i) => ({
        "@type": "ListItem",
        position: i + 1,
        item: { "@type": "SoftwareApplication", name: `Outstrip ${p.name}`, applicationCategory: "BusinessApplication", description: p.description },
      })),
    },
    {
      "@type": "FAQPage",
      mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    },
  ],
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:z-[100] focus:bg-page focus:p-3">Skip to content</a>
      <div id="top" />
      <Header />
      <main id="main" className="[--arch:4rem] [--lift:1.5rem] sm:[--arch:6rem] sm:[--lift:3rem] lg:[--arch:8rem] lg:[--lift:4.5rem]">
        <section className="relative overflow-hidden bg-white" aria-labelledby="hero-title">
          <div className="relative mx-auto max-w-5xl px-5 pb-[calc(var(--arch)+4rem)] lg:pb-[calc(var(--arch)+6.5rem)] pt-12 text-center sm:pt-18 lg:pt-12">
            <h1 id="hero-title" className="hand rise text-[2.9rem] font-bold leading-[1.08] text-ink sm:text-6xl lg:text-7xl">
              All your software on{" "}
              <span className="relative isolate inline-block whitespace-nowrap px-2">
                <svg className="brush absolute inset-0 -z-10 h-full w-full" viewBox="0 0 300 80" preserveAspectRatio="none" aria-hidden="true">
                  <path fill="#fbb130" d="M8 22C4 14 22 8 60 10c60-4 140-2 210-1 22-1 28 7 24 19 5 12 2 28-6 36 4 8-18 10-48 7-70 4-150 1-200 2-26 1-36-7-30-19C3 44 12 34 8 22z" />
                </svg>
                one platform
              </span>
              .
            </h1>
            <p className="hand rise mt-5 text-[1.7rem] font-semibold leading-snug text-ink/80 sm:text-4xl lg:text-5xl" style={{ animationDelay: ".12s" }}>
              Simple, powerful, and{" "}
              <span className="relative inline-block">
                built for your business

                <svg
                  className="underline-draw absolute -bottom-1 left-1/2 h-4 w-[90%] -translate-x-1/2 text-[#03af89] sm:-bottom-1 sm:h-4"
                  viewBox="0 0 300 20"
                  preserveAspectRatio="none"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M3 12C40 4 80 16 130 9s90-3 167 2"
                    pathLength="1"
                    stroke="currentColor"
                    strokeWidth="6"
                    strokeLinecap="round"
                    vectorEffect="non-scaling-stroke"
                  />
                </svg>
              </span>
              .
            </p>

            <div className="rise relative mt-12 flex flex-col items-center justify-center gap-3 sm:flex-row" style={{ animationDelay: ".24s" }}>
              <Button href="#products" className="w-full sm:w-auto">Explore Products <Icon name="arrow" size={18} /></Button>
              <BookDemoButton variant="secondary" className="w-full sm:w-auto">Request a Demo</BookDemoButton>
              {/* hand-drawn arrow + note */}
              <div className="hand pointer-events-none absolute left-1/2 top-14 ml-44 hidden whitespace-nowrap text-left text-2xl text-blue-900/70 lg:block" aria-hidden="true">
                <svg className="mb-1 ml-1 h-10 w-14 rotate-180" viewBox="0 0 56 40" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 4c22 0 40 6 44 28M40 24l8 9 6-10" />
                </svg>
                we&rsquo;d love to show you around
              </div>
            </div>
          </div>
        </section>

        {/* PRODUCTS */}
        <section id="products" className="relative flow-root bg-curve pb-20 lg:pb-28" aria-labelledby="products-title">
          <div className="pointer-events-none absolute inset-x-0 bottom-full h-(--arch) overflow-hidden" aria-hidden="true">
            <div
              className="absolute bottom-0 left-1/2 h-full w-[150%] -translate-x-1/2 bg-curve sm:w-[115%] lg:w-[104%]"
              style={{ borderRadius: "50% 50% 0 0 / 100% 100% 0 0" }}
            />
          </div>
          <div className="relative mx-auto max-w-6xl px-5 lg:px-8" style={{ marginTop: "calc(var(--lift) * -1)" }}>
            {/* hand-drawn arrow pointing at the section heading */}
            <svg className="pointer-events-none absolute -top-24 left-[15%] z-10 hidden h-36 w-24 text-line xl:block" viewBox="0 0 177 265" fill="currentColor" aria-hidden="true">
              <path d="M31.6609 252.913C26.9982 250.913 22.3461 248.492 17.4805 247.088C15.266 246.47 11.1171 246.988 10.217 248.494C8.08411 251.854 10.6409 254.327 14.0978 255.293C21.7134 257.419 29.3655 259.384 37.0227 261.4C38.6394 261.816 40.381 261.905 41.8624 262.544C48.8485 265.729 51.589 264.249 51.6232 256.693C51.6948 246.877 51.7664 237.061 51.1101 227.318C50.9342 225.028 48.1646 221.475 46.1268 221.048C41.838 220.165 40.7551 224.049 40.6913 227.622C40.6113 232.613 40.7392 237.584 40.8094 244.081C31.5548 232.362 25.3988 220.65 21.0472 208.075C3.36551 157.123 10.508 108.155 34.2655 60.992C41.1492 47.3499 51.8891 37.1 67.8978 34.4025C71.6673 33.7645 75.5975 34.2119 80.6821 34.1246C71.8231 46.9145 65.6677 59.4348 63.7071 73.4778C62.6592 80.8731 62.209 88.4712 62.7883 95.8617C63.5022 104.603 67.3931 112.03 76.5993 114.836C85.9718 117.731 94.073 114.72 100.476 107.84C110.145 97.3823 114.054 84.4564 114.19 70.543C114.389 53.5809 107.61 39.8323 93.0418 29.5878C116.93 6.38264 144.856 -0.0207063 176.447 6.11382C176.552 5.57892 176.651 4.99207 176.755 4.45717C174.852 3.8076 173.038 2.99186 171.052 2.5604C141.042 -4.04644 114.348 2.60123 91.2768 22.945C88.3332 25.5463 86.0505 26.3509 82.0166 25.3893C67.1178 21.8392 53.5625 25.9706 42.3548 35.7427C35.6875 41.5477 29.238 48.485 25.2888 56.2745C-0.071148 106.325 -7.95309 158.409 11.3911 212.342C16.4024 226.267 24.5595 239.092 31.5672 253.027L31.6609 252.913ZM86.514 37.3197C113.807 53.0095 106.726 91.0091 92.2112 103.419C82.6314 111.612 71.9181 107.383 70.3013 94.3259C67.7364 73.3384 74.1647 54.6013 86.5088 37.2678L86.514 37.3197Z" />
            </svg>
            <Reveal className="mx-auto max-w-2xl text-center">
              <p className="text-sm font-semibold uppercase tracking-widest text-brand">Our software suite</p>
              <h2 id="products-title" className="mt-3 text-2xl font-extrabold tracking-tight sm:text-3xl">Powerful Software for Every Business Need.</h2>
            </Reveal>
            <ul className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
              {products.map((p, i) => (
                <li key={p.slug}>
                  <Reveal delay={(i % 4) * 70} className="h-full">
                    <ProductTile product={p} />
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* PRODUCT DEMO VIDEO */}
        <section className="bg-white py-16 lg:py-24" aria-labelledby="demo-video-title">
          <div className="mx-auto max-w-5xl px-5 text-center lg:px-8">
            <Reveal>
              <SectionHeading id="demo-video-title" size="md" align="center" text="AI-powered software for smarter businesses." highlights={[{ word: "AI-powered", style: "underline", accent: "amber" }]} />
            </Reveal>
            <div className="mt-10 lg:mt-12">
              <ProductDemoVideo src="/videos/OfficeAccounts_Product_Showcase.mp4" type="video/mp4" aspect="16 / 9" label="Outstrip software demonstration video" />
            </div>
            <p className="mx-auto mt-8 max-w-2xl text-sm leading-relaxed text-muted">
              Discover how our software simplifies your daily operations, automates workflows, and helps your business grow.
            </p>
          </div>
        </section>

        {/* WHY */}
        <section id="why" className="topo-bg py-20 lg:py-28">
          <div className="mx-auto max-w-7xl px-5 lg:px-8">
            <Reveal className="max-w-2xl">
              <p className="text-sm font-semibold uppercase tracking-widest text-brand">Why Outstrip</p>
              <SectionHeading className="mt-2" size="md" text="Enterprise-grade software, without enterprise complexity." highlights={[{ word: "Enterprise-grade", style: "circle", accent: "teal" }, { word: "complexity", style: "underline", accent: "amber" }]} />
            </Reveal>
            <div className="mt-12 grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
              {benefits.map((b, i) => (
                <Reveal key={b.title} delay={(i % 3) * 80}>
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-surface text-brand"><Icon name={b.icon} /></span>
                  <h3 className="mt-4 text-lg font-bold">{b.title}</h3>
                  <p className="mt-2 leading-relaxed text-muted">{b.text}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* HOW */}
        <section id="how" className="bg-white py-20 lg:py-28">
          <div className="mx-auto max-w-7xl px-5 lg:px-8">
            <Reveal className="mx-auto max-w-3xl text-center">
              <p className="text-sm font-semibold uppercase tracking-widest text-brand">How it works</p>
              <SectionHeading className="mt-2" size="md" align="center" text="From first call to go-live, we stay with you." highlights={[{ word: "go-live", style: "marker", accent: "amber" }, { word: "stay", style: "dot", accent: "plum" }]} />
            </Reveal>
            <ol className="mt-14 grid gap-6 md:grid-cols-3">
              {steps.map((s, i) => (
                <Reveal key={s.title} delay={i * 100}>
                  <li className="h-full border border-line bg-soft p-7 list-none">
                    <span className="text-5xl font-extrabold text-brand/35">0{i + 1}</span>
                    <h3 className="mt-3 text-xl font-bold">{s.title}</h3>
                    <p className="mt-2 text-muted">{s.text}</p>
                  </li>
                </Reveal>
              ))}
            </ol>
          </div>
        </section>

        <Testimonials items={testimonials} />

        <section id="faq" className="bg-white py-20 lg:py-28" aria-labelledby="faq-title">
          <div className="mx-auto grid max-w-7xl gap-12 px-5 lg:grid-cols-[5fr_7fr] lg:gap-16 lg:px-8">
            <Reveal>
              <SectionHeading id="faq-title" className="mt-3" size="lg" text="Questions We Get Often" highlights={[{ word: "Often", style: "dot", accent: "red" }]} />
              <div className="mt-10 max-w-md bg-tint p-7">
                <h3 className="text-xl font-bold">Still have a question?</h3>
                <p className="mt-2 text-muted">Our team is ready to assist you with anything you need.</p>
                <BookDemoButton className="mt-6">Book a Demo <Icon name="arrow" size={18} /></BookDemoButton>
              </div>
            </Reveal>
            <Reveal delay={100}>
              <Faq items={faqs} />
            </Reveal>
          </div>
        </section>

        {/* CTA / CONTACT */}
        <section id="contact" className="arcs-bg py-20 lg:py-28">
          <div className="mx-auto max-w-3xl px-5 text-center">
            <SectionHeading size="lg" align="center" sparks="amber" text="Unleash your growth potential." highlights={[{ word: "growth potential", style: "color", accent: "teal" }]} />
            <p className="mx-auto mt-5 max-w-xl text-lg text-muted">Talk to an Outstrip advisor and see the right products for your business in a personalised demo.</p>
            <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <BookDemoButton className="w-full sm:w-auto">Book a Demo <Icon name="arrow" size={18} /></BookDemoButton>
              <Button href="#products" variant="secondary" className="w-full sm:w-auto">Explore Products</Button>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
