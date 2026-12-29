import type { Inquiry } from './types.js';

export const inquiries: Inquiry[] = [];

export function addInquiry(inquiry: Inquiry): Inquiry {
  inquiries.push(inquiry);
  return inquiry;
}
