import type { TxEntry } from '../types';

export function addedAtByPropertyId(history: TxEntry[]): Record<string, string> {
  const map: Record<string, string> = {};

  for (const tx of history) {
    if (!map[tx.propertyId]) {
      map[tx.propertyId] = tx.timestamp;
    }
  }

  return map;
}
