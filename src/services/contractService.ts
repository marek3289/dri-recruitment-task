import { useReadContract, useWriteContract } from 'wagmi';
import { sepolia } from 'wagmi/chains';
import PropertyRegistry from '../contracts/PropertyRegistry.json';

const address = PropertyRegistry.address as `0x${string}`;
const abi = PropertyRegistry.abi;

export function usePropertyRegistry() {
  return useReadContract({
    address,
    abi,
    functionName: 'getProperties',
    chainId: sepolia.id,
  });
}

export function useAddProperty() {
  const { writeContract, data: hash, isPending, error } = useWriteContract();

  const addProperty = (id: string) =>
    writeContract({
      address,
      abi,
      functionName: 'addProperty',
      args: [id],
      chainId: sepolia.id,
    });

  return { addProperty, hash, isPending, error };
}

export { address as contractAddress, abi as contractAbi };
