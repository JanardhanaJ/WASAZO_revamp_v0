import { UseFormRegister } from 'react-hook-form';
import { InquiryFormValues } from '@/lib/validation/inquirySchema';

/**
 * Bot trap field: kept in the accessibility tree (not display:none, which some
 * bots skip) but visually and positionally hidden from sighted/keyboard users.
 */
export function Honeypot({ register }: { register: UseFormRegister<InquiryFormValues> }) {
  return (
    <div className="absolute left-[-9999px] top-auto h-px w-px overflow-hidden" aria-hidden="true">
      <label htmlFor="company-website">Leave this field empty</label>
      <input id="company-website" type="text" tabIndex={-1} autoComplete="off" {...register('honeypot')} />
    </div>
  );
}
