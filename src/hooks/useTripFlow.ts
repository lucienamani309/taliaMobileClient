import { useEffect } from 'react';
import { useMutation, useQuery } from '@tanstack/react-query';
import type { CreateTripRequest } from '../types/trip';
import { tripsService } from '../services/trips';
import { tripStore } from '../store/tripStore';

export function useCreateTripMutation() {
  const setActiveTrip = tripStore((s) => s.setActiveTrip);
  return useMutation({
    mutationFn: (payload: CreateTripRequest) => tripsService.createTrip(payload),
    onSuccess: (trip) => setActiveTrip(trip),
  });
}

export function useActiveTripPolling() {
  const activeTripId = tripStore((s) => s.activeTrip?.id ?? null);
  const mergeTripUpdate = tripStore((s) => s.mergeTripUpdate);

  const q = useQuery({
    queryKey: ['trip', activeTripId],
    queryFn: () => tripsService.getTrip(activeTripId as string),
    enabled: !!activeTripId,
    refetchInterval: (query) => {
      const t = query.state.data;
      if (!t) return 2000;
      return t.status === 'trip_completed' ? false : 2000;
    },
  });

  useEffect(() => {
    if (q.data) mergeTripUpdate(q.data);
  }, [q.data, mergeTripUpdate]);

  return q;
}

