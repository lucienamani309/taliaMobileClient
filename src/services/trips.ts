import { http } from './http';
import type { CreateTripRequest, Trip, TripRatingRequest } from '../types/trip';

export const tripsService = {
  async createTrip(payload: CreateTripRequest): Promise<Trip> {
    const res = await http.post<Trip>('/api/trips', payload);
    return res.data;
  },
  async getTrip(id: string): Promise<Trip> {
    const res = await http.get<Trip>(`/api/trips/${id}`);
    return res.data;
  },
  async listTrips(): Promise<Trip[]> {
    const res = await http.get<Trip[]>('/api/trips');
    return res.data;
  },
  async submitRating(id: string, payload: TripRatingRequest): Promise<Trip> {
    const res = await http.post<Trip>(`/api/trips/${id}/rating`, payload);
    return res.data;
  },
};

