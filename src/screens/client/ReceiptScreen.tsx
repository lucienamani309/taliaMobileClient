import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useMemo, useState } from 'react';
import { ActivityIndicator, Pressable, StyleSheet, Text, View } from 'react-native';
import { Screen } from '../../components/Screen';
import { THEME } from '../../constants/theme';
import { useSubmitTripRatingMutation, useTripReceiptQuery } from '../../hooks/useHistory';
import type { ClientStackParamList } from '../../navigation/types';

type Props = NativeStackScreenProps<ClientStackParamList, 'Receipt'>;

function formatDate(iso?: string) {
  if (!iso) return '—';
  try {
    return new Date(iso).toLocaleString();
  } catch {
    return iso;
  }
}

function StarRating({
  value,
  onChange,
  disabled,
}: {
  value: number;
  onChange: (n: number) => void;
  disabled?: boolean;
}) {
  return (
    <View style={styles.stars}>
      {[1, 2, 3, 4, 5].map((n) => {
        const active = n <= value;
        return (
          <Pressable
            key={n}
            onPress={() => onChange(n)}
            disabled={disabled}
            style={[styles.star, active ? styles.starActive : null, disabled ? { opacity: 0.6 } : null]}
          >
            <Text style={[styles.starText, active ? styles.starTextActive : null]}>{n}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

export function ReceiptScreen({ route }: Props) {
  const { tripId } = route.params;
  const q = useTripReceiptQuery(tripId);
  const trip = q.data;

  const submit = useSubmitTripRatingMutation(tripId);
  const initialRating = trip?.riderRating ?? 0;
  const [rating, setRating] = useState(initialRating);

  const canRate = useMemo(() => trip?.status === 'trip_completed' && !trip?.riderRating, [trip]);

  async function onSubmitRating() {
    if (!canRate) return;
    await submit.mutateAsync(rating);
  }

  if (!trip) {
    return (
      <Screen padded>
        <View style={{ paddingTop: 20 }}>
          <ActivityIndicator />
        </View>
      </Screen>
    );
  }

  return (
    <Screen padded scroll>
      <View style={styles.card}>
        <Text style={styles.title}>Trip receipt</Text>

        <View style={styles.kv}>
          <Text style={styles.k}>Date</Text>
          <Text style={styles.v}>{formatDate(trip.createdAt)}</Text>
        </View>
        <View style={styles.kv}>
          <Text style={styles.k}>Status</Text>
          <Text style={styles.v}>{trip.status.replaceAll('_', ' ')}</Text>
        </View>
        <View style={styles.kv}>
          <Text style={styles.k}>Service</Text>
          <Text style={styles.v}>{trip.serviceTier === 'eco' ? 'Eco' : 'Confort'}</Text>
        </View>
        <View style={styles.kv}>
          <Text style={styles.k}>Driver</Text>
          <Text style={styles.v}>
            {trip.driver ? `${trip.driver.name} • ${trip.driver.vehicle} • ${trip.driver.plateNumber}` : '—'}
          </Text>
        </View>
        <View style={styles.kv}>
          <Text style={styles.k}>Price</Text>
          <Text style={styles.v}>{trip.price != null ? `XAF ${trip.price}` : '—'}</Text>
        </View>
      </View>

      <View style={styles.card}>
        <Text style={styles.title}>Rate this trip</Text>

        {trip.riderRating ? (
          <Text style={styles.ratingDone}>You rated: {trip.riderRating}/5</Text>
        ) : trip.status !== 'trip_completed' ? (
          <Text style={styles.ratingHint}>Rating will be available when the trip is completed.</Text>
        ) : (
          <>
            <StarRating value={rating} onChange={setRating} disabled={submit.isPending} />
            <Pressable
              onPress={onSubmitRating}
              disabled={rating < 1 || submit.isPending}
              style={[
                styles.rateBtn,
                rating < 1 || submit.isPending ? { opacity: 0.5 } : null,
              ]}
            >
              <Text style={styles.rateBtnText}>{submit.isPending ? 'Submitting…' : 'Submit rating'}</Text>
            </Pressable>
          </>
        )}
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  card: {
    borderWidth: 1,
    borderColor: THEME.colors.border,
    borderRadius: THEME.radius.lg,
    padding: 14,
    backgroundColor: '#fff',
    marginBottom: 12,
  },
  title: { fontWeight: '900', color: THEME.colors.text, marginBottom: 10, fontSize: 16 },
  kv: { flexDirection: 'row', gap: 10, paddingVertical: 6 },
  k: { width: 70, color: THEME.colors.muted, fontWeight: '700' },
  v: { flex: 1, color: THEME.colors.text, fontWeight: '700' },
  ratingHint: { color: THEME.colors.muted, fontWeight: '600' },
  ratingDone: { color: THEME.colors.text, fontWeight: '900' },
  stars: { flexDirection: 'row', gap: 8, marginTop: 8 },
  star: {
    width: 44,
    height: 44,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: THEME.colors.border,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#fff',
  },
  starActive: { backgroundColor: THEME.colors.primary, borderColor: THEME.colors.primary },
  starText: { fontWeight: '900', color: THEME.colors.text },
  starTextActive: { color: '#fff' },
  rateBtn: {
    marginTop: 12,
    height: 48,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: THEME.colors.primary,
  },
  rateBtnText: { color: '#fff', fontWeight: '900' },
});

