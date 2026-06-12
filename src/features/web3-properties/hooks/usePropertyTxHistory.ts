import { useCallback, useEffect, useRef, useState } from 'react';
import type { PublicClient } from 'viem';
import { useQueryClient } from '@tanstack/react-query';
import type { TxEntry } from '../types';
import { historyKeyFor, lastTxKeyFor, readJSON } from '../utils/storage';

type UsePropertyTxHistoryParams = {
  address?: string;
  publicClient?: PublicClient | null;
  queryKey?: readonly unknown[];
  refetch: () => void;
};

export function usePropertyTxHistory({ address, publicClient, queryKey, refetch }: UsePropertyTxHistoryParams) {
  const queryClient = useQueryClient();
  const [history, setHistory] = useState<TxEntry[]>([]);
  const [lastTx, setLastTx] = useState<TxEntry | null>(null);

  const historyKey = historyKeyFor(address);
  const lastTxKey = lastTxKeyFor(address);

  const historyKeyRef = useRef<string | null>(null);
  const lastTxKeyRef = useRef<string | null>(null);
  historyKeyRef.current = historyKey;
  lastTxKeyRef.current = lastTxKey;

  const watchedRef = useRef<Set<string>>(new Set());

  const writeHistory = (updater: (prev: TxEntry[]) => TxEntry[]) =>
    setHistory((prev) => {
      const next = updater(prev);
      const key = historyKeyRef.current;

      if (key) localStorage.setItem(key, JSON.stringify(next));

      return next;
    });

  const writeLastTx = (updater: (prev: TxEntry | null) => TxEntry | null) =>
    setLastTx((prev) => {
      const next = updater(prev);
      const key = lastTxKeyRef.current;

      if (key) {
        if (next) localStorage.setItem(key, JSON.stringify(next));
        else localStorage.removeItem(key);
      }

      return next;
    });

  useEffect(() => {
    watchedRef.current.clear();
  
    if (!historyKey) {
      setHistory([]);
      setLastTx(null);

      return;
    }

    setHistory(readJSON<TxEntry[]>(historyKey, []));
    setLastTx(lastTxKey ? readJSON<TxEntry | null>(lastTxKey, null) : null);
  }, [historyKey, lastTxKey]);

  const markConfirmed = (txHash: string) => {
    writeHistory((prev) => prev.map((e) => (e.txHash === txHash ? { ...e, status: 'confirmed' } : e)));
    writeLastTx((prev) => prev && prev.txHash === txHash ? { ...prev, status: 'confirmed' } : prev);
    
    if (queryKey) queryClient.invalidateQueries({ queryKey });
    else refetch();
  };

  const recordPendingTx = useCallback((hash: string, propertyId: string) => {
    const entry: TxEntry = {
      txHash: hash,
      propertyId: propertyId || '(unknown)',
      timestamp: new Date().toISOString(),
      status: 'pending',
    };

    writeLastTx(() => entry);
    writeHistory((prev) => prev.some((e) => e.txHash === hash) ? prev : [entry, ...prev]);
  }, []);

  useEffect(() => {
    if (!publicClient) return;

    history.forEach((e) => {
      if (e.status !== 'pending' || watchedRef.current.has(e.txHash)) return;

      watchedRef.current.add(e.txHash);
      publicClient.waitForTransactionReceipt({ hash: e.txHash as `0x${string}` }).then(() => markConfirmed(e.txHash)).catch(() => watchedRef.current.delete(e.txHash));
    });
  }, [publicClient, history]);

  const dismissLastTx = () => writeLastTx(() => null);

  const clearHistory = () => {
    writeHistory(() => []);
    watchedRef.current.clear();
  };

  return {
    history,
    lastTx,
    dismissLastTx,
    clearHistory,
    recordPendingTx,
  };
}
