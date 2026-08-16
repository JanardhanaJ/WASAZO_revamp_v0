'use client';

import { Button } from '@/components/ui/Button';
import { ServiceSlug } from '@/content/types';
import { useInquiryModal } from './InquiryFormProvider';

interface InquiryTriggerButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'cta' | 'outline' | 'ghost';
  service?: ServiceSlug;
  children: React.ReactNode;
}

export function InquiryTriggerButton({ service, onClick, variant, className, children, ...rest }: InquiryTriggerButtonProps) {
  const { openInquiry } = useInquiryModal();

  return (
    <Button
      type="button"
      variant={variant}
      className={className}
      onClick={(event) => {
        openInquiry(service ? { service } : undefined);
        onClick?.(event);
      }}
      {...rest}
    >
      {children}
    </Button>
  );
}
