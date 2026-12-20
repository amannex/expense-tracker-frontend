import dayjs from 'dayjs';
import { Expense } from '../types';

export const sortByDateDesc = (expenses: Expense[]) =>
  [...expenses].sort((a, b) => {
    const diff = dayjs(b.date).valueOf() - dayjs(a.date).valueOf();
    return diff !== 0 ? diff : String(b.id).localeCompare(String(a.id), undefined, { numeric: true });
  });

export const inMonth = (expense: Expense, month: dayjs.Dayjs) =>
  dayjs(expense.date).format('YYYY-MM') === month.format('YYYY-MM');

export const sumAmounts = (expenses: Expense[]) =>
  expenses.reduce((total, expense) => total + Number(expense.amount || 0), 0);

export const totalsByCategory = (expenses: Expense[]) => {
  const map = expenses.reduce((acc, expense) => {
    acc[expense.category] = (acc[expense.category] || 0) + Number(expense.amount || 0);
    return acc;
  }, {} as Record<string, number>);
  return Object.entries(map)
    .map(([name, amount]) => ({ name, amount }))
    .sort((a, b) => b.amount - a.amount);
};

export const dayLabel = (date: string) => {
  const d = dayjs(date);
  const today = dayjs();
  if (d.isSame(today, 'day')) return 'Today';
  if (d.isSame(today.subtract(1, 'day'), 'day')) return 'Yesterday';
  return d.format(d.isSame(today, 'year') ? 'ddd, D MMM' : 'ddd, D MMM YYYY');
};

export const groupByDay = (expenses: Expense[]) => {
  const groups: { date: string; items: Expense[]; total: number }[] = [];
  sortByDateDesc(expenses).forEach((expense) => {
    const key = dayjs(expense.date).format('YYYY-MM-DD');
    const last = groups[groups.length - 1];
    if (last && last.date === key) {
      last.items.push(expense);
      last.total += Number(expense.amount || 0);
    } else {
      groups.push({ date: key, items: [expense], total: Number(expense.amount || 0) });
    }
  });
  return groups;
};
