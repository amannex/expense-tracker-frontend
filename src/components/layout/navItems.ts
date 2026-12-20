import { LayoutDashboard, ListOrdered, Plus } from 'lucide-react';

export const NAV_ITEMS = [
  { label: 'Dashboard', to: '/', icon: LayoutDashboard, end: true },
  { label: 'Expenses', to: '/expenses', icon: ListOrdered, end: true },
  { label: 'Add expense', to: '/expenses/add', icon: Plus, end: true },
];
