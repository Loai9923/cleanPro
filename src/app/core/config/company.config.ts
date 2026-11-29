export const COMPANY = {
  name: 'Pro Clean Jordan',
  phoneDisplay: '0780991054',
  /** Digits only for tel: and wa.me */
  phoneE164: '962780991054',
  email: 'info@procleanjordan.com', // company inbox (Cloudflare Email Routing)
  homeRate: '5',
  currency: 'JD',
  hours: '8:00 – 18:00',
  instagram: 'https://www.instagram.com/pro_clean9995',
  facebook: 'https://www.facebook.com/share/1RvCjc2a7Y/?mibextid=wwXIfr',
} as const;

export function telHref(phoneE164: string = COMPANY.phoneE164): string {
  return `tel:+${phoneE164}`;
}

export function whatsappHref(
  phoneE164: string = COMPANY.phoneE164,
  message = '',
): string {
  const base = `https://wa.me/${phoneE164}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}
