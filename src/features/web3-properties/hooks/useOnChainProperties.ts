import { useMemo } from 'react';
import { usePropertyRegistry } from '../../../services/contractService';
import type { OnChainProperty } from '../types';
import { usePaginatedList } from './usePaginatedList';

export function useOnChainProperties() {
  const { data, isLoading, isError, error, refetch, queryKey } = usePropertyRegistry();

  const properties = (data as string[] | undefined) ?? [];

  const sortedProperties = useMemo<OnChainProperty[]>(
    () => properties.map((id, index) => ({ id, index })).reverse(),
    [properties],
  );

  const pagination = usePaginatedList(sortedProperties);

  return {
    properties,
    isLoading,
    isError,
    error,
    refetch,
    queryKey,
    pagination,
  };
}
