import { z } from 'zod';

const serviceSlugs = [
  'septic-tank-cleaning-bangalore',
  'septic-tank-installation-bangalore',
  'septic-tank-pumping-bangalore',
  'sewage-cleaning-bangalore',
  'drainage-cleaning-bangalore',
  'chamber-cleaning-bangalore',
  'stp-tank-cleaning-bangalore',
  'water-sump-cleaning-bangalore',
  'overhead-tank-cleaning-bangalore',
  'swimming-pool-cleaning-bangalore',
  'sewage-tanker-services-bangalore',
  'amc-maintenance-services-bangalore',
] as const;

const propertyTypes = ['residential', 'apartment', 'commercial', 'industrial', 'institutional', 'other'] as const;

const clusterSlugs = ['north-bengaluru', 'east-bengaluru', 'south-bengaluru', 'central-west-bengaluru'] as const;

// Indian mobile numbers: 10 digits, starting with 6-9.
const indianMobileRegex = /^[6-9]\d{9}$/;

export const inquirySchema = z
  .object({
    name: z.string().trim().min(3, 'Please enter your full name.').max(100),
    phone: z
      .string()
      .trim()
      .regex(indianMobileRegex, 'Enter a valid 10-digit Indian mobile number.'),
    email: z.union([z.literal(''), z.string().trim().email('Enter a valid email address.')]).optional(),
    service: z.enum(serviceSlugs).or(z.literal('')),
    propertyType: z.enum(propertyTypes, { errorMap: () => ({ message: 'Select a property type.' }) }),
    area: z.enum(clusterSlugs).or(z.literal('other')),
    areaOther: z.string().trim().max(120).optional(),
    preferredDateTime: z.string().optional(),
    message: z.string().trim().max(1000).optional(),
    honeypot: z.string().max(0, 'Spam detected.').optional(),
    sourcePage: z.string(),
  })
  .refine((data) => data.area !== 'other' || (data.areaOther && data.areaOther.length > 0), {
    message: 'Please tell us your locality.',
    path: ['areaOther'],
  });

export type InquiryFormValues = z.infer<typeof inquirySchema>;

export const serviceSlugOptions = serviceSlugs;
export const propertyTypeOptions = propertyTypes;
export const clusterSlugOptions = clusterSlugs;
