
const clean = (v: string | undefined) => (v && v.trim() ? v.trim() : undefined);

const phone = clean(process.env.NEXT_PUBLIC_CONTACT_PHONE);
const whatsappDigits = clean(process.env.NEXT_PUBLIC_WHATSAPP_NUMBER)?.replace(/\D/g, "");

export const site = {
  email: clean(process.env.NEXT_PUBLIC_CONTACT_EMAIL),
  phone,
  phoneHref: phone ? `tel:${phone.replace(/[^\d+]/g, "")}` : undefined,
  whatsappHref: whatsappDigits ? `https://wa.me/${whatsappDigits}` : undefined,
  linkedin: clean(process.env.NEXT_PUBLIC_LINKEDIN_URL),
  facebook: clean(process.env.NEXT_PUBLIC_FACEBOOK_URL),
  youtube: clean(process.env.NEXT_PUBLIC_YOUTUBE_URL),
};
