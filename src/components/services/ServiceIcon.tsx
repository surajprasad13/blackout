import { Building2, Crown, Disc3, Sparkles, Ticket, Wine, type LucideIcon } from "lucide-react";

const ICONS: Record<string, LucideIcon> = {
  crown: Crown,
  wine: Wine,
  building: Building2,
  ticket: Ticket,
  disc: Disc3,
};

export function ServiceIcon({ name, className }: { name: string; className?: string }) {
  const Icon = ICONS[name] ?? Sparkles;
  return <Icon className={className} aria-hidden />;
}
