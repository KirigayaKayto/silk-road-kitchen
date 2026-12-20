import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { BigButton } from '@/components/big-button';
import { StatusBadge } from '@/components/status-badge';
import { Colors, FontSize, Spacing } from '@/constants/theme';
import { Booking } from '@/models/booking';
import { total } from '@/models/pre-order';
import { formatPrice } from '@/utils/format';
import { formatDate } from '@/utils/time';

type Props = {
  booking: Booking;
  upcoming: boolean; // only upcoming bookings can be cancelled
  onCancel: () => void;
};

// One booking on the My bookings screen.
export function BookingCard({ booking, upcoming, onCancel }: Props) {
  // true after "Cancel" was tapped: we ask before cancelling.
  const [asking, setAsking] = useState(false);

  return (
    <View style={[styles.card, !upcoming && styles.oldCard]}>
      <Text style={styles.title}>
        {formatDate(booking.date)} – {booking.time}
      </Text>
      <Text style={styles.text}>
        {booking.guests} {booking.guests === 1 ? 'guest' : 'guests'}, table {booking.tableNumber}
      </Text>
      <Text style={styles.text}>
        {booking.preOrder ? `Pre-order – ${formatPrice(total(booking.preOrder))}` : 'No pre-order'}
      </Text>

      {upcoming && asking ? (
        <View style={styles.ask}>
          <Text style={styles.askText}>Cancel this booking?</Text>
          <BigButton title="Yes, cancel" onPress={onCancel} />
          <BigButton title="No, keep it" variant="outline" onPress={() => setAsking(false)} />
        </View>
      ) : (
        <View style={styles.bottom}>
          <Text style={styles.number}>No. {booking.confirmationNumber}</Text>
          {upcoming ? (
            <BigButton title="Cancel" variant="outline" onPress={() => setAsking(true)} />
          ) : (
            <StatusBadge status={booking.status} />
          )}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.card,
    borderRadius: 14,
    borderWidth: 2,
    borderColor: Colors.border,
    padding: Spacing.m,
    gap: Spacing.xs,
  },
  oldCard: {
    opacity: 0.7,
  },
  title: {
    fontSize: FontSize.large,
    fontWeight: 'bold',
    color: Colors.text,
  },
  text: {
    fontSize: FontSize.body,
    color: Colors.text,
  },
  bottom: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: Spacing.s,
    marginTop: Spacing.xs,
  },
  number: {
    fontSize: FontSize.body,
    color: Colors.textSecondary,
    flexShrink: 1,
  },
  ask: {
    marginTop: Spacing.s,
    gap: Spacing.s,
  },
  askText: {
    fontSize: FontSize.body,
    fontWeight: 'bold',
    color: Colors.danger,
  },
});
