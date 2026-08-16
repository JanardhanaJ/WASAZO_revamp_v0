'use client';

import { useSearchParams } from 'next/navigation';
import { InquiryForm } from '@/components/inquiry/InquiryForm';
import { ServiceSlug } from '@/content/types';
import { services } from '@/content/services';

export function ContactForm() {
  const searchParams = useSearchParams();
  const requestedService = searchParams.get('service');
  const defaultService =
    requestedService && requestedService in services ? (requestedService as ServiceSlug) : undefined;

  return <InquiryForm defaultService={defaultService} sourcePage="/contact/" />;
}
