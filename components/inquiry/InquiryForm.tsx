'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { inquirySchema, InquiryFormValues, propertyTypeOptions } from '@/lib/validation/inquirySchema';
import { submitInquiry } from '@/lib/api/inquiries';
import { serviceList } from '@/content/services';
import { locationClusterList } from '@/content/locationClusters';
import { Button } from '@/components/ui/Button';
import { Honeypot } from './Honeypot';
import { ServiceSlug } from '@/content/types';

const propertyTypeLabels: Record<(typeof propertyTypeOptions)[number], string> = {
  residential: 'Residential',
  apartment: 'Apartment Complex',
  commercial: 'Commercial',
  industrial: 'Industrial',
  institutional: 'Institutional',
  other: 'Other',
};

const inputClasses =
  'mt-1 w-full rounded-lg border border-navy-200 px-3 py-2 text-sm text-navy-900 focus:border-aqua-500 focus:outline-none focus:ring-1 focus:ring-aqua-500';
const labelClasses = 'text-sm font-medium text-navy-800';
const errorClasses = 'mt-1 text-xs text-red-600';

export function InquiryForm({
  defaultService,
  sourcePage,
  onSuccess,
}: {
  defaultService?: ServiceSlug;
  sourcePage: string;
  onSuccess?: () => void;
}) {
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    watch,
    reset,
    formState: { errors },
  } = useForm<InquiryFormValues>({
    resolver: zodResolver(inquirySchema),
    defaultValues: {
      name: '',
      phone: '',
      email: '',
      service: defaultService ?? '',
      propertyType: 'residential',
      area: 'north-bengaluru',
      areaOther: '',
      preferredDateTime: '',
      message: '',
      honeypot: '',
      sourcePage,
    },
  });

  const areaValue = watch('area');

  const onSubmit = async (values: InquiryFormValues) => {
    setStatus('submitting');
    setErrorMessage(null);
    const result = await submitInquiry(values);
    if (result.success) {
      setStatus('success');
      reset();
      onSuccess?.();
    } else {
      setStatus('error');
      setErrorMessage(result.error ?? 'Something went wrong. Please try again.');
    }
  };

  if (status === 'success') {
    return (
      <div className="rounded-xl bg-aqua-50 p-6 text-center">
        <p className="font-semibold text-navy-900">Thanks! We&apos;ll call you within 2 hours.</p>
        <p className="mt-2 text-sm text-navy-600">
          For anything urgent, call our 24/7 emergency line directly.
        </p>
        <Button variant="ghost" className="mt-4" onClick={() => setStatus('idle')}>
          Submit another inquiry
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
      <Honeypot register={register} />

      <div>
        <label htmlFor="name" className={labelClasses}>Name *</label>
        <input id="name" type="text" className={inputClasses} {...register('name')} />
        {errors.name && <p className={errorClasses}>{errors.name.message}</p>}
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="phone" className={labelClasses}>Phone *</label>
          <input id="phone" type="tel" inputMode="numeric" className={inputClasses} {...register('phone')} />
          {errors.phone && <p className={errorClasses}>{errors.phone.message}</p>}
        </div>
        <div>
          <label htmlFor="email" className={labelClasses}>Email (optional)</label>
          <input id="email" type="email" className={inputClasses} {...register('email')} />
          {errors.email && <p className={errorClasses}>{errors.email.message}</p>}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="service" className={labelClasses}>Service Required</label>
          <select id="service" className={inputClasses} {...register('service')}>
            <option value="">Select a service</option>
            {serviceList.map((service) => (
              <option key={service.slug} value={service.slug}>
                {service.name}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="propertyType" className={labelClasses}>Property Type *</label>
          <select id="propertyType" className={inputClasses} {...register('propertyType')}>
            {propertyTypeOptions.map((option) => (
              <option key={option} value={option}>
                {propertyTypeLabels[option]}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="area" className={labelClasses}>Area / Locality</label>
          <select id="area" className={inputClasses} {...register('area')}>
            {locationClusterList.map((cluster) => (
              <option key={cluster.slug} value={cluster.slug}>
                {cluster.name}
              </option>
            ))}
            <option value="other">Other</option>
          </select>
        </div>
        <div>
          <label htmlFor="preferredDateTime" className={labelClasses}>Preferred Date/Time (optional)</label>
          <input id="preferredDateTime" type="datetime-local" className={inputClasses} {...register('preferredDateTime')} />
        </div>
      </div>

      {areaValue === 'other' && (
        <div>
          <label htmlFor="areaOther" className={labelClasses}>Tell us your locality</label>
          <input id="areaOther" type="text" className={inputClasses} {...register('areaOther')} />
          {errors.areaOther && <p className={errorClasses}>{errors.areaOther.message}</p>}
        </div>
      )}

      <div>
        <label htmlFor="message" className={labelClasses}>Message (optional)</label>
        <textarea id="message" rows={3} className={inputClasses} {...register('message')} />
      </div>

      {status === 'error' && errorMessage && (
        <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{errorMessage}</p>
      )}

      <Button type="submit" variant="cta" disabled={status === 'submitting'} className="w-full">
        {status === 'submitting' ? 'Submitting...' : 'Get a Quote'}
      </Button>

      <p className="text-center text-xs text-navy-500">
        No spam. We respond within 2 hours. 24/7 emergency line: 9900150496.
      </p>
    </form>
  );
}
