import { useEffect, useMemo, useRef, useState } from 'react';
import { Alert, Pressable, StyleSheet, Text, View } from 'react-native';
import MapView, { Marker, PROVIDER_GOOGLE, type Region } from 'react-native-maps';
import * as Location from 'expo-location';
import { THEME } from '../../constants/theme';
import type { LatLng } from '../../types/geo';
import { SegmentedControl } from '../../components/SegmentedControl';
import { PrimaryButton } from '../../components/PrimaryButton';
import { tripStore } from '../../store/tripStore';
import { useActiveTripPolling, useCreateTripMutation } from '../../hooks/useTripFlow';
import { mockCreateTrip, mockProgressTrip } from '../../utils/mockTripEngine';
import type { Trip } from '../../types/trip';
import { useUserProfileQuery } from '../../hooks/useUserProfile';

type ServiceTier = 'eco' | 'confort';

const SERVICE_OPTIONS = [
  { label: 'Eco', value: 'eco' as const },
  { label: 'Confort', value: 'confort' as const },
] as const;

function toRegion(coords: LatLng): Region {
  return {
    latitude: coords.latitude,
    longitude: coords.longitude,
    latitudeDelta: 0.01,
    longitudeDelta: 0.01,
  };
}

export function HomeScreen() {
  useUserProfileQuery();
  const [tier, setTier] = useState<ServiceTier>('eco');
  const [location, setLocation] = useState<LatLng | null>(null);
  const [region, setRegion] = useState<Region | null>(null);
  const [destinationLabel, setDestinationLabel] = useState<string | null>(null);
  const [destination, setDestination] = useState<LatLng | null>(null);

  const activeTrip = tripStore((s) => s.activeTrip);
  const tripStatus = tripStore((s) => s.status);
  const setActiveTrip = tripStore((s) => s.setActiveTrip);
  const mergeTripUpdate = tripStore((s) => s.mergeTripUpdate);
  const clearTrip = tripStore((s) => s.clearTrip);

  const createTrip = useCreateTripMutation();
  useActiveTripPolling();
  const mockTimerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    let mounted = true;
    (async () => {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        Alert.alert('Location required', 'Please enable location to request a ride.');
        return;
      }

      const pos = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.Balanced,
      });
      if (!mounted) return;
      const coords = { latitude: pos.coords.latitude, longitude: pos.coords.longitude };
      setLocation(coords);
      setRegion(toRegion(coords));
    })().catch(() => {
      // Keep UI usable even if location fails.
    });
    return () => {
      mounted = false;
    };
  }, []);

  const estimates = useMemo(() => {
    // Phase 2: mock estimates (replace with backend pricing later)
    if (!destinationLabel) return null;
    if (tier === 'eco') return { price: 'XAF 800 - 1,200', time: '6 - 10 min' };
    return { price: 'XAF 1,800 - 2,800', time: '5 - 9 min' };
  }, [tier, destinationLabel]);

  function onSelectDestination() {
    // Phase 2/3: placeholder (destination search/picker comes later)
    // For now we mock a destination slightly offset from user.
    if (!location) return;
    const dest = { latitude: location.latitude + 0.01, longitude: location.longitude + 0.008 };
    setDestination(dest);
    setDestinationLabel('Destination selected (mock)');
  }

  async function onConfirmRide() {
    if (!location || !destination) return;

    // Phase 3: call backend. If not available yet, fall back to a local mock engine.
    try {
      const trip = await createTrip.mutateAsync({
        serviceTier: tier,
        pickup: location,
        destination,
      });
      setActiveTrip(trip);
    } catch {
      const t = await mockCreateTrip({ tier, pickup: location, destination });
      setActiveTrip(t);

      if (mockTimerRef.current) clearInterval(mockTimerRef.current);
      mockTimerRef.current = setInterval(async () => {
        const current = tripStore.getState().activeTrip;
        if (!current) return;
        if (current.status === 'trip_completed') {
          if (mockTimerRef.current) clearInterval(mockTimerRef.current);
          mockTimerRef.current = null;
          return;
        }
        const next = await mockProgressTrip(current);
        mergeTripUpdate(next);
      }, 1800);
    }
  }

  useEffect(() => {
    return () => {
      if (mockTimerRef.current) clearInterval(mockTimerRef.current);
    };
  }, []);

  const driver = activeTrip?.driver ?? null;

  return (
    <View style={styles.root}>
      <View style={styles.mapWrap}>
        {region ? (
          <MapView
            provider={PROVIDER_GOOGLE}
            style={StyleSheet.absoluteFill}
            initialRegion={region}
            showsUserLocation
            showsMyLocationButton
            showsCompass={false}
            toolbarEnabled={false}
          >
            {location && <Marker coordinate={location} title="You" />}
            {destination && <Marker coordinate={destination} title="Destination" pinColor={THEME.colors.primary} />}
            {driver?.location && (
              <Marker coordinate={driver.location} title={driver.name} pinColor="#111827" />
            )}
          </MapView>
        ) : (
          <View style={styles.mapSkeleton} />
        )}
      </View>

      <View style={styles.panel}>
        {tripStatus && activeTrip ? (
          <View>
            {tripStatus === 'searching' ? (
              <View style={styles.banner}>
                <Text style={styles.bannerTitle}>Searching for driver…</Text>
                <Text style={styles.bannerSub}>We’re matching you with a nearby driver.</Text>
              </View>
            ) : (
              <View style={styles.driverCard}>
                <Text style={styles.driverTitle}>Driver</Text>
                <Text style={styles.driverName}>{driver?.name ?? '—'}</Text>
                <Text style={styles.driverMeta}>
                  Rating: {driver?.rating?.toFixed(1) ?? '—'} • {driver?.vehicle ?? '—'} •{' '}
                  {driver?.plateNumber ?? '—'}
                </Text>
                <Text style={styles.statusLine}>Status: {tripStatus}</Text>
              </View>
            )}

            <View style={styles.tripActions}>
              <PrimaryButton
                title={tripStatus === 'trip_completed' ? 'Trip completed' : 'End / Clear trip'}
                onPress={() => {
                  clearTrip();
                }}
                disabled={false}
              />
            </View>
          </View>
        ) : (
          <View>
            <Pressable onPress={onSelectDestination} style={styles.destinationBtn}>
              <Text style={styles.destinationTitle}>Destination</Text>
              <Text style={styles.destinationValue}>
                {destinationLabel ?? 'Tap to select your destination'}
              </Text>
            </Pressable>

            <View style={styles.row}>
              <Text style={styles.label}>Service</Text>
              <View style={{ flex: 1 }} />
            </View>
            <SegmentedControl value={tier} options={SERVICE_OPTIONS} onChange={setTier} />

            <View style={styles.estimatesRow}>
              <View style={styles.estimateBox}>
                <Text style={styles.estimateLabel}>Estimated price</Text>
                <Text style={styles.estimateValue}>{estimates?.price ?? '—'}</Text>
              </View>
              <View style={styles.estimateBox}>
                <Text style={styles.estimateLabel}>Estimated time</Text>
                <Text style={styles.estimateValue}>{estimates?.time ?? '—'}</Text>
              </View>
            </View>

            <PrimaryButton
              title={createTrip.isPending ? 'Requesting…' : 'Confirm ride'}
              onPress={onConfirmRide}
              disabled={!location || !destinationLabel || createTrip.isPending}
              style={{ marginTop: 12 }}
            />
          </View>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: THEME.colors.bg },
  mapWrap: { flex: 1, backgroundColor: '#EEF2F7' },
  mapSkeleton: { flex: 1, backgroundColor: '#EEF2F7' },
  panel: {
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 16,
    borderTopWidth: 1,
    borderTopColor: THEME.colors.border,
    backgroundColor: THEME.colors.panel,
  },
  destinationBtn: {
    borderWidth: 1,
    borderColor: THEME.colors.border,
    borderRadius: THEME.radius.lg,
    padding: 12,
    backgroundColor: '#fff',
  },
  destinationTitle: { fontWeight: '800', color: THEME.colors.text },
  destinationValue: { marginTop: 4, color: THEME.colors.muted },
  row: { flexDirection: 'row', alignItems: 'center', marginTop: 12, marginBottom: 8 },
  label: { fontWeight: '800', color: THEME.colors.text },
  estimatesRow: { flexDirection: 'row', gap: 10, marginTop: 12 },
  estimateBox: {
    flex: 1,
    borderWidth: 1,
    borderColor: THEME.colors.border,
    borderRadius: THEME.radius.lg,
    padding: 12,
    backgroundColor: '#fff',
  },
  estimateLabel: { color: THEME.colors.muted, fontWeight: '700' },
  estimateValue: { marginTop: 6, fontSize: 16, fontWeight: '900', color: THEME.colors.text },
  banner: {
    borderWidth: 1,
    borderColor: THEME.colors.border,
    borderRadius: THEME.radius.lg,
    padding: 12,
    backgroundColor: '#F9FAFB',
  },
  bannerTitle: { fontWeight: '900', color: THEME.colors.text },
  bannerSub: { marginTop: 4, color: THEME.colors.muted },
  driverCard: {
    borderWidth: 1,
    borderColor: THEME.colors.border,
    borderRadius: THEME.radius.lg,
    padding: 12,
    backgroundColor: '#fff',
  },
  driverTitle: { fontWeight: '900', color: THEME.colors.text },
  driverName: { marginTop: 6, fontSize: 18, fontWeight: '900', color: THEME.colors.text },
  driverMeta: { marginTop: 4, color: THEME.colors.muted, fontWeight: '600' },
  statusLine: { marginTop: 8, fontWeight: '800', color: THEME.colors.text },
  tripActions: { marginTop: 12 },
});

