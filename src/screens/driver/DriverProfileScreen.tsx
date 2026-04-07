import { StyleSheet, Text, View } from 'react-native';
import { Screen } from '../../components/Screen';
import { THEME } from '../../constants/theme';
import { PrimaryButton } from '../../components/PrimaryButton';
import { authStore } from '../../store/authStore';

export function DriverProfileScreen() {
  const logout = authStore((s) => s.logout);

  return (
    <Screen>
      <View style={styles.container}>
        <Text style={styles.title}>Profile</Text>
        <PrimaryButton title="Log Out" onPress={() => void logout()} />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'stretch',
    padding: THEME.spacing.lg,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: THEME.colors.text,
    textAlign: 'center',
    marginBottom: THEME.spacing.xl,
  },
});
