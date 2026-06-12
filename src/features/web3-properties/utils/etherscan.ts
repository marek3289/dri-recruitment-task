export function etherscanTxUrl(hash: string, chain: 'sepolia' = 'sepolia'): string {
  const base = chain === 'sepolia' ? 'https://sepolia.etherscan.io' : 'https://etherscan.io';

  return `${base}/tx/${hash}`;
}
