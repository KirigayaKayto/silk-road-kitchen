import { StyleSheet, Text, View } from 'react-native';

import { Colors, FontSize, Spacing } from '@/constants/theme';
import { BookingStatus } from '@/models/booking';

const LABELS: Record<BookingStatus, string> = {
  requested: 'Requested',
  confirmed: 'Confirmed',
  cancelled: 'Cancelled',
};

const COLORS: Record<BookingStatus, string> = {
  requested: Colors.primary,
  confirmed: Colors.success,
  cancelled: Colors.textSecondary,
};

export function StatusBadge({ status }: { status: BookingStatus }) {
  return (
    <View style={[styles.badge, { borderColor: COLORS[status] }]}>
      <Text style={[styles.text, { color: COLORS[status] }]}>{LABELS[status]}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    borderWidth: 2,
    borderRadius: 20,
    paddingHorizontal: Spacing.s + 2,
    paddingVertical: 2,
    alignSelf: 'flex-start',
  },
  text: {
    fontSize: FontSize.small,
    fontWeight: 'bold',
  },
});
