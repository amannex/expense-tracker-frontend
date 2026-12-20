import type { LucideIcon } from 'lucide-react';
import {
  Car,
  Clapperboard,
  GraduationCap,
  HeartPulse,
  Home,
  Plane,
  Shapes,
  ShoppingBag,
  Utensils,
  Zap,
} from 'lucide-react';

export interface CategoryColor {
  text: string;
  background: string;
  /** Solid swatch used in bars and charts. */
  solid: string;
  icon: LucideIcon;
}

// Ten hues spread around the wheel so neighbouring segments in the
// spending ribbon stay distinguishable.
export const CATEGORY_COLORS: Record<string, CategoryColor> = {
  Food: { text: '#B45309', background: '#FEF3E2', solid: '#F59E0B', icon: Utensils },
  Transportation: { text: '#1D4ED8', background: '#E8EFFE', solid: '#3B82F6', icon: Car },
  Entertainment: { text: '#BE185D', background: '#FDEAF3', solid: '#EC4899', icon: Clapperboard },
  Housing: { text: '#4338CA', background: '#ECEBFF', solid: '#6366F1', icon: Home },
  Utilities: { text: '#A16207', background: '#FDF6D8', solid: '#EAB308', icon: Zap },
  Healthcare: { text: '#B91C1C', background: '#FDECEC', solid: '#EF4444', icon: HeartPulse },
  Education: { text: '#0F766E', background: '#E3F6F3', solid: '#14B8A6', icon: GraduationCap },
  Shopping: { text: '#7E22CE', background: '#F4EAFE', solid: '#A855F7', icon: ShoppingBag },
  Travel: { text: '#047857', background: '#E4F6EE', solid: '#10B981', icon: Plane },
  Other: { text: '#475569', background: '#EEF1F5', solid: '#94A3B8', icon: Shapes },
};

export const DEFAULT_CATEGORY_COLOR: CategoryColor = CATEGORY_COLORS.Other;

export const EXPENSE_CATEGORIES = Object.keys(CATEGORY_COLORS);

export const getCategoryStyle = (category: string): CategoryColor =>
  CATEGORY_COLORS[category] || DEFAULT_CATEGORY_COLOR;
