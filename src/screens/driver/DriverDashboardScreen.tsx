import { StyleSheet, Text, View } from 'react-native';
import { Screen } from '../../components/Screen';
import { THEME } from '../../constants/theme';

export function DriverDashboardScreen() {
  return (
    <Screen>
      <View style={styles.container}>
        <Text style={styles.title}>Driver Dashboard</Text>
        <Text style={styles.subtitle}>Welcome to Talia Trans!</Text>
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
