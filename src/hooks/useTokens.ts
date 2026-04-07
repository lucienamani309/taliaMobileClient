import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import type { PurchaseTokensRequest, TokensSnapshot } from '../types/tokens';
import { tokensService } from '../services/tokens';
import { mockGetTokens, mockPurchaseTokens } from '../utils/mockTokensEngine';

const TOKENS_KEY = ['tokens'] as const;

export function useTokensQuery() {
  return useQuery({
    queryKey: TOKENS_KEY,
    queryFn: async () => {
      try {
        return await tokensService.getTokens();
      } catch {
        return await mockGetTokens();
      }
    },
    staleTime: 1000 * 20,
  });
}

export function usePurchaseTokensMutation() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (payload: PurchaseTokensRequest): Promise<TokensSnapshot> => {
      try {
        return await tokensService.purchaseTokens(payload);
      } catch {
        return await mockPurchaseTokens(payload);
      }
    },
    onSuccess: (data) => {
      qc.setQueryData(TOKENS_KEY, data);
    },
  });
}

