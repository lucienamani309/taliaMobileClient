import { memo } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { THEME } from '../constants/theme';

export type SegmentOption<T extends string> = { label: string; value: T };

type Props<T extends string> = {
  value: T;
  options: readonly SegmentOption<T>[];
  onChange: (next: T) => void;
};

export const SegmentedControl = memo(function SegmentedControl<T extends string>({
  value,
  options,
  onChange,
}: Props<T>) {
  return (
    <View style={styles.wrap}>
      {options.map((opt) => {
        const active = opt.value === value;
        return (
          <Pressable
            key={opt.value}
            onPress={() => onChange(opt.value)}
            style={[styles.item, active ? styles.itemActive : null]}
          >
            <Text style={[styles.text, active ? styles.textActive : null]}>{opt.label}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}) as <T extends string>(p: Props<T>) => React.JSX.Element;

const styles = StyleSheet.create({
  wrap: {
    flexDirection: 'row',
    borderWidth: 1,
    borderColor: THEME.colors.border,
    borderRadius: THEME.radius.md,
    overflow: 'hidden',
    backgroundColor: '#F9FAFB',
  },
  item: {
    flex: 1,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  itemActive: {
    backgroundColor: THEME.colors.primary,
  },
  text: { fontWeight: '700', color: THEME.colors.text },
  textActive: { color: '#fff' },
});

