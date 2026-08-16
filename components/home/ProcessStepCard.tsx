import { Icon } from '@/components/ui/Icon';
import { ProcessStep } from '@/content/types';

export function ProcessStepCard({ step }: { step: ProcessStep }) {
  return (
    <div className="relative flex flex-col items-center text-center">
      <div className="flex h-14 w-14 items-center justify-center rounded-full bg-navy-900 text-white">
        <Icon name={step.icon} className="h-6 w-6" />
      </div>
      <span className="mt-3 text-xs font-semibold uppercase tracking-wide text-aqua-600">
        Step {step.step}
      </span>
      <h3 className="mt-1 font-semibold text-navy-900">{step.title}</h3>
      <p className="mt-2 text-sm text-navy-600">{step.description}</p>
    </div>
  );
}
