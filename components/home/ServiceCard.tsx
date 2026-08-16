import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Service } from '@/content/types';

export function ServiceCard({ service, label }: { service: Service; label?: string }) {
  return (
    <Link
      href={`/services/${service.slug}/`}
      className="group flex flex-col overflow-hidden rounded-2xl border border-navy-100 bg-white shadow-sm transition-shadow hover:shadow-lg"
    >
      <div className="relative h-48 w-full overflow-hidden">
        <Image
          src={service.heroImage}
          alt={service.name}
          fill
          className="object-cover transition-transform duration-300 group-hover:scale-105"
        />
      </div>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-lg font-semibold text-navy-900">{label ?? service.name}</h3>
        <p className="mt-2 flex-1 text-sm text-navy-600">{service.shortSummary}</p>
        <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-aqua-600 group-hover:text-aqua-700">
          Learn more <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </span>
      </div>
    </Link>
  );
}
