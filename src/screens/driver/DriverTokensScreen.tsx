import { StyleSheet, Text, View } from 'react-native';
import { Screen } from '../../components/Screen';
import { THEME } from '../../constants/theme';

export function DriverTokensScreen() {
  return (
    <Screen>
      <View style={styles.container}>
        <Text style={styles.title}>Tokens Management</Text>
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
});
