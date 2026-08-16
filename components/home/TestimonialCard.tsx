import { Quote } from 'lucide-react';
import { Testimonial } from '@/content/types';

export function TestimonialCard({ testimonial }: { testimonial: Testimonial }) {
  if (testimonial.isPlaceholder) {
    return (
      <div className="flex h-full flex-col justify-center rounded-2xl border border-dashed border-navy-200 bg-navy-50/60 p-6 text-center">
        <Quote className="mx-auto h-6 w-6 text-navy-300" aria-hidden="true" />
        <p className="mt-3 text-sm font-medium text-navy-500">{testimonial.authorName}</p>
      </div>
    );
  }

  return (
    <div className="flex h-full flex-col rounded-2xl border border-navy-100 bg-white p-6 shadow-sm">
      <Quote className="h-6 w-6 text-aqua-500" aria-hidden="true" />
      <p className="mt-3 flex-1 text-sm text-navy-700">&ldquo;{testimonial.quote}&rdquo;</p>
      <div className="mt-4">
        <p className="text-sm font-semibold text-navy-900">{testimonial.authorName}</p>
        {testimonial.organization && <p className="text-xs text-navy-500">{testimonial.organization}</p>}
      </div>
    </div>
  );
}
