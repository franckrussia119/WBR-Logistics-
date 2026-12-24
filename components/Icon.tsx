import { Truck, Ship, Plane, Warehouse, FileCheck2, Package, Route, Car, ShieldCheck, Globe2, Lock, Users, Headphones, SlidersHorizontal, Target, Compass, Sprout, Pickaxe, Droplet, HeartPulse, ShoppingBag, Factory, Hammer, Handshake, Clock, Award, type LucideIcon } from 'lucide-react'

const ICONS: Record<string, LucideIcon> = {
  truck: Truck, ship: Ship, plane: Plane, warehouse: Warehouse, file: FileCheck2, package: Package, route: Route, van: Car,
  shield: ShieldCheck, globe: Globe2, lock: Lock, users: Users, headset: Headphones, sliders: SlidersHorizontal, target: Target,
  compass: Compass, sprout: Sprout, pickaxe: Pickaxe, droplet: Droplet, heart: HeartPulse, bag: ShoppingBag, factory: Factory,
  hammer: Hammer, handshake: Handshake, clock: Clock, award: Award,
}

// Icon chosen by name in the admin page (falls back to a truck).
export default function Icon({ name, size = 22 }: { name: string; size?: number }) {
  const I = ICONS[name?.trim().toLowerCase()] || Truck
  return <I size={size} aria-hidden />
}
