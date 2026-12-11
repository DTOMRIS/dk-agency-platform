import { z } from 'zod';
import { normalizeContactPhone } from '@/lib/contact/capture';

export const listingEnquirySchema = z.object({
  name: z.string().trim().min(2).max(150),
  phone: z.string().trim().max(30).transform(value => normalizeContactPhone(value)).refine(value => value !== null),
  email: z.union([z.literal(''), z.string().trim().email().max(255)]).optional().default(''),
  message: z.string().trim().min(2).max(2000),
  website: z.string().max(0).optional(),
  locale: z.enum(['az', 'ru', 'en', 'tr']).optional().default('az'),
});
