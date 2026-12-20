import { StyleSheet, Text, View } from 'react-native';

import { Colors, FontSize, Spacing } from '@/constants/theme';

// Placeholder: the menu is built in Phase 2.
export default function MenuScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>The menu is coming soon.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: Spacing.l },
  text: { fontSize: FontSize.body, color: Colors.text },
});
