import { useLocalSearchParams } from 'expo-router';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

import { Colors, FontSize, Spacing } from '@/constants/theme';
import { formatDate } from '@/utils/time';

// Phase 3: only the summary of the booking. Phase 4 adds the dishes.
export default function PreOrderScreen() {
  const params = useLocalSearchParams<{
    date: string;
    time: string;
    guests: string;
    table: string;
    name: string;
    phone: string;
  }>();

  return (
    <ScrollView contentContainerStyle={styles.content}>
      <View style={styles.free}>
        <Text style={styles.freeTitle}>✅ Table {params.table} is free</Text>
        <Text style={styles.text}>
          {formatDate(params.date)} at {params.time} · {params.guests} guests
        </Text>
        <Text style={styles.text}>
          {params.name} · {params.phone}
        </Text>
      </View>
      <Text style={styles.text}>Choosing dishes comes in the next phase.</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: {
    padding: Spacing.l,
    gap: Spacing.m,
    width: '100%',
    maxWidth: 600,
    alignSelf: 'center',
  },
  free: {
    backgroundColor: '#E7F3EC',
    borderColor: Colors.success,
    borderWidth: 2,
    borderRadius: 14,
    padding: Spacing.m,
    gap: Spacing.xs,
  },
  freeTitle: {
    fontSize: FontSize.large,
    fontWeight: 'bold',
    color: Colors.success,
  },
  text: {
    fontSize: FontSize.body,
    color: Colors.text,
  },
});
