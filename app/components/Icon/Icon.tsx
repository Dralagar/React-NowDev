import type { ComponentType } from "react";
import {
  Palette,
  Search,
  Brush,
  Compass,
  GraduationCap,
  Wrench,
  Building2,
  HeartHandshake,
  Globe,
  Rocket,
  Users,
  Sparkles,
  Leaf,
  Target,
  Handshake,
} from "lucide-react";

const iconMap: Record<string, ComponentType<{ className?: string; "aria-hidden"?: boolean }>> = {
  palette: Palette,
  search: Search,
  brush: Brush,
  compass: Compass,
  "graduation-cap": GraduationCap,
  wrench: Wrench,
  "building-2": Building2,
  "heart-handshake": HeartHandshake,
  globe: Globe,
  rocket: Rocket,
  users: Users,
  sparkles: Sparkles,
  leaf: Leaf,
  target: Target,
  handshake: Handshake,
};

interface IconProps {
  name: string;
  className?: string;
}

export default function Icon({ name, className = "h-5 w-5" }: IconProps) {
  const LucideIcon = iconMap[name] ?? Sparkles;
  return <LucideIcon className={className} aria-hidden={true} />;
}
