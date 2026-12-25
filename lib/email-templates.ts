/**
 * HTML + plain-text email templates for the "Book a demo" form.
 * Pure functions (no I/O, no app imports) so they can be previewed and tested on their own.
 * Table layout + inline CSS only, for Gmail / Outlook / Apple Mail compatibility.
 */

// Brand tokens (mirrors :root in app/globals.css).
const C = { brand: "#2563eb", ink: "#111827", muted: "#475569", line: "#dbe3ef", page: "#f5f7fb", soft: "#f8fafc", tint: "#eff6ff" };
const FONT = "Inter, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif";

export type DemoEmailData = {
  requestId: string;
  name: string;
  company: string;
  email: string;
  mobile: string;
  /** Human-readable product names (already resolved from slugs). */
  products: string[];
  message: string;
};

export type EmailContact = { email?: string; phone?: string; website?: string };

/** `cid:` reference (attachment) in production, a data/file URL in previews. */
export type EmailOptions = { logoSrc: string; contact?: EmailContact; year?: number };

export type RenderedEmail = { subject: string; html: string; text: string };

/** Strip control characters (incl. CR/LF) so user input can never inject mail headers. */
export const oneLine = (s: string) => s.replace(/[\u0000-\u001f\u007f]+/g, " ").trim();
const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
const escMultiline = (s: string) => esc(s.replace(/\r\n?/g, "\n").trim()).replace(/\n/g, "<br>");
export const firstName = (name: string) => oneLine(name).split(/\s+/)[0] ?? "";

function shell(o: { title: string; preheader: string; body: string; footer: string; logoSrc: string; year: number }) {
  return `<!DOCTYPE html>
<html lang="en" xmlns="http://www.w3.org/1999/xhtml">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="x-apple-disable-message-reformatting">
<meta name="color-scheme" content="light">
<title>${esc(o.title)}</title>
</head>
<body style="margin:0;padding:0;background-color:${C.page};">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;color:transparent;mso-hide:all;">${esc(o.preheader)}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="${C.page}" style="background-color:${C.page};">
  <tr><td align="center" style="padding:24px 12px;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="width:100%;max-width:600px;">
      <tr><td style="background-color:${C.brand};height:4px;line-height:4px;font-size:0;" bgcolor="${C.brand}">&nbsp;</td></tr>
      <tr><td bgcolor="#ffffff" style="background-color:#ffffff;border-left:1px solid ${C.line};border-right:1px solid ${C.line};padding:22px 28px;border-bottom:1px solid ${C.line};">
        <img src="${o.logoSrc}" width="150" height="50" alt="Outstrip" style="display:block;border:0;outline:none;width:150px;height:auto;max-width:100%;">
      </td></tr>
      <tr><td bgcolor="#ffffff" style="background-color:#ffffff;border-left:1px solid ${C.line};border-right:1px solid ${C.line};padding:28px 28px 32px;font-family:${FONT};color:${C.ink};">
${o.body}
      </td></tr>
      <tr><td bgcolor="${C.soft}" style="background-color:${C.soft};border:1px solid ${C.line};padding:18px 28px;font-family:${FONT};font-size:12px;line-height:18px;color:${C.muted};">
        ${o.footer}<br>&copy; ${o.year} Outstrip. All rights reserved.
      </td></tr>
    </table>
  </td></tr>
</table>
</body>
</html>`;
}

/** One stacked label/value block: stays readable on narrow screens without media queries. */
function field(label: string, valueHtml: string) {
  return `        <tr><td style="padding:12px 0;border-top:1px solid ${C.line};font-family:${FONT};">
          <div style="font-size:11px;line-height:16px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:${C.muted};">${esc(label)}</div>
          <div style="font-size:15px;line-height:23px;color:${C.ink};word-break:break-word;">${valueHtml}</div>
        </td></tr>`;
}

function button(href: string, label: string) {
  return `<table role="presentation" cellpadding="0" cellspacing="0" border="0"><tr>
          <td bgcolor="${C.brand}" style="background-color:${C.brand};">
            <a href="${esc(href)}" style="display:inline-block;padding:13px 26px;font-family:${FONT};font-size:15px;font-weight:700;line-height:15px;color:#ffffff;text-decoration:none;">${esc(label)}</a>
          </td>
        </tr></table>`;
}

