import { useMemo } from 'react';
import { AlertTriangleIcon, BuildingIcon } from 'lucide-react';
import { usePublicClient } from 'wagmi';
import { sepolia } from 'wagmi/chains';
import { Button } from '../components/ui/Button';
import { AddPropertyForm } from '../features/web3-properties/components/AddPropertyForm';
import { OnChainPropertyList } from '../features/web3-properties/components/OnChainPropertyList';
import { TransactionSidebar } from '../features/web3-properties/components/TransactionSidebar';
import { useOnChainProperties } from '../features/web3-properties/hooks/useOnChainProperties';
import { usePropertyTxHistory } from '../features/web3-properties/hooks/usePropertyTxHistory';
import { useSepoliaNetwork } from '../features/web3-properties/hooks/useSepoliaNetwork';
import { addedAtByPropertyId } from '../features/web3-properties/utils/addedAt';

export default function Web3Properties() {
  const {
    address,
    isConnected,
    chainId,
    isWrongNetwork,
    isSwitching,
    switchToSepolia,
    switchToSepoliaAsync,
    sepoliaChainId,
  } = useSepoliaNetwork();

  const publicClient = usePublicClient({ chainId: sepolia.id });

  const {
    properties,
    isLoading,
    isError,
    error,
    refetch,
    queryKey,
    pagination,
  } = useOnChainProperties();

  const { history, lastTx, dismissLastTx, clearHistory, recordPendingTx } =
    usePropertyTxHistory({
      address,
      publicClient,
      queryKey,
      refetch,
    });

  const propertyAddedAt = useMemo(() => addedAtByPropertyId(history), [history]);

  return (
    <div className="bg-gray-900 min-h-screen w-full">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white mb-2 flex items-center">
            <BuildingIcon className="mr-3 text-indigo-400" />
            On-Chain Properties
          </h1>
          <p className="text-gray-400">
            Property IDs read directly from the{' '}
            <code className="text-indigo-300">PropertyRegistry</code> smart contract on the
            Sepolia testnet.
          </p>
        </div>

        {isWrongNetwork && <WrongNetworkAlert switchToSepolia={switchToSepolia} isSwitching={isSwitching} />}

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-8">
          <div className="min-w-0">
            <AddPropertyForm
              isConnected={isConnected}
              isWrongNetwork={isWrongNetwork}
              chainId={chainId}
              sepoliaChainId={sepoliaChainId}
              isSwitching={isSwitching}
              switchToSepoliaAsync={switchToSepoliaAsync}
              recordPendingTx={recordPendingTx}
            />

            <OnChainPropertyList
              properties={properties}
              isLoading={isLoading}
              isError={isError}
              error={error}
              onRetry={refetch}
              pagination={pagination}
              addedAtByPropertyId={propertyAddedAt}
            />
          </div>

          <TransactionSidebar
            lastTx={lastTx}
            history={history}
            onDismissLastTx={dismissLastTx}
            onClearHistory={clearHistory}
          />
        </div>
      </div>
    </div>
  );
}

const WrongNetworkAlert = ({ switchToSepolia, isSwitching }: { switchToSepolia: () => void, isSwitching: boolean }) => {
  return (
    <div className="mb-8 bg-amber-900/40 border border-amber-600 rounded-lg p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
      <div className="flex items-center text-amber-200">
        <AlertTriangleIcon size={18} className="mr-2 flex-shrink-0" />
        <span className="text-sm">
          Please switch MetaMask to Sepolia testnet to use write functions
        </span>
      </div>
      <Button onClick={switchToSepolia} disabled={isSwitching}>
        {isSwitching ? 'Switching…' : 'Switch to Sepolia'}
      </Button>
    </div>
  )
}
