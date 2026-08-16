import { MapPin } from 'lucide-react';

export function LocalityList({ localities }: { localities: string[] }) {
  return (
    <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
      {localities.map((locality) => (
        <li key={locality} className="flex items-center gap-2 rounded-xl border border-navy-100 px-3 py-2 text-sm text-navy-700">
          <MapPin className="h-4 w-4 flex-shrink-0 text-aqua-600" aria-hidden="true" />
          {locality}
        </li>
      ))}
    </ul>
  );
}
