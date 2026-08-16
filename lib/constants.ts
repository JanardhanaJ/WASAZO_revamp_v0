import { company } from '@/content/company';

const primaryPhoneDigits = (company.phones[0] ?? '').replace(/\D/g, '');
const whatsappDigits = company.whatsappNumber.replace(/\D/g, '');

export const CALL_HREF = `tel:+91${primaryPhoneDigits}`;
export const WHATSAPP_HREF = `https://wa.me/91${whatsappDigits}?text=${encodeURIComponent(
  'Hi WASAZO, I would like to request a quote.'
)}`;
export const EMAIL_HREF = `mailto:${company.email}`;

export const CALL_HREFS = company.phones.map((phone) => `tel:+91${phone.replace(/\D/g, '')}`);

export const SITE_URL = `https://${company.website}`;
