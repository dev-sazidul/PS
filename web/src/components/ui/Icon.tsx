import {
  Blocks,
  BrainCircuit,
  Building2,
  Cloud,
  Factory,
  Globe,
  GraduationCap,
  HeartPulse,
  Home,
  Landmark,
  PenTool,
  Plane,
  Radio,
  Rocket,
  ShieldCheck,
  ShoppingBag,
  Smartphone,
  Sparkles,
  Store,
  Truck,
  Wrench,
} from "lucide-react"
import type { LucideIcon, LucideProps } from "lucide-react"

const ICONS: Record<string, LucideIcon> = {
  Blocks,
  BrainCircuit,
  Building2,
  Cloud,
  Factory,
  Globe,
  GraduationCap,
  HeartPulse,
  Home,
  Landmark,
  PenTool,
  Plane,
  Radio,
  Rocket,
  ShieldCheck,
  ShoppingBag,
  Smartphone,
  Sparkles,
  Store,
  Truck,
  Wrench,
}

export const iconNames = Object.keys(ICONS)

export function Icon({ name, ...props }: { name?: string } & LucideProps) {
  const Glyph = (name && ICONS[name]) || Sparkles
  return <Glyph {...props} />
}
