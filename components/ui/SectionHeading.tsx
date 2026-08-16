import { cn } from '@/lib/utils/cn';

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'center',
  className,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: 'center' | 'left';
  className?: string;
}) {
  return (
    <div className={cn('max-w-3xl', align === 'center' && 'mx-auto text-center', className)}>
      {eyebrow && (
        <p className="mb-2 text-sm font-semibold uppercase tracking-wide text-aqua-600">{eyebrow}</p>
      )}
      <h2 className="text-3xl font-bold text-navy-900 sm:text-4xl">{title}</h2>
      {description && <p className="mt-4 text-lg text-navy-600">{description}</p>}
    </div>
  );
}
