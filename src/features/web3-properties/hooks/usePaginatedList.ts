import { useEffect, useRef, useState } from 'react';
import { PAGE_SIZE } from '../constants';

export function usePaginatedList<T>(items: T[], pageSize = PAGE_SIZE) {
  const [page, setPage] = useState(1);
  const prevLenRef = useRef(0);

  const totalPages = Math.max(1, Math.ceil(items.length / pageSize));
  const currentPage = Math.min(page, totalPages);
  const pageItems = items.slice((currentPage - 1) * pageSize, currentPage * pageSize);

  useEffect(() => {
    if (items.length > prevLenRef.current) setPage(1);
    prevLenRef.current = items.length;
  }, [items.length]);

  return {
    page,
    setPage,
    currentPage,
    totalPages,
    pageItems,
    goToPrev: () => setPage((p) => Math.max(1, p - 1)),
    goToNext: () => setPage((p) => Math.min(totalPages, p + 1)),
  };
}
