import { StyleSheet, Text, View } from 'react-native';
import { Screen } from '../../components/Screen';
import { THEME } from '../../constants/theme';

export function DriverRidesScreen() {
  return (
    <Screen>
      <View style={styles.container}>
        <Text style={styles.title}>Active Rides</Text>
        <Text style={styles.subtitle}>No active rides at the moment.</Text>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: THEME.spacing.lg,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: THEME.colors.text,
  },
  subtitle: {
    fontSize: 16,
    color: THEME.colors.muted,
    marginTop: THEME.spacing.sm,
  },
});
