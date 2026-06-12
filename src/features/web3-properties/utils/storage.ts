import { LAST_TX_KEY_PREFIX, TX_HISTORY_KEY_PREFIX } from '../constants';

export const readJSON = <T>(key: string, fallback: T): T => {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
};

export const historyKeyFor = (address?: string): string | null => address ? `${TX_HISTORY_KEY_PREFIX}${address.toLowerCase()}` : null;

export const lastTxKeyFor = (address?: string): string | null => (address ? `${LAST_TX_KEY_PREFIX}${address.toLowerCase()}` : null);
