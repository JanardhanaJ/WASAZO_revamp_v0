'use client';

import { Drawer } from '@/components/ui/Drawer';
import { ServiceSlug } from '@/content/types';
import { InquiryForm } from './InquiryForm';

export function InquiryDrawer({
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
    <Drawer isOpen={isOpen} onClose={onClose} title="Get a Free Quote">
      <InquiryForm defaultService={defaultService} sourcePage={sourcePage} />
    </Drawer>
  );
}
