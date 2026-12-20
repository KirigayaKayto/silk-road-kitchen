import { router } from 'expo-router';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

import { BigButton } from '@/components/big-button';
import { BookingCard } from '@/components/booking-card';
import { Colors, FontSize, Spacing } from '@/constants/theme';
import { Booking } from '@/models/booking';
import { useBookings } from '@/state/bookings-context';
import { minutesUntil } from '@/utils/time';

// "2026-12-25" + "19:00" -> "2026-12-25 19:00", which sorts in time order.
function when(booking: Booking): string {
  return `${booking.date} ${booking.time}`;
}

function isUpcoming(booking: Booking): boolean {
  return booking.status !== 'cancelled' && minutesUntil(booking.date, booking.time) > 0;
}

export default function BookingsScreen() {
  const { bookings, loaded, cancelBooking } = useBookings();

  if (!loaded) {
    return null;
  }

  if (bookings.length === 0) {
    return (
      <View style={styles.empty}>
        <Text style={styles.emptyText}>You have no bookings yet.</Text>
        <BigButton title="Book a table" onPress={() => router.push('/book')} />
      </View>
    );
  }

  // Upcoming: soonest first. Past and cancelled: newest first.
  const upcoming = bookings.filter(isUpcoming).sort((a, b) => when(a).localeCompare(when(b)));
  const others = bookings.filter((b) => !isUpcoming(b)).sort((a, b) => when(b).localeCompare(when(a)));

  return (
    <ScrollView contentContainerStyle={styles.content}>
      <Text style={styles.group}>Upcoming</Text>
      {upcoming.length === 0 && <Text style={styles.text}>No upcoming bookings.</Text>}
      {upcoming.map((booking) => (
        <BookingCard key={booking.id} booking={booking} canCancel onCancel={() => cancelBooking(booking.id)} />
      ))}

      {others.length > 0 && <Text style={styles.group}>Past and cancelled</Text>}
      {others.map((booking) => (
        <BookingCard key={booking.id} booking={booking} canCancel={false} onCancel={() => {}} />
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: {
    padding: Spacing.m,
    gap: Spacing.m,
    width: '100%',
    maxWidth: 600,
    alignSelf: 'center',
  },
  group: {
    fontSize: FontSize.large,
    fontWeight: 'bold',
    color: Colors.text,
    marginTop: Spacing.s,
  },
  text: {
    fontSize: FontSize.body,
    color: Colors.text,
  },
  empty: {
    flex: 1,
    justifyContent: 'center',
    padding: Spacing.l,
    gap: Spacing.l,
    width: '100%',
    maxWidth: 600,
    alignSelf: 'center',
  },
  emptyText: {
    fontSize: FontSize.body,
    color: Colors.text,
    textAlign: 'center',
  },
});
