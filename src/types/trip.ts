import type { LatLng } from './geo';

export type TripStatus =
  | 'searching'
  | 'assigned'
  | 'driver_arriving'
  | 'trip_started'
  | 'trip_completed';

export type TripServiceTier = 'eco' | 'confort';

export type DriverInfo = {
  id: string;
  name: string;
  rating: number;
  vehicle: string;
  plateNumber: string;
  location?: LatLng;
};

export type Trip = {
  id: string;
  status: TripStatus;
  serviceTier: TripServiceTier;
  pickup: LatLng;
  destination: LatLng;
  riderId?: string;
  driver?: DriverInfo | null;
  estimatedPrice?: number;
  estimatedTimeMin?: number;
  createdAt?: string; // ISO
  price?: number;
  riderRating?: number | null;
};

export type CreateTripRequest = {
  serviceTier: TripServiceTier;
  pickup: LatLng;
  destination: LatLng;
};

export type TripRatingRequest = {
  rating: number; // 1..5
};

