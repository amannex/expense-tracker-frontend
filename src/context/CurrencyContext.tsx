import { createContext, ReactNode, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { useAuth } from './AuthContext';
import { preferencesService } from '../services/api';

export type CurrencyCode = 'USD' | 'EUR' | 'GBP' | 'INR' | 'CAD' | 'AUD' | 'JPY';

interface CurrencyOption {
  code: CurrencyCode;
  name: string;
  symbol: string;
  /** Locale used for digit grouping, e.g. en-IN gives lakh/crore grouping (12,34,567). */
  locale: string;
}

export const CURRENCIES: CurrencyOption[] = [
  { code: 'USD', name: 'US Dollar', symbol: '$', locale: 'en-US' },
  { code: 'EUR', name: 'Euro', symbol: '€', locale: 'en-US' },
  { code: 'GBP', name: 'British Pound', symbol: '£', locale: 'en-US' },
  { code: 'INR', name: 'Indian Rupee', symbol: '₹', locale: 'en-IN' },
  { code: 'CAD', name: 'Canadian Dollar', symbol: 'CA$', locale: 'en-US' },
  { code: 'AUD', name: 'Australian Dollar', symbol: 'A$', locale: 'en-US' },
  { code: 'JPY', name: 'Japanese Yen', symbol: '¥', locale: 'en-US' },
];

const DEFAULT_CURRENCY: CurrencyCode = 'INR';
const LEGACY_STORAGE_KEY = 'currency';
const storageKey = (username: string) => `currency:${username}`;

const isCurrencyCode = (value: unknown): value is CurrencyCode =>
  CURRENCIES.some((option) => option.code === value);

export const getCurrencyOption = (code: CurrencyCode) =>
  CURRENCIES.find((option) => option.code === code) ?? CURRENCIES[0];

/** Decimal places the currency uses (2 for most, 0 for JPY), straight from Intl. */
export const getFractionDigits = (code: CurrencyCode) =>
  new Intl.NumberFormat('en', { style: 'currency', currency: code }).resolvedOptions().maximumFractionDigits ?? 2;

interface CurrencyContextValue {
  currency: CurrencyCode;
  option: CurrencyOption;
  /** Decimal places allowed when entering an amount in the current currency. */
  fractionDigits: number;
  /** Smallest amount step for number inputs, e.g. 0.01 or 1. */
  amountStep: number;
  /** Changes the display currency and saves it to the account. Amounts are not converted. */
  setCurrency: (currency: CurrencyCode) => Promise<void>;
  formatCurrency: (amount: number) => string;
}

const CurrencyContext = createContext<CurrencyContextValue | undefined>(undefined);

const readCached = (username?: string): CurrencyCode => {
  const saved = (username && localStorage.getItem(storageKey(username))) || localStorage.getItem(LEGACY_STORAGE_KEY);
  return isCurrencyCode(saved) ? saved : DEFAULT_CURRENCY;
};

export const CurrencyProvider = ({ children }: { children: ReactNode }) => {
  const { user, isAuthenticated } = useAuth();
  const username = user?.username;
  const [currency, setCurrencyState] = useState<CurrencyCode>(() => readCached(username));

  // Load the account's currency whenever a different user signs in.
  useEffect(() => {
    if (!isAuthenticated || !username) return;
    let cancelled = false;
    const cached = readCached(username);
    setCurrencyState(cached);

    preferencesService
      .get()
      .then(({ data }) => {
        if (cancelled) return;
        if (isCurrencyCode(data?.currency)) {
          localStorage.setItem(storageKey(username), data.currency);
          setCurrencyState(data.currency);
        } else {
          // Account has no currency yet (created before this setting existed): keep the
          // choice this browser already had and save it to the account once.
          preferencesService.update(cached).catch(() => undefined);
        }
      })
      .catch(() => undefined); // Offline or server asleep: keep the cached choice.

    return () => {
      cancelled = true;
    };
  }, [isAuthenticated, username]);

  const setCurrency = useCallback(
    async (nextCurrency: CurrencyCode) => {
      const previous = currency;
      setCurrencyState(nextCurrency);
      if (username) localStorage.setItem(storageKey(username), nextCurrency);
      try {
        await preferencesService.update(nextCurrency);
      } catch (error) {
        setCurrencyState(previous);
        if (username) localStorage.setItem(storageKey(username), previous);
        throw error;
      }
    },
    [currency, username]
  );

  const value = useMemo<CurrencyContextValue>(() => {
    const option = getCurrencyOption(currency);
    const fractionDigits = getFractionDigits(currency);
    const formatter = new Intl.NumberFormat(option.locale, { style: 'currency', currency });

    return {
      currency,
      option,
      fractionDigits,
      amountStep: 1 / 10 ** fractionDigits,
      setCurrency,
      formatCurrency: (amount: number) => formatter.format(amount),
    };
  }, [currency, setCurrency]);

  return <CurrencyContext.Provider value={value}>{children}</CurrencyContext.Provider>;
};

export const useCurrency = () => {
  const context = useContext(CurrencyContext);
  if (!context) {
    throw new Error('useCurrency must be used within CurrencyProvider');
  }
  return context;
};

/** Validation rule for amount inputs: no more decimals than the currency allows. */
export const decimalsRule = (fractionDigits: number) => (value: unknown) => {
  const text = String(value ?? '');
  const decimals = text.includes('.') ? text.split('.')[1].length : 0;
  if (decimals <= fractionDigits) return true;
  return fractionDigits === 0
    ? 'This currency has no decimals. Enter a whole number.'
    : `Use at most ${fractionDigits} decimal places`;
};
