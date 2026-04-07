import type { ReactNode } from 'react';
import { KeyboardAvoidingView, Platform, ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

type Props = {
  children: ReactNode;
  padded?: boolean;
  scroll?: boolean;
};

export function Screen({ children, padded = true, scroll }: Props) {
  const insets = useSafeAreaInsets();
  const content = (
    <View style={[styles.inner, padded ? styles.padded : null]}>{children}</View>
  );

  return (
    <KeyboardAvoidingView
      style={[styles.root, { paddingTop: insets.top, paddingBottom: insets.bottom }]}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      {scroll ? <ScrollView keyboardShouldPersistTaps="handled">{content}</ScrollView> : content}
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#fff' },
  inner: { flex: 1 },
  padded: { paddingHorizontal: 20, paddingTop: 16 },
});