/** Email #1: internal notification to COMPANY_INBOX. Empty optional fields are hidden. */
export function renderCompanyEmail(d: DemoEmailData, o: EmailOptions): RenderedEmail {
  const name = oneLine(d.name);
  const company = oneLine(d.company);
  const email = oneLine(d.email);
  const mobile = oneLine(d.mobile);
  const products = d.products.map(oneLine).filter(Boolean);
  const message = d.message.trim();
  const mobileHref = `tel:${mobile.replace(/[^\d+]/g, "")}`;

  const rows = [
    field("Full name", esc(name)),
    field("Company", esc(company)),
    field("Email", `<a href="mailto:${esc(email)}" style="color:${C.brand};text-decoration:none;">${esc(email)}</a>`),
    field("Mobile", `<a href="${esc(mobileHref)}" style="color:${C.brand};text-decoration:none;">${esc(mobile)}</a>`),
    products.length ? field("Interested products", products.map((p) => esc(p)).join("<br>")) : "",
    message ? field("Message", escMultiline(message)) : "",
  ].filter(Boolean);

  const body = `        <h1 style="margin:0 0 6px;font-family:${FONT};font-size:24px;line-height:30px;font-weight:800;color:${C.ink};">New demo request</h1>
        <p style="margin:0 0 20px;font-family:${FONT};font-size:14px;line-height:22px;color:${C.muted};">Someone just asked for a demo on the Outstrip website.</p>
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="${C.tint}" style="background-color:${C.tint};margin-bottom:8px;"><tr><td style="padding:10px 14px;font-family:${FONT};font-size:12px;line-height:18px;color:${C.muted};">
          Request ID <span style="font-family:Consolas,'Courier New',monospace;color:${C.ink};word-break:break-all;">${esc(oneLine(d.requestId))}</span>
        </td></tr></table>
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
${rows.join("\n")}
          <tr><td style="padding:22px 0 0;border-top:1px solid ${C.line};">${button(`mailto:${email}`, `Reply to ${firstName(name) || "visitor"}`)}</td></tr>
        </table>`;

  const html = shell({
    title: "New demo request",
    preheader: `${name} from ${company} requested a demo.`,
    body,
    footer: "Sent automatically by the Outstrip website demo form. Replying goes to the visitor.",
    logoSrc: o.logoSrc,
    year: o.year ?? new Date().getFullYear(),
  });

  const text = [
    "NEW DEMO REQUEST",
    "",
    `Request ID: ${oneLine(d.requestId)}`,
    `Full name: ${name}`,
    `Company: ${company}`,
    `Email: ${email}`,
    `Mobile: ${mobile}`,
    products.length ? `Interested products: ${products.join(", ")}` : "",
    message ? `\nMessage:\n${message}` : "",
    "",
    "Reply to this email to respond to the visitor.",
  ].filter((l, i, a) => l !== "" || a[i - 1] !== "").join("\n");

  return { subject: `New demo request: ${name} (${company})`, html, text };
}

/** Email #2: confirmation to the visitor. */
export function renderVisitorEmail(d: DemoEmailData, o: EmailOptions): RenderedEmail {
  const first = firstName(d.name);
  const products = d.products.map(oneLine).filter(Boolean);
  const c = o.contact ?? {};

  const productBlock = products.length
    ? `        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="${C.tint}" style="background-color:${C.tint};margin:22px 0 0;"><tr><td style="padding:16px 18px;font-family:${FONT};">
          <div style="font-size:11px;line-height:16px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:${C.muted};">Products you&rsquo;re interested in</div>
          <table role="presentation" cellpadding="0" cellspacing="0" border="0" style="margin-top:8px;">
${products.map((p) => `            <tr><td style="padding:2px 10px 2px 0;font-size:15px;line-height:22px;color:${C.brand};" valign="top">&#9679;</td><td style="padding:2px 0;font-size:15px;line-height:22px;color:${C.ink};">${esc(p)}</td></tr>`).join("\n")}
          </table>
        </td></tr></table>`
    : "";

  const link = (href: string, label: string) => `<a href="${esc(href)}" style="color:${C.brand};text-decoration:none;">${esc(label)}</a>`;
  const contactLines = [
    c.email ? `Email: ${link(`mailto:${c.email}`, c.email)}` : "",
    c.phone ? `Phone: ${link(`tel:${c.phone.replace(/[^\d+]/g, "")}`, c.phone)}` : "",
    c.website ? `Website: ${link(c.website, c.website.replace(/^https?:\/\//, ""))}` : "",
  ].filter(Boolean);
  const contactBlock = contactLines.length
    ? `        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin-top:26px;"><tr><td style="padding-top:18px;border-top:1px solid ${C.line};font-family:${FONT};">
          <div style="font-size:11px;line-height:16px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:${C.muted};">Need to reach us sooner?</div>
          <div style="margin-top:6px;font-size:15px;line-height:26px;color:${C.ink};">${contactLines.join("<br>")}</div>
        </td></tr></table>`
    : "";

  const body = `        <h1 style="margin:0 0 14px;font-family:${FONT};font-size:24px;line-height:32px;font-weight:800;color:${C.ink};">Thank you, ${esc(first)}!</h1>
        <p style="margin:0;font-family:${FONT};font-size:16px;line-height:26px;color:${C.muted};">We&rsquo;ve received your demo request. Our team will contact you soon.</p>
${productBlock}
${contactBlock}`;

  const html = shell({
    title: "We've received your demo request",
    preheader: "Our team will contact you soon.",
    body,
    footer: "You’re receiving this because a demo was requested with this email address on the Outstrip website.",
    logoSrc: o.logoSrc,
    year: o.year ?? new Date().getFullYear(),
  });

  const text = [
    `Thank you, ${first}!`,
    "",
    "We've received your demo request. Our team will contact you soon.",
    products.length ? `\nProducts you're interested in:\n${products.map((p) => `- ${p}`).join("\n")}` : "",
    contactLines.length ? `\nNeed to reach us sooner?\n${[c.email && `Email: ${c.email}`, c.phone && `Phone: ${c.phone}`, c.website && `Website: ${c.website}`].filter(Boolean).join("\n")}` : "",
    "",
    "Outstrip",
  ].join("\n");

  return { subject: "We've received your demo request", html, text };
}
