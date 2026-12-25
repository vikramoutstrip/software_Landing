import nodemailer from "nodemailer";
import path from "node:path";
import { productOptions, type DemoValues } from "./demo-form";
import { oneLine, renderCompanyEmail, renderVisitorEmail, type DemoEmailData } from "./email-templates";
import { site } from "./site";

/**
 * Server-side env vars:
 *   SMTP_HOST, SMTP_PORT (default 587), SMTP_SECURE ("true" for port 465),
 *   SMTP_USER, SMTP_PASS, SMTP_FROM (optional, defaults to SMTP_USER),
 *   COMPANY_INBOX (where demo requests are delivered).
 * Optional, shown in the visitor email: NEXT_PUBLIC_CONTACT_EMAIL, NEXT_PUBLIC_CONTACT_PHONE, NEXT_PUBLIC_SITE_URL.
 */
function config() {
  const { SMTP_HOST, SMTP_USER, SMTP_PASS, COMPANY_INBOX } = process.env;
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS || !COMPANY_INBOX) return null;
  const port = Number(process.env.SMTP_PORT) || 587;
  return {
    transport: { host: SMTP_HOST, port, secure: process.env.SMTP_SECURE === "true" || port === 465, auth: { user: SMTP_USER, pass: SMTP_PASS } },
    from: process.env.SMTP_FROM || SMTP_USER,
    companyInbox: COMPANY_INBOX,
  };
}

// The logo is embedded as an inline attachment, so it shows without remote-image loading or a public URL.
const LOGO_CID = "outstrip-logo@email";
const logoAttachment = { filename: "outstrip-logo.png", path: path.join(process.cwd(), "public", "email", "logo.png"), cid: LOGO_CID };

/**
 * Sends the company notification and the customer confirmation as two separate emails.
 * Never throws: a mail failure is logged and must not affect the already-saved request.
 */
export async function sendDemoRequestEmails(id: string, v: DemoValues): Promise<void> {
  const cfg = config();
  if (!cfg) {
    console.warn("Demo request email skipped: SMTP_HOST, SMTP_USER, SMTP_PASS and COMPANY_INBOX are not all set.");
    return;
  }
  const transporter = nodemailer.createTransport({ ...cfg.transport, connectionTimeout: 10_000, greetingTimeout: 10_000, socketTimeout: 15_000 });
  const name = oneLine(v.name);
  const email = oneLine(v.email);

  const data: DemoEmailData = {
    requestId: id,
    name,
    company: v.company,
    email,
    mobile: v.mobile,
    products: v.interestedProducts.map((slug) => productOptions.find((o) => o.value === slug)?.label ?? slug),
    message: v.message,
  };
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL;
  const opts = { logoSrc: `cid:${LOGO_CID}`, contact: { email: site.email, phone: site.phone, website: siteUrl } };
  const company = renderCompanyEmail(data, opts);
  const visitor = renderVisitorEmail(data, opts);

  const results = await Promise.allSettled([
    transporter.sendMail({
      from: cfg.from,
      to: cfg.companyInbox,
      replyTo: { name, address: email },
      subject: company.subject,
      text: company.text,
      html: company.html,
      attachments: [logoAttachment],
    }),
    transporter.sendMail({
      from: cfg.from,
      to: { name, address: email },
      subject: visitor.subject,
      text: visitor.text,
      html: visitor.html,
      attachments: [logoAttachment],
    }),
  ]);

  const labels = ["company notification", "customer confirmation"];
  results.forEach((r, i) => {
    if (r.status === "rejected") console.error(`Demo request ${id}: failed to send ${labels[i]} email`, r.reason);
  });
  transporter.close();
}
