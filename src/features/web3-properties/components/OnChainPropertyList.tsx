import { motion } from 'framer-motion';
import { Button } from '../../../components/ui/Button';
import type { OnChainProperty } from '../types';
import { formatTime } from '../utils/formatters';

type Pagination = {
  currentPage: number;
  totalPages: number;
  pageItems: OnChainProperty[];
  goToPrev: () => void;
  goToNext: () => void;
};

type OnChainPropertyListProps = {
  properties: string[];
  isLoading: boolean;
  isError: boolean;
  error?: Error | null;
  onRetry: () => void;
  pagination: Pagination;
  addedAtByPropertyId?: Record<string, string>;
};

export function OnChainPropertyList({
  properties,
  isLoading,
  isError,
  error,
  onRetry,
  pagination,
  addedAtByPropertyId = {},
}: OnChainPropertyListProps) {
  if (isLoading) return <LoadingState />;
  if (isError) return <AlertError error={error} onRetry={onRetry} />;

  return (
    <>
      {pagination.pageItems.length === 0 ? (
        <p className="text-gray-400">No properties on-chain yet.</p>
      ) : (
        <div className="space-y-3">
          {pagination.pageItems.map((property, i) => {
            const addedAt = addedAtByPropertyId[property.id];

            return (
              <motion.div
                key={`${property.id}-${property.index}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: i * 0.05 }}
                className="bg-gray-800 rounded-lg border border-gray-700 px-5 py-4 flex items-center justify-between gap-4"
              >
                <div className="min-w-0">
                  <span className="text-white font-medium block truncate">{property.id}</span>
                  {addedAt ? (
                    <span className="text-xs text-gray-500 mt-1 block">Added {formatTime(addedAt)}</span>
                  ) : null}
                </div>
                <span className="text-xs text-gray-500 flex-shrink-0">#{property.index}</span>
              </motion.div>
            );
          })}
        </div>
      )}

      {properties.length > 0 && (
        <div className="flex items-center justify-between mt-5">
          <Button
            variant="outline"
            size="sm"
            onClick={pagination.goToPrev}
            disabled={pagination.currentPage <= 1}
          >
            Previous
          </Button>
          <span className="text-sm text-gray-400">
            Page {pagination.currentPage} of {pagination.totalPages}
          </span>
          <Button
            variant="outline"
            size="sm"
            onClick={pagination.goToNext}
            disabled={pagination.currentPage >= pagination.totalPages}
          >
            Next
          </Button>
        </div>
      )}
    </>
  );
}

const AlertError = ({ error = null, onRetry }: { error?: Error | null; onRetry: () => void }) => {
  return (
    <div className="bg-gray-800 rounded-lg p-8 text-center border border-gray-700">
      <h3 className="text-xl font-semibold text-white mb-2">Couldn't read the contract</h3>
      <p className="text-gray-400 mb-2 text-sm">
        Make sure the contract is deployed and Sepolia is enabled in the wallet config
      </p>
      {error ? <p className="text-red-400 mb-6 text-xs break-all">{error.message}</p> : null}
      <Button variant="outline" onClick={onRetry}>
        Try Again
      </Button>
    </div>
  );
};

const LoadingState = () => {
  return (
    <div className="space-y-3">
      {Array.from({ length: 3 }).map((_, i) => (
        <div key={i} className="bg-gray-800 rounded-lg border border-gray-700 h-16 animate-pulse" />
      ))}
    </div>
  );
};
