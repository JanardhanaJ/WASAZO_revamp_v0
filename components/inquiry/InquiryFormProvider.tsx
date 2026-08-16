'use client';

import { createContext, useCallback, useContext, useMemo, useState } from 'react';
import { usePathname } from 'next/navigation';
import { ServiceSlug } from '@/content/types';
import { InquiryModal } from './InquiryModal';
import { InquiryDrawer } from './InquiryDrawer';

interface InquiryModalState {
  isOpen: boolean;
  service?: ServiceSlug;
}

interface InquiryModalContextValue {
  openInquiry: (options?: { service?: ServiceSlug }) => void;
  closeInquiry: () => void;
}

const InquiryModalContext = createContext<InquiryModalContextValue | null>(null);

export function useInquiryModal(): InquiryModalContextValue {
  const context = useContext(InquiryModalContext);
  if (!context) {
    throw new Error('useInquiryModal must be used within an InquiryFormProvider');
  }
  return context;
}

export function InquiryFormProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [state, setState] = useState<InquiryModalState>({ isOpen: false });

  const openInquiry = useCallback((options?: { service?: ServiceSlug }) => {
    setState({ isOpen: true, service: options?.service });
  }, []);

  const closeInquiry = useCallback(() => {
    setState((prev) => ({ ...prev, isOpen: false }));
  }, []);

  const value = useMemo(() => ({ openInquiry, closeInquiry }), [openInquiry, closeInquiry]);

  return (
    <InquiryModalContext.Provider value={value}>
      {children}
      <InquiryModal isOpen={state.isOpen} onClose={closeInquiry} defaultService={state.service} sourcePage={pathname} />
      <InquiryDrawer isOpen={state.isOpen} onClose={closeInquiry} defaultService={state.service} sourcePage={pathname} />
    </InquiryModalContext.Provider>
  );
}
