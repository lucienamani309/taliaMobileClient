export type TokenPurchaseMethod = 'mobile_money' | 'card';

export type TokenHistoryItem = {
  id: string;
  type: 'purchase' | 'spend' | 'refund';
  amount: number;
  createdAt: string; // ISO
  method?: TokenPurchaseMethod;
  note?: string;
};

export type TokensSnapshot = {
  balance: number;
  history: TokenHistoryItem[];
};

export type PurchaseTokensRequest = {
  amount: number;
  method: TokenPurchaseMethod;
};

