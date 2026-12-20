import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

import { BigButton } from '@/components/big-button';
import { ScreenHeader } from '@/components/screen-header';
import { Stepper } from '@/components/stepper';
import { Colors, FontSize, Spacing } from '@/constants/theme';
import { MENU } from '@/data/menu';
import { OrderItem, total } from '@/models/pre-order';
import { createBooking } from '@/services/booking-service';
import { useBookings } from '@/state/bookings-context';
import { formatPrice } from '@/utils/format';
import { formatDate, minutesUntil } from '@/utils/time';

const MAX_PER_DISH = 20;
// Malika needs pre-orders at least 2 hours before the booking.
const PRE_ORDER_CLOSES_MINUTES = 120;

export default function PreOrderScreen() {
  const params = useLocalSearchParams<{
    date: string;
    time: string;
    guests: string;
    table: string;
    name: string;
    phone: string;
  }>();
  const guests = Number(params.guests);
  const tableNumber = Number(params.table);

  const { addBooking } = useBookings();
  // How many of each dish: { plov: 1, achichuk: 2 }
  const [quantities, setQuantities] = useState<Record<string, number>>({});
  const [saving, setSaving] = useState(false);

  const canPreOrder = minutesUntil(params.date, params.time) >= PRE_ORDER_CLOSES_MINUTES;

  // The chosen dishes, in menu order, as OrderItems.
  const items: OrderItem[] = MENU.filter((dish) => (quantities[dish.id] ?? 0) > 0).map((dish) => ({
    menuItemId: dish.id,
    quantity: quantities[dish.id],
  }));

  function setQuantity(dishId: string, quantity: number) {
    setQuantities((old) => ({ ...old, [dishId]: quantity }));
  }

  function confirmBooking() {
    if (saving) return; // do not book twice on a double tap
    setSaving(true);
    const booking = createBooking(
      { name: params.name, phone: params.phone },
      tableNumber,
      params.date,
      params.time,
      guests,
      canPreOrder ? items : []
    );
    addBooking(booking);
    // Close Book a table and Pre-order: the back gesture must not lead to them.
    if (router.canDismiss()) {
      router.dismissAll();
    }
    router.push({ pathname: '/confirmed', params: { id: booking.id } });
  }

  return (
    <View style={styles.screen}>
      <ScreenHeader back="Back" title="Pre-order" />
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.summary}>
          {formatDate(params.date)}, {params.time}, {guests} {guests === 1 ? 'guest' : 'guests'}, table {tableNumber}
        </Text>

        {canPreOrder ? (
          MENU.map((dish) => (
            <View key={dish.id} style={styles.row}>
              <View style={styles.rowText}>
                <Text style={styles.dishName}>{dish.name}</Text>
                <Text style={styles.dishPrice}>{formatPrice(dish.price)}</Text>
              </View>
              <Stepper
                value={quantities[dish.id] ?? 0}
                min={0}
                max={MAX_PER_DISH}
                onChange={(quantity) => setQuantity(dish.id, quantity)}
                label={dish.name}
              />
            </View>
          ))
        ) : (
          <Text style={styles.closed}>
            Pre-order closes 2 hours before your visit. You can order at the restaurant.
          </Text>
        )}
      </ScrollView>

      {/* Stays at the bottom while the list scrolls. */}
      <View style={styles.footer}>
        {canPreOrder && (
          <View style={styles.totalRow}>
            <Text style={styles.total}>Total</Text>
            <Text style={styles.total}>{formatPrice(total({ items }))}</Text>
          </View>
        )}
        <BigButton title="Confirm booking" onPress={confirmBooking} disabled={saving} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
  content: {
    paddingHorizontal: Spacing.l,
    paddingVertical: Spacing.m,
    width: '100%',
    maxWidth: 600,
    alignSelf: 'center',
  },
  summary: {
    fontSize: FontSize.body,
    color: Colors.textSecondary,
    textAlign: 'center',
    marginBottom: Spacing.s,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.m,
    paddingVertical: Spacing.m,
    borderBottomWidth: 1,
    borderBottomColor: Colors.disabled,
  },
  rowText: {
    flex: 1,
    gap: 2,
  },
  dishName: {
    fontSize: FontSize.body,
    fontWeight: 'bold',
    color: Colors.text,
  },
  dishPrice: {
    fontSize: FontSize.body,
    color: Colors.primary,
    fontWeight: '600',
  },
  closed: {
    fontSize: FontSize.body,
    color: Colors.text,
    textAlign: 'center',
    marginTop: Spacing.l,
  },
  footer: {
    borderTopWidth: 2,
    borderTopColor: Colors.text,
    paddingHorizontal: Spacing.l,
    paddingTop: Spacing.m,
    paddingBottom: Spacing.l,
    gap: Spacing.m,
    width: '100%',
    maxWidth: 600,
    alignSelf: 'center',
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  total: {
    fontSize: FontSize.large,
    fontWeight: 'bold',
    color: Colors.text,
  },
});
