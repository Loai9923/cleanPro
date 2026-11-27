export const COMPANY = {
  name: 'Pro Clean Jordan',
  phoneDisplay: '+962 X XXX XXXX',
  /** Digits only for tel: and wa.me — replace when real number is ready */
  phoneE164: '962000000000',
  email: 'info@procleanjordan.com',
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
