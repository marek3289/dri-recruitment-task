import { ExternalLinkIcon, HistoryIcon, XIcon } from 'lucide-react';
import { Button } from '../../../components/ui/Button';
import type { TxEntry, TxStatus } from '../types';
import { etherscanTxUrl } from '../utils/etherscan';
import { formatTime, truncateHash } from '../utils/formatters';

type TransactionSidebarProps = {
  lastTx: TxEntry | null;
  history: TxEntry[];
  onDismissLastTx: () => void;
  onClearHistory: () => void;
};

export function TransactionSidebar({
  lastTx,
  history,
  onDismissLastTx,
  onClearHistory,
}: TransactionSidebarProps) {
  return (
    <aside className="lg:sticky lg:top-24 self-start space-y-6">
      {lastTx && (
        <div className="bg-gray-800 border border-gray-700 rounded-xl p-5 relative">
          <button
            onClick={onDismissLastTx}
            aria-label="Dismiss"
            className="absolute top-3 right-3 text-gray-500 hover:text-white"
          >
            <XIcon size={16} />
          </button>
          <h2 className="text-sm font-semibold text-white mb-3">Last Transaction</h2>
          <div className="mb-2">
            <TxStatusBadge status={lastTx.status} />
          </div>
          <p className="text-xs text-gray-400 mb-1">Property: {lastTx.propertyId}</p>
          <EtherscanLink
            txHash={lastTx.txHash}
            className="text-indigo-400 hover:text-indigo-300 text-xs break-all inline-flex items-center pr-6"
          />
        </div>
      )}

      <div className="bg-gray-800 rounded-xl border border-gray-700 p-5">
        <h2 className="text-sm font-semibold text-white mb-4 flex items-center">
          <HistoryIcon size={16} className="mr-2 text-indigo-400" />
          Transaction History
        </h2>

        {history.length === 0 ? (
          <p className="text-gray-400 text-sm">No transactions yet.</p>
        ) : (
          <>
            <ul className="space-y-3">
              {history.map((tx) => (
                <li
                  key={tx.txHash}
                  className="bg-gray-900 border border-gray-700 rounded-lg p-3"
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-white font-medium text-sm truncate pr-2">
                      {tx.propertyId}
                    </span>
                    <TxStatusBadge status={tx.status} />
                  </div>
                  <EtherscanLink
                    txHash={tx.txHash}
                    className="text-indigo-400 hover:text-indigo-300 inline-flex items-center font-mono text-xs"
                  />
                  <p className="text-xs text-gray-500 mt-1">{formatTime(tx.timestamp)}</p>
                </li>
              ))}
            </ul>

            <div className="mt-4">
              <Button variant="outline" size="sm" fullWidth onClick={onClearHistory}>
                Clear history
              </Button>
            </div>
          </>
        )}
      </div>
    </aside>
  );
}

const TxStatusBadge = ({ status }: { status: TxStatus }) => {
  if (status === 'confirmed') {
    return (
      <span className="inline-block px-2 py-0.5 rounded-full text-xs font-medium bg-emerald-900/50 text-emerald-300 border border-emerald-700">
        Confirmed
      </span>
    );
  }

  return (
    <span className="inline-block px-2 py-0.5 rounded-full text-xs font-medium bg-amber-900/50 text-amber-300 border border-amber-700">
      Pending
    </span>
  );
};

const EtherscanLink = ({txHash, className}: {txHash: string, className?: string}) => {
  return (
    <a
      href={etherscanTxUrl(txHash)}
      target="_blank"
      rel="noopener noreferrer"
      className={className}
    >
      {truncateHash(txHash)}
      <ExternalLinkIcon size={12} className="ml-1 flex-shrink-0" />
    </a>
  );
};
