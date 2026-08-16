import {
  BadgeIndianRupee,
  Briefcase,
  Building2,
  CalendarCheck,
  ClipboardCheck,
  Clock,
  Factory,
  FileCheck2,
  FileText,
  GraduationCap,
  HeartPulse,
  Home,
  Hotel,
  Leaf,
  LucideIcon,
  ShieldCheck,
  Waves,
  Wrench,
} from 'lucide-react';

const iconRegistry: Record<string, LucideIcon> = {
  BadgeIndianRupee,
  Briefcase,
  Building2,
  CalendarCheck,
  ClipboardCheck,
  Clock,
  Factory,
  FileCheck2,
  FileText,
  GraduationCap,
  HeartPulse,
  Home,
  Hotel,
  Leaf,
  ShieldCheck,
  Waves,
  Wrench,
};

export function Icon({ name, className }: { name: string; className?: string }) {
  const LucideIconComponent = iconRegistry[name] ?? ShieldCheck;
  return <LucideIconComponent className={className} aria-hidden="true" />;
}
