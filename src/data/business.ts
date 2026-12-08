import { SITE_CONTENT } from '../content';

export const BUSINESS_INFO = SITE_CONTENT.business;

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
