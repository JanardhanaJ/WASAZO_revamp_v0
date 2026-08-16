import { InquiryFormValues } from '@/lib/validation/inquirySchema';

export interface SubmitInquiryResult {
  success: boolean;
  id?: string;
  error?: string;
}

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;

/**
 * Submits an inquiry to the backend. Until NEXT_PUBLIC_API_BASE_URL is configured
 * (the Spring Boot backend is deployed in M9), this runs in mock mode: it simulates
 * network latency and always succeeds, so the form UX can be built and tested end-to-end
 * ahead of the real backend.
 */
export async function submitInquiry(values: InquiryFormValues): Promise<SubmitInquiryResult> {
  if (!API_BASE_URL) {
    await new Promise((resolve) => setTimeout(resolve, 800));
    // eslint-disable-next-line no-console
    console.info('[mock submitInquiry]', values);
    return { success: true, id: `mock-${Date.now()}` };
  }

  try {
    const response = await fetch(`${API_BASE_URL}/api/inquiries`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(values),
    });

    if (!response.ok) {
      return { success: false, error: 'Something went wrong. Please try again or call us directly.' };
    }

    const data = (await response.json()) as { id: string };
    return { success: true, id: data.id };
  } catch {
    return { success: false, error: 'Network error. Please check your connection and try again.' };
  }
}
