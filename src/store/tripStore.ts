import { create } from 'zustand';
import type { Trip, TripStatus } from '../types/trip';

type TripState = {
  activeTrip: Trip | null;
  status: TripStatus | null;
  setActiveTrip: (trip: Trip) => void;
  clearTrip: () => void;
  mergeTripUpdate: (trip: Trip) => void;
};

export const tripStore = create<TripState>((set, get) => ({
  activeTrip: null,
  status: null,
  setActiveTrip: (trip) => set({ activeTrip: trip, status: trip.status }),
  clearTrip: () => set({ activeTrip: null, status: null }),
  mergeTripUpdate: (trip) => {
    const current = get().activeTrip;
    if (current && current.id !== trip.id) return;
    set({ activeTrip: trip, status: trip.status });
  },
}));

