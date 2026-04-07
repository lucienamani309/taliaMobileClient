import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import type { Trip } from '../types/trip';
import { tripsService } from '../services/trips';
import { mockGetTrip, mockListTrips, mockSubmitRating } from '../utils/mockHistoryEngine';

const TRIPS_KEY = ['trips'] as const;

export function useTripsHistoryQuery() {
  return useQuery({
    queryKey: TRIPS_KEY,
    queryFn: async () => {
      try {
        return await tripsService.listTrips();
      } catch {
        return await mockListTrips();
      }
    },
    staleTime: 1000 * 20,
  });
}

export function useTripReceiptQuery(tripId: string) {
  return useQuery({
    queryKey: ['trip', tripId, 'receipt'] as const,
    queryFn: async (): Promise<Trip> => {
      try {
        return await tripsService.getTrip(tripId);
      } catch {
        return await mockGetTrip(tripId);
      }
    },
    enabled: !!tripId,
    staleTime: 1000 * 10,
  });
}

export function useSubmitTripRatingMutation(tripId: string) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (rating: number) => {
      try {
        return await tripsService.submitRating(tripId, { rating });
      } catch {
        return await mockSubmitRating(tripId, rating);
      }
    },
    onSuccess: (updated) => {
      qc.setQueryData(['trip', tripId, 'receipt'], updated);
      qc.setQueryData(TRIPS_KEY, (prev: Trip[] | undefined) => {
        if (!prev) return prev;
        return prev.map((t) => (t.id === updated.id ? { ...t, riderRating: updated.riderRating } : t));
      });
    },
  });
}

