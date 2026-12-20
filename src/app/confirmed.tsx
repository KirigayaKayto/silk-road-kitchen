import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { BigButton } from '@/components/big-button';
import { PreOrderLines } from '@/components/pre-order-lines';
import { ScreenHeader } from '@/components/screen-header';
import { Colors, FontSize, MIN_BUTTON_HEIGHT, Spacing } from '@/constants/theme';
import { useBookings } from '@/state/bookings-context';
import { formatDate } from '@/utils/time';

export default function ConfirmedScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { bookings, loaded } = useBookings();
  const booking = bookings.find((b) => b.id === id);
  const [showDetails, setShowDetails] = useState(false);

  // Leave the booking screens and open a tab.
  function goTo(tab: '/' | '/bookings') {
    // After a page reload there is nothing to close.
    if (router.canDismiss()) {
      router.dismissAll();
    }
    router.navigate(tab);
  }

  if (!loaded) {
    return null; // the saved bookings are still being read
  }

  if (!booking) {
    return (
      <View style={styles.notFound}>
        <Text style={styles.text}>Booking not found.</Text>
        <BigButton title="Home" onPress={() => goTo('/')} />
      </View>
    );
  }

  return (
    <View style={styles.screen}>
      {/* An empty top bar: the booking is done, there is nothing to go back to. */}
      <ScreenHeader />
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.check}>
          <Text style={styles.checkMark}>✓</Text>
        </View>
        <Text style={styles.title}>Your table is booked!</Text>
        <Text style={styles.number}>Confirmation No. {booking.confirmationNumber}</Text>

        <Pressable
          accessibilityRole="button"
          accessibilityState={{ expanded: showDetails }}
          onPress={() => setShowDetails(!showDetails)}
          style={styles.toggle}>
          <Text style={styles.toggleText}>{showDetails ? 'Hide details ▴' : 'Show details ▾'}</Text>
        </Pressable>

        {showDetails && (
          <View style={styles.card}>
            <Text style={styles.cardTitle}>
              {formatDate(booking.date)} · {booking.time}
            </Text>
            <Text style={styles.text}>
              {booking.guests} {booking.guests === 1 ? 'guest' : 'guests'} · Table {booking.tableNumber}
            </Text>
            <Text style={styles.text}>
              {booking.customer.name} · {booking.customer.phone}
            </Text>
            <View style={styles.divider} />
            <PreOrderLines preOrder={booking.preOrder} bookingTime={booking.time} />
          </View>
        )}

        <View style={styles.buttons}>
          <View style={styles.half}>
            <BigButton title="Home" variant="outline" onPress={() => goTo('/')} />
          </View>
          <View style={styles.half}>
            <BigButton title="My bookings" onPress={() => goTo('/bookings')} />
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
  buttons: {
    flexDirection: 'row',
    gap: Spacing.m,
  },
  half: {
    flex: 1,
  },
  content: {
    padding: Spacing.l,
    gap: Spacing.m,
    width: '100%',
    maxWidth: 600,
    alignSelf: 'center',
  },
  check: {
    alignSelf: 'center',
    width: 88,
    height: 88,
    borderRadius: 44,
    backgroundColor: Colors.success,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: Spacing.m,
  },
  checkMark: {
    color: '#FFFFFF',
    fontSize: 48,
    fontWeight: 'bold',
  },
  title: {
    fontSize: FontSize.title,
    fontWeight: 'bold',
    color: Colors.text,
    textAlign: 'center',
  },
  number: {
    fontSize: FontSize.body,
    color: Colors.text,
    textAlign: 'center',
    fontWeight: '600',
  },
  toggle: {
    minHeight: MIN_BUTTON_HEIGHT,
    alignItems: 'center',
    justifyContent: 'center',
  },
  toggleText: {
    fontSize: FontSize.body,
    fontWeight: 'bold',
    color: Colors.primary,
  },
  card: {
    backgroundColor: Colors.card,
    borderRadius: 14,
    borderWidth: 2,
    borderColor: Colors.border,
    padding: Spacing.m,
    gap: Spacing.xs,
  },
  cardTitle: {
    fontSize: FontSize.large,
    fontWeight: 'bold',
    color: Colors.text,
  },
  divider: {
    height: 1,
    backgroundColor: Colors.border,
    marginVertical: Spacing.s,
  },
  text: {
    fontSize: FontSize.body,
    color: Colors.text,
  },
  notFound: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.m,
    padding: Spacing.l,
  },
});
