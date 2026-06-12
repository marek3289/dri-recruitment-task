import { useAccount, useSwitchChain } from 'wagmi';
import { sepolia } from 'wagmi/chains';

export function useSepoliaNetwork() {
  const { address, isConnected, chainId } = useAccount();
  const { switchChain, switchChainAsync, isPending: isSwitching } = useSwitchChain();

  const isWrongNetwork = isConnected && chainId !== sepolia.id;

  const switchToSepolia = () => switchChain({ chainId: sepolia.id });
  const switchToSepoliaAsync = () => switchChainAsync({ chainId: sepolia.id });

  return {
    address,
    isConnected,
    chainId,
    isWrongNetwork,
    isSwitching,
    switchToSepolia,
    switchToSepoliaAsync,
    sepoliaChainId: sepolia.id,
  };
}
