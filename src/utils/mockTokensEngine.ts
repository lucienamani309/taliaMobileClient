import type { PurchaseTokensRequest, TokenHistoryItem, TokensSnapshot } from '../types/tokens';

let snapshot: TokensSnapshot = {
  balance: 12,
  history: [
    {
      id: 'tok_1',
      type: 'purchase',
      amount: 10,
      method: 'mobile_money',
      createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 2).toISOString(),
      note: 'Initial top-up',
    },
    {
      id: 'tok_2',
      type: 'spend',
      amount: -3,
      createdAt: new Date(Date.now() - 1000 * 60 * 60 * 18).toISOString(),
      note: 'Trip payment',
    },
    {
      id: 'tok_3',
      type: 'purchase',
      amount: 5,
      method: 'card',
      createdAt: new Date(Date.now() - 1000 * 60 * 90).toISOString(),
      note: 'Top-up',
    },
  ],
};

function wait(ms: number) {
  return new Promise<void>((r) => setTimeout(r, ms));
}

export async function mockGetTokens(): Promise<TokensSnapshot> {
  await wait(350);
  return snapshot;
}

export async function mockPurchaseTokens(payload: PurchaseTokensRequest): Promise<TokensSnapshot> {
  await wait(600);
  const item: TokenHistoryItem = {
    id: `tok_${Date.now()}`,
    type: 'purchase',
    amount: payload.amount,
    method: payload.method,
    createdAt: new Date().toISOString(),
    note: payload.method === 'card' ? 'Card (mock)' : 'Mobile Money (mock)',
  };
  snapshot = {
    balance: snapshot.balance + payload.amount,
    history: [item, ...snapshot.history],
  };
  return snapshot;
}

