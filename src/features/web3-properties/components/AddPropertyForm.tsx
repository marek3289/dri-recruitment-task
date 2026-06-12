import { useEffect, useRef, useState } from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { PlusIcon } from 'lucide-react';
import { Button } from '../../../components/ui/Button';
import { useAddProperty } from '../../../services/contractService';

type AddPropertyFormProps = {
  isConnected: boolean;
  isWrongNetwork: boolean;
  chainId?: number;
  sepoliaChainId: number;
  isSwitching: boolean;
  switchToSepoliaAsync: () => Promise<unknown>;
  recordPendingTx: (hash: string, propertyId: string) => void;
};

export function AddPropertyForm({
  isConnected,
  isWrongNetwork,
  chainId,
  sepoliaChainId,
  isSwitching,
  switchToSepoliaAsync,
  recordPendingTx,
}: AddPropertyFormProps) {
  const { addProperty, hash, isPending, error: writeError } = useAddProperty();

  const [newId, setNewId] = useState('');
  const pendingIdRef = useRef('');
  const processedHashRef = useRef<string | null>(null);

  useEffect(() => {
    if (!hash) return;
    if (processedHashRef.current === hash) return;

    processedHashRef.current = hash;
    recordPendingTx(hash, pendingIdRef.current);
  }, [hash, recordPendingTx]);

  const handleAdd = async () => {
    if (!newId.trim()) return;

    const id = newId.trim();

    try {
      if (chainId !== sepoliaChainId) {
        await switchToSepoliaAsync();
      }

      pendingIdRef.current = id;
      addProperty(id);
      setNewId('');
    } catch (err) {
      console.error('Failed to add property:', err);
    }
  };

  return (
    <div className="bg-gray-800 rounded-xl border border-gray-700 p-6 mb-8">
      <h2 className="text-xl font-semibold text-white mb-4 flex items-center">
        <PlusIcon size={20} className="mr-2 text-indigo-400" />
        Add a Property
      </h2>

      {!isConnected ? (
        <div>
          <p className="text-gray-400 mb-4 text-sm">
            Connect your wallet to write a new property ID to the blockchain.
          </p>
          <ConnectButton />
        </div>
      ) : (
        <>
          <div className="flex flex-col sm:flex-row gap-3">
            <input
              type="text"
              value={newId}
              onChange={(e) => setNewId(e.target.value)}
              placeholder="e.g. prop-4"
              className="flex-grow bg-gray-900 border border-gray-700 rounded-md px-4 py-2 text-white placeholder-gray-500 focus:outline-none focus:border-indigo-500"
            />
            <Button onClick={handleAdd} disabled={isPending || isSwitching || !newId.trim()}>
              {isSwitching ? 'Switching network…' : isPending ? 'Confirming…' : 'Add Property'}
            </Button>
          </div>

          {isWrongNetwork ? <WrongNetworkAlert /> : null}
          {writeError ? <p className="text-red-400 mt-4 text-xs break-all">{writeError.message}</p> : null}
        </>
      )}
    </div>
  );
}

const WrongNetworkAlert = () => (
  <p className="text-amber-300/80 mt-3 text-xs">
    Your wallet isn't on Sepolia — clicking "Add Property" will request a network switch first.
  </p>
);
