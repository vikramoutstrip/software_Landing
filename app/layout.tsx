import type { Metadata, Viewport } from "next";
import { Inter, Caveat } from "next/font/google";
import "./globals.css";
import FloatingContact from "@/components/FloatingContact";
import { DemoModalProvider } from "@/components/DemoModal";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"], display: "swap" });

const caveat = Caveat({ variable: "--font-hand", subsets: ["latin"], weight: ["600", "700"], display: "swap" });

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://outstrip.example";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Outstrip | Accounting, GST, TDS, DSC & Office Management Software",
    template: "%s | Outstrip",
  },
  description:
    "Outstrip builds integrated business software: Accounting, GST, TDS, DSC Signature, Office Management, Payroll, Inventory and CRM. One platform for your whole business.",
  keywords: ["accounting software", "GST software", "TDS software", "DSC signature", "office management software", "payroll", "Outstrip"],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: "Outstrip",
    title: "Outstrip | All your business on one platform",
    description: "Accounting, GST, TDS, DSC Signature, Office Management and more, integrated.",
    url: "/",
  },
  twitter: { card: "summary_large_image", title: "Outstrip | Business software suite" },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = { themeColor: "#f5f7fb", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${inter.variable} ${caveat.variable} antialiased`}>
      <body suppressHydrationWarning>
        <DemoModalProvider>
          {children}
          <FloatingContact />
        </DemoModalProvider>
      </body>
    </html>
  );
}
