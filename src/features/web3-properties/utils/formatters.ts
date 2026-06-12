export const truncateHash = (hash: string): string => (hash.length > 12 ? `${hash.slice(0, 6)}...${hash.slice(-4)}` : hash);

export const formatTime = (iso: string): string => {
  try {
    return new Date(iso).toLocaleString('en-GB', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' });
  } catch {
    return iso;
  }
};
