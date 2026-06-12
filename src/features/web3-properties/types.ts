export type TxStatus = 'pending' | 'confirmed';

export type TxEntry = {
  txHash: string;
  propertyId: string;
  timestamp: string;
  status: TxStatus;
};

export type OnChainProperty = { id: string; index: number };
