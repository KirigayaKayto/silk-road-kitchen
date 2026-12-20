import { StyleSheet, Text, View } from 'react-native';

import { Colors, FontSize, Spacing } from '@/constants/theme';

// Placeholder: My Bookings is built in Phase 5.
export default function BookingsScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>You have no bookings yet.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: Spacing.l },
  text: { fontSize: FontSize.body, color: Colors.text },
});
