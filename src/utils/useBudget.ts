import { useCallback, useState } from 'react';

const STORAGE_KEY = 'monthlyBudget';
const DEFAULT_BUDGET = 2000;

/** Monthly budget, kept in the browser so it survives reloads. */
export const useBudget = () => {
  const [budget, setBudgetState] = useState<number>(() => {
    const saved = Number(localStorage.getItem(STORAGE_KEY));
    return Number.isFinite(saved) && saved > 0 ? saved : DEFAULT_BUDGET;
  });

  const setBudget = useCallback((value: number) => {
    if (!Number.isFinite(value) || value <= 0) return;
    localStorage.setItem(STORAGE_KEY, String(value));
    setBudgetState(value);
  }, []);

  return { budget, setBudget };
};
