'use client';

import { Modal } from '@/components/ui/Modal';
import { ServiceSlug } from '@/content/types';
import { InquiryForm } from './InquiryForm';

export function InquiryModal({
  isOpen,
  onClose,
  defaultService,
  sourcePage,
}: {
  isOpen: boolean;
  onClose: () => void;
  defaultService?: ServiceSlug;
  sourcePage: string;
}) {
  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Get a Free Quote">
      <InquiryForm defaultService={defaultService} sourcePage={sourcePage} />
    </Modal>
  );
}
