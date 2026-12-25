export type ProductStatus = "live" | "coming-soon";

export type Product = {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  icon: string;
  /** Card illustration under /public (WebP, 600x540). */
  image: string;
  imageAlt: string;
  color: string;
  features: string[];
  /** "live" products link straight to liveUrl (new tab); "coming-soon" ones open their detail page. */
  status: ProductStatus;
  liveUrl?: string;
};

export const products: Product[] = [
  {
    slug: "office-accounts",
    name: "Office Accounts",
    tagline: "Books that balance themselves",
    description:
      "Double-entry accounting with bank reconciliation, invoicing, multi-branch ledgers and real-time financial statements.",
    icon: "ledger",
    image: "/products/accounting.webp",
    imageAlt: "Illustration of financial reports with bar and pie charts, a calculator, a pen and gold coins for Outstrip Accounting",
    color: "#2563eb",
    features: ["Bank reconciliation", "Invoicing & billing", "P&L and balance sheet"],
    status: "live",
    liveUrl: "https://officeaccounts.com/Home",
  },
  {
    slug: "pdf-signer",
    name: "Professional PDF Signer",
    tagline: "Sign anything, legally",
    description:
      "Digital Signature Certificate tools for signing PDFs and filings in bulk, with token management and audit trails.",
    icon: "signature",
    image: "/products/dsc-signature.webp",
    imageAlt: "Illustration of a signed document with a USB digital signature token and a gold certificate seal for Outstrip DSC Signature",
    color: "#2563eb",
    features: ["Bulk PDF signing", "USB token support", "Tamper-proof audit trail"],
    status: "live",
    liveUrl: "https://pdfsigner.mycreditdost.com/",
  },
  {
    slug: "office-management",
    name: "Office Management",
    tagline: "One workspace for every team",
    description:
      "Attendance, tasks, documents, assets and approvals together, so your office runs without chasing people.",
    icon: "building",
    image: "/products/office-management.webp",
    imageAlt: "Illustration of an office desk with a dashboard on a monitor, sticky notes, a coffee mug and a plant for Outstrip Office Management",
    color: "#2563eb",
    features: ["Attendance & leave", "Tasks & approvals", "Document vault"],
    status: "coming-soon",
  },
  {
    slug: "gst",
    name: "GST",
    tagline: "Always return-ready",
    description:
      "Generate GSTR-1, GSTR-3B and e-invoices straight from your books, with input-credit matching and filing reminders.",
    icon: "receipt",
    image: "/products/gst.webp",
    imageAlt: "Illustration of a GST tax invoice with a percentage badge, a verified check mark and gold coins for Outstrip GST",
    color: "#2563eb",
    features: ["GSTR-1 / 3B filing", "E-invoice & e-way bill", "ITC reconciliation"],
    status: "coming-soon",
  },
  {
    slug: "tds",
    name: "TDS",
    tagline: "Deduct, deposit, file",
    description:
      "Calculate TDS by section, track challans, prepare 24Q/26Q returns and issue Form 16/16A without spreadsheets.",
    icon: "percent",
    image: "/products/tds.webp",
    imageAlt: "Illustration of a rupee banknote being trimmed by scissors beside a due-date calendar and coins for Outstrip TDS",
    color: "#2563eb",
    features: ["Section-wise calculation", "24Q / 26Q returns", "Form 16 / 16A"],
    status: "coming-soon",
  },
  {
    slug: "taxcomply",
    name: "TaxComply",
    tagline: "Simplifying tax compliance",
    description:
      "A centralized tax compliance solution for government bodies and organizations to manage TDS, GST TDS, challans, filing deadlines, and hierarchical compliance reporting.",
    icon: "shield",
    image: "/products/taxcomply.webp",
    imageAlt: "Illustration of a government building with tax documents, a compliance checklist and a deadline calendar for Outstrip TaxComply",
    color: "#2563eb",
    features: ["TDS & GST TDS Management", "Compliance Tracking", "Hierarchical Reports"],
    status: "coming-soon",
  },
];

export const benefits = [
  {
    icon: "layers",
    title: "One platform, no silos",
    text: "Every app shares the same customers, ledgers and users. Enter data once and it flows everywhere.",
  },
  {
    icon: "shield",
    title: "Compliance built in",
    text: "GST, TDS and DSC workflows follow current Indian regulations and are updated as rules change.",
  },
  {
    icon: "bolt",
    title: "Fast to start",
    text: "Import from Excel or Tally-style data and be productive in days, not months.",
  },
  {
    icon: "lock",
    title: "Secure by default",
    text: "Encrypted data, role-based access and daily backups protect your business records.",
  },
  {
    icon: "chart",
    title: "Live reporting",
    text: "Dashboards that update as you work, so decisions never wait for month-end.",
  },
  {
    icon: "support",
    title: "People who answer",
    text: "Onboarding, training and support from the team that builds the software.",
  },
];

export const steps = [
  { title: "Tell us your needs", text: "A 30-minute call to map your processes and pick the right apps." },
  { title: "We set it up", text: "Data migration, configuration and user accounts, done for you." },
  { title: "Your team goes live", text: "Hands-on training and priority support through the first months." },
];

export const faqs = [
  {
    q: "Can I start with one product and add more later?",
    a: "Yes. Each Outstrip product works on its own and connects to the others when you add them, with no re-entry of data.",
  },
  {
    q: "Is Outstrip suitable for CA firms and accountants?",
    a: "Yes. Multi-client accounting, GST, TDS and DSC signing are designed for professionals managing many entities.",
  },
  {
    q: "Do you help migrate existing data?",
    a: "Our team imports masters, opening balances and transactions from Excel and common accounting software.",
  },
  {
    q: "Is my data secure?",
    a: "Data is encrypted in transit and at rest, access is role-based, and backups run daily.",
  },
  {
    q: "How do I get a demo?",
    a: "Use the Book a demo button and we'll schedule a walkthrough tailored to your business.",
  },
];
