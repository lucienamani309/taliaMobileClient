import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { Screen } from '../../components/Screen';
import { THEME } from '../../constants/theme';
import { useTripsHistoryQuery } from '../../hooks/useHistory';
import type { ClientStackParamList } from '../../navigation/types';
import type { Trip } from '../../types/trip';

type Props = NativeStackScreenProps<ClientStackParamList, 'History'>;

function formatDate(iso?: string) {
  if (!iso) return '—';
  try {
    return new Date(iso).toLocaleString();
  } catch {
    return iso;
  }
}

function TripRow({ item, onPress }: { item: Trip; onPress: () => void }) {
  return (
    <Pressable onPress={onPress} style={styles.row}>
      <View style={{ flex: 1 }}>
        <Text style={styles.rowTitle}>
          {item.serviceTier === 'eco' ? 'Eco' : 'Confort'} • {item.status.replaceAll('_', ' ')}
        </Text>
        <Text style={styles.rowSub}>
          {formatDate(item.createdAt)} • Driver: {item.driver?.name ?? '—'}
        </Text>
      </View>
      <View style={{ alignItems: 'flex-end' }}>
        <Text style={styles.rowPrice}>{item.price != null ? `XAF ${item.price}` : '—'}</Text>
        <Text style={styles.rowRating}>
          {item.riderRating ? `You rated: ${item.riderRating}/5` : item.status === 'trip_completed' ? 'Rate trip' : ''}
        </Text>
      </View>
    </Pressable>
  );
}

export function HistoryScreen({ navigation }: Props) {
  const q = useTripsHistoryQuery();
  const trips = q.data ?? [];

  return (
    <Screen padded={false} scroll={false}>
      <FlatList
        data={trips}
        keyExtractor={(t) => t.id}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <TripRow item={item} onPress={() => navigation.navigate('Receipt', { tripId: item.id })} />
        )}
        refreshing={q.isFetching}
        onRefresh={() => q.refetch()}
        ItemSeparatorComponent={() => <View style={{ height: 10 }} />}
        ListEmptyComponent={
          <View style={styles.empty}>
            <Text style={styles.emptyTitle}>No trips yet</Text>
            <Text style={styles.emptySub}>Your completed rides will appear here.</Text>
          </View>
        }
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  list: { padding: 16, paddingBottom: 30 },
  row: {
    borderWidth: 1,
    borderColor: THEME.colors.border,
    borderRadius: THEME.radius.lg,
    padding: 12,
    backgroundColor: '#fff',
    flexDirection: 'row',
    gap: 10,
  },
  rowTitle: { fontWeight: '900', color: THEME.colors.text },
  rowSub: { marginTop: 4, color: THEME.colors.muted, fontWeight: '600' },
  rowPrice: { fontWeight: '900', color: THEME.colors.text },
  rowRating: { marginTop: 4, color: THEME.colors.primary, fontWeight: '800' },
  empty: { padding: 20, alignItems: 'center' },
  emptyTitle: { fontWeight: '900', fontSize: 16, color: THEME.colors.text },
  emptySub: { marginTop: 6, color: THEME.colors.muted, textAlign: 'center' },
});

