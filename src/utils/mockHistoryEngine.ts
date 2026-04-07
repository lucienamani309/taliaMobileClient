import type { Trip } from '../types/trip';

let trips: Trip[] = [
  {
    id: 'trip_hist_1',
    status: 'trip_completed',
    serviceTier: 'eco',
    pickup: { latitude: 3.848, longitude: 11.502 },
    destination: { latitude: 3.86, longitude: 11.515 },
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 26).toISOString(),
    price: 1200,
    driver: {
      id: 'drv_1',
      name: 'Kenny',
      rating: 4.7,
      vehicle: 'Moto',
      plateNumber: 'LT-201-MO',
    },
    riderRating: null,
  },
  {
    id: 'trip_hist_2',
    status: 'trip_completed',
    serviceTier: 'confort',
    pickup: { latitude: 3.86, longitude: 11.51 },
    destination: { latitude: 3.872, longitude: 11.53 },
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 8).toISOString(),
    price: 2600,
    driver: {
      id: 'drv_2',
      name: 'Amina',
      rating: 4.9,
      vehicle: 'Toyota Corolla',
      plateNumber: 'LT-778-CA',
    },
    riderRating: 5,
  },
];

function wait(ms: number) {
  return new Promise<void>((r) => setTimeout(r, ms));
}

export async function mockListTrips(): Promise<Trip[]> {
  await wait(350);
  return [...trips].sort((a, b) => (b.createdAt ?? '').localeCompare(a.createdAt ?? ''));
}

export async function mockGetTrip(id: string): Promise<Trip> {
  await wait(250);
  const t = trips.find((x) => x.id === id);
  if (!t) throw new Error('Trip not found');
  return t;
}

export async function mockSubmitRating(id: string, rating: number): Promise<Trip> {
  await wait(450);
  trips = trips.map((t) => (t.id === id ? { ...t, riderRating: rating } : t));
  const updated = trips.find((x) => x.id === id);
  if (!updated) throw new Error('Trip not found');
  return updated;
}

