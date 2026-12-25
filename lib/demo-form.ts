import { products } from "./products";

export type DemoValues = {
  name: string;
  company: string;
  email: string;
  mobile: string;
  /** Slugs of the products the visitor wants a demo of (optional, may be empty). */
  interestedProducts: string[];
  message: string;
};
export type DemoTextKey = Exclude<keyof DemoValues, "interestedProducts">;
export type DemoErrors = Partial<Record<keyof DemoValues, string>>;

export const productOptions = products.map((p) => ({ value: p.slug, label: p.name, icon: p.icon }));

export const emptyDemo: DemoValues = { name: "", company: "", email: "", mobile: "", interestedProducts: [], message: "" };

export function validateDemo(v: DemoValues): DemoErrors {
  const e: DemoErrors = {};
  if (v.name.trim().length < 2) e.name = "Please enter your full name.";
  if (v.name.length > 100) e.name = "Name is too long.";
  if (v.company.trim().length < 2) e.company = "Please enter your company name.";
  if (v.company.length > 120) e.company = "Company name is too long.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email.trim()) || v.email.length > 160) e.email = "Please enter a valid email address.";
  const digits = v.mobile.replace(/[\s()-]/g, "");
  if (!/^\+?\d{10,15}$/.test(digits)) e.mobile = "Enter a valid mobile number (10–15 digits).";
  // Products are optional: an empty list is fine, but anything selected must be a real product.
  if (v.interestedProducts.some((p) => !productOptions.some((o) => o.value === p))) e.interestedProducts = "Please choose from the listed products.";
  if (v.message.length > 1000) e.message = "Please keep your message under 1000 characters.";
  return e;
}
