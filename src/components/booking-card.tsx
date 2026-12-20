import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { BigButton } from '@/components/big-button';
import { PreOrderLines } from '@/components/pre-order-lines';
import { StatusBadge } from '@/components/status-badge';
import { Colors, FontSize, Spacing } from '@/constants/theme';
import { Booking } from '@/models/booking';
import { formatDate } from '@/utils/time';

type Props = {
  booking: Booking;
  canCancel: boolean;
  onCancel: () => void;
};

// One booking on the My Bookings screen.
export function BookingCard({ booking, canCancel, onCancel }: Props) {
  // true after "Cancel booking" was tapped: we ask before cancelling.
  const [asking, setAsking] = useState(false);
  const cancelled = booking.status === 'cancelled';

  return (
    <View style={[styles.card, cancelled && styles.cancelledCard]}>
      <View style={styles.top}>
        <Text style={styles.title}>
          {formatDate(booking.date)} · {booking.time}
        </Text>
        <StatusBadge status={booking.status} />
      </View>
      <Text style={styles.text}>
        {booking.guests} {booking.guests === 1 ? 'guest' : 'guests'} · Table {booking.tableNumber}
      </Text>
      <Text style={styles.small}>Confirmation number {booking.confirmationNumber}</Text>

      <View style={styles.divider} />
      <PreOrderLines preOrder={booking.preOrder} bookingTime={booking.time} />

      {canCancel && !asking && (
        <View style={styles.buttons}>
          <BigButton title="Cancel booking" variant="outline" onPress={() => setAsking(true)} />
        </View>
      )}
      {canCancel && asking && (
        <View style={styles.ask}>
          <Text style={styles.askText}>Cancel this booking?</Text>
          <BigButton title="Yes, cancel" onPress={onCancel} />
          <BigButton title="No, keep it" variant="outline" onPress={() => setAsking(false)} />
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
  cancelledCard: {
    opacity: 0.7,
  },
  top: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: Spacing.s,
  },
  title: {
    fontSize: FontSize.large,
    fontWeight: 'bold',
    color: Colors.text,
    flexShrink: 1,
  },
  text: {
    fontSize: FontSize.body,
    color: Colors.text,
  },
  small: {
    fontSize: FontSize.small + 1,
    color: Colors.textSecondary,
  },
  divider: {
    height: 1,
    backgroundColor: Colors.border,
    marginVertical: Spacing.s,
  },
  buttons: {
    marginTop: Spacing.s,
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
