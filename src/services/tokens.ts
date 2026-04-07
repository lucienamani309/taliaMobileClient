import { http } from './http';
import type { PurchaseTokensRequest, TokensSnapshot } from '../types/tokens';

export const tokensService = {
  async getTokens(): Promise<TokensSnapshot> {
    const res = await http.get<TokensSnapshot>('/api/tokens');
    return res.data;
  },
  async purchaseTokens(payload: PurchaseTokensRequest): Promise<TokensSnapshot> {
    const res = await http.post<TokensSnapshot>('/api/tokens', payload);
    return res.data;
  },
};

