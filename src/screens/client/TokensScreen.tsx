import { useMemo, useState } from 'react';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { Screen } from '../../components/Screen';
import { PrimaryButton } from '../../components/PrimaryButton';
import { SegmentedControl } from '../../components/SegmentedControl';
import { THEME } from '../../constants/theme';
import { usePurchaseTokensMutation, useTokensQuery } from '../../hooks/useTokens';
import type { TokenHistoryItem, TokenPurchaseMethod } from '../../types/tokens';

const METHOD_OPTIONS = [
  { label: 'Mobile Money', value: 'mobile_money' as const },
  { label: 'Card', value: 'card' as const },
] as const;

const AMOUNTS = [5, 10, 20, 50] as const;

function formatDate(iso: string) {
  try {
    const d = new Date(iso);
    return d.toLocaleString();
  } catch {
    return iso;
  }
}

function HistoryRow({ item }: { item: TokenHistoryItem }) {
  const amount = item.amount;
  const sign = amount > 0 ? '+' : '';
  return (
    <View style={styles.historyRow}>
      <View style={{ flex: 1 }}>
        <Text style={styles.historyTitle}>
          {item.type === 'purchase' ? 'Purchase' : item.type === 'spend' ? 'Spend' : 'Refund'}
        </Text>
        <Text style={styles.historySub}>
          {formatDate(item.createdAt)}
          {item.method ? ` • ${item.method.replace('_', ' ')}` : ''}
        </Text>
        {!!item.note && <Text style={styles.historyNote}>{item.note}</Text>}
      </View>
      <Text style={[styles.historyAmount, amount < 0 ? styles.negative : styles.positive]}>
        {sign}
        {amount}
      </Text>
    </View>
  );
}

export function TokensScreen() {
  const [method, setMethod] = useState<TokenPurchaseMethod>('mobile_money');
  const [amount, setAmount] = useState<(typeof AMOUNTS)[number]>(10);

  const tokens = useTokensQuery();
  const purchase = usePurchaseTokensMutation();

  const balance = tokens.data?.balance ?? 0;
  const history = useMemo(() => tokens.data?.history ?? [], [tokens.data?.history]);

  const canBuy = !purchase.isPending;

  return (
    <Screen padded scroll={false}>
      <View style={styles.balanceCard}>
        <Text style={styles.balanceLabel}>Token balance</Text>
        <Text style={styles.balanceValue}>{balance}</Text>
        <Text style={styles.balanceHint}>Use tokens to pay for rides.</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Purchase</Text>
        <SegmentedControl value={method} options={METHOD_OPTIONS} onChange={setMethod} />

        <View style={styles.amountRow}>
          {AMOUNTS.map((a) => {
            const active = a === amount;
            return (
              <Pressable
                key={a}
                onPress={() => setAmount(a)}
                style={[styles.amountChip, active ? styles.amountChipActive : null]}
              >
                <Text style={[styles.amountChipText, active ? styles.amountChipTextActive : null]}>
                  {a}
                </Text>
              </Pressable>
            );
          })}
        </View>

        <PrimaryButton
          title={purchase.isPending ? 'Processing…' : `Buy ${amount} tokens`}
          onPress={() => purchase.mutate({ amount, method })}
          disabled={!canBuy}
          style={{ marginTop: 10 }}
        />

        <Text style={styles.mockNote}>
          Payments are mocked for now. Backend integration will replace this in a later phase.
        </Text>
      </View>

      <View style={styles.section}>
        <View style={styles.historyHeader}>
          <Text style={styles.sectionTitle}>History</Text>
          <Pressable onPress={() => tokens.refetch()} disabled={tokens.isFetching}>
            <Text style={[styles.refresh, tokens.isFetching ? { opacity: 0.5 } : null]}>
              Refresh
            </Text>
          </Pressable>
        </View>

        <FlatList
          data={history}
          keyExtractor={(i) => i.id}
          renderItem={({ item }) => <HistoryRow item={item} />}
          ItemSeparatorComponent={() => <View style={styles.sep} />}
          contentContainerStyle={{ paddingBottom: 30 }}
          ListEmptyComponent={
            <View style={{ paddingVertical: 16 }}>
              <Text style={{ color: THEME.colors.muted }}>No token activity yet.</Text>
            </View>
          }
        />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  balanceCard: {
    borderWidth: 1,
    borderColor: THEME.colors.border,
    borderRadius: THEME.radius.lg,
    padding: 14,
    backgroundColor: '#fff',
  },
  balanceLabel: { color: THEME.colors.muted, fontWeight: '700' },
  balanceValue: { marginTop: 6, fontSize: 34, fontWeight: '900', color: THEME.colors.text },
  balanceHint: { marginTop: 4, color: THEME.colors.muted },

  section: { marginTop: 14, flex: 1 },
  sectionTitle: { fontWeight: '900', color: THEME.colors.text, marginBottom: 10, fontSize: 16 },

  amountRow: { flexDirection: 'row', gap: 10, marginTop: 10, flexWrap: 'wrap' },
  amountChip: {
    borderWidth: 1,
    borderColor: THEME.colors.border,
    borderRadius: 999,
    paddingVertical: 8,
    paddingHorizontal: 14,
    backgroundColor: '#fff',
  },
  amountChipActive: { backgroundColor: THEME.colors.primary, borderColor: THEME.colors.primary },
  amountChipText: { fontWeight: '900', color: THEME.colors.text },
  amountChipTextActive: { color: '#fff' },

  mockNote: { marginTop: 8, color: THEME.colors.muted },

  historyHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  refresh: { color: THEME.colors.primary, fontWeight: '800' },
  sep: { height: 10 },
  historyRow: {
    borderWidth: 1,
    borderColor: THEME.colors.border,
    borderRadius: THEME.radius.lg,
    padding: 12,
    backgroundColor: '#fff',
    flexDirection: 'row',
    gap: 10,
    alignItems: 'flex-start',
  },
  historyTitle: { fontWeight: '900', color: THEME.colors.text },
  historySub: { marginTop: 4, color: THEME.colors.muted, fontWeight: '600' },
  historyNote: { marginTop: 4, color: THEME.colors.muted },
  historyAmount: { fontWeight: '900', fontSize: 16, minWidth: 52, textAlign: 'right' },
  positive: { color: '#166534' },
  negative: { color: THEME.colors.danger },
});

