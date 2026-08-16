'use client';

import { MessageCircle, Phone, Wrench } from 'lucide-react';
import { useInquiryModal } from '@/components/inquiry/InquiryFormProvider';
import { CALL_HREF, WHATSAPP_HREF } from '@/lib/constants';

export function StickyMobileCTA() {
  const { openInquiry } = useInquiryModal();

  return (
    <div className="fixed inset-x-0 bottom-0 z-30 flex border-t border-navy-100 bg-white shadow-[0_-4px_12px_rgba(0,0,0,0.08)] sm:hidden">
      <a
        href={CALL_HREF}
        className="flex flex-1 flex-col items-center gap-1 py-3 text-navy-700"
      >
        <Phone className="h-5 w-5" aria-hidden="true" />
        <span className="text-xs font-medium">Call</span>
      </a>
      <a
        href={WHATSAPP_HREF}
        className="flex flex-1 flex-col items-center gap-1 py-3 text-navy-700"
      >
        <MessageCircle className="h-5 w-5" aria-hidden="true" />
        <span className="text-xs font-medium">WhatsApp</span>
      </a>
      <button
        type="button"
        onClick={() => openInquiry()}
        className="flex flex-1 flex-col items-center gap-1 bg-safety-500 py-3 text-navy-950"
      >
        <Wrench className="h-5 w-5" aria-hidden="true" />
        <span className="text-xs font-semibold">Get Quote</span>
      </button>
    </div>
  );
}
