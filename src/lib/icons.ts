import {
  Atom, Cpu, Gauge, Magnet, Orbit, Waves, Zap, Thermometer, Droplets, Lightbulb, Radio, CircuitBoard,
  type LucideIcon,
} from "lucide-react";
import type { Category } from "../data/simulations";

const MAP: Record<string, LucideIcon> = {
  mechanics: Gauge,
  matter: Droplets,
  thermal: Thermometer,
  oscillations: Orbit,
  waves: Waves,
  electrostatics: Zap,
  current: CircuitBoard,
  magnetism: Magnet,
  induction: Radio,
  optics: Lightbulb,
  modern: Atom,
  electronics: Cpu,
};
export const categoryIcon = (c: Category): LucideIcon => MAP[c.icon] ?? Atom;
