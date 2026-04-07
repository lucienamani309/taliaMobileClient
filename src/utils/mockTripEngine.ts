import type { LatLng } from '../types/geo';
import type { DriverInfo, Trip, TripServiceTier, TripStatus } from '../types/trip';

function wait(ms: number) {
  return new Promise<void>((resolve) => setTimeout(resolve, ms));
}

function jitter(n: number, amt: number) {
  return n + (Math.random() * 2 - 1) * amt;
}

function makeDriver(tier: TripServiceTier): DriverInfo {
  return {
    id: 'drv_mock_1',
    name: tier === 'eco' ? 'Kenny' : 'Amina',
    rating: tier === 'eco' ? 4.7 : 4.9,
    vehicle: tier === 'eco' ? 'Moto' : 'Toyota Corolla',
    plateNumber: tier === 'eco' ? 'LT-201-MO' : 'LT-778-CA',
  };
}

export async function mockCreateTrip(args: {
  tier: TripServiceTier;
  pickup: LatLng;
  destination: LatLng;
}): Promise<Trip> {
  await wait(600);
  return {
    id: `trip_mock_${Date.now()}`,
    status: 'searching',
    serviceTier: args.tier,
    pickup: args.pickup,
    destination: args.destination,
    driver: null,
    estimatedPrice: args.tier === 'eco' ? 1000 : 2400,
    estimatedTimeMin: args.tier === 'eco' ? 8 : 7,
  };
}

export async function mockProgressTrip(trip: Trip): Promise<Trip> {
  await wait(900);

  const currentStatus = trip.status;
  const next: TripStatus =
    currentStatus === 'searching'
      ? 'assigned'
      : currentStatus === 'assigned'
        ? 'driver_arriving'
        : currentStatus === 'driver_arriving'
          ? 'trip_started'
          : currentStatus === 'trip_started'
            ? 'trip_completed'
            : 'trip_completed';

  const driver = trip.driver ?? makeDriver(trip.serviceTier);

  // Simple "real-time" movement: driver moves slightly toward pickup/destination.
  const target = next === 'trip_started' || next === 'trip_completed' ? trip.destination : trip.pickup;
  const from = driver.location ?? {
    latitude: jitter(trip.pickup.latitude, 0.01),
    longitude: jitter(trip.pickup.longitude, 0.01),
  };
  const moved = {
    latitude: from.latitude + (target.latitude - from.latitude) * 0.35,
    longitude: from.longitude + (target.longitude - from.longitude) * 0.35,
  };

  return {
    ...trip,
    status: next,
    driver: {
      ...driver,
      location: moved,
    },
  };
}

