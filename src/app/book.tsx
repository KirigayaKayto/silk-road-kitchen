import { StyleSheet, Text, View } from 'react-native';

import { Colors, FontSize, Spacing } from '@/constants/theme';

// Placeholder: the Book a table screen is built in Phase 3.
export default function BookScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Booking a table is coming soon.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: Spacing.l },
  text: { fontSize: FontSize.body, color: Colors.text },
});
