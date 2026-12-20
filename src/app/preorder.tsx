import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

import { BigButton } from '@/components/big-button';
import { BookingSummary } from '@/components/booking-summary';
import { DishPicture } from '@/components/dish-picture';
import { Stepper } from '@/components/stepper';
import { Colors, FontSize, Spacing } from '@/constants/theme';
import { MENU } from '@/data/menu';
import { CATEGORIES } from '@/models/menu-item';
import { kitchenStartTime, OrderItem, subtotal, total } from '@/models/pre-order';
import { createBooking } from '@/services/booking-service';
import { useBookings } from '@/state/bookings-context';
import { formatPrice } from '@/utils/format';
import { minutesUntil } from '@/utils/time';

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
  const preOrder = { items };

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
      <ScrollView contentContainerStyle={styles.content}>
        <BookingSummary
          title={`✅ Table ${tableNumber} is free`}
          date={params.date}
          time={params.time}
          guests={guests}
          tableNumber={tableNumber}
        />

        {canPreOrder ? (
          <>
            <Text style={styles.intro}>
              Order your dishes now and they will be ready when you arrive. You pay at the restaurant.
            </Text>
            {CATEGORIES.map((category) => (
              <View key={category} style={styles.category}>
                <Text style={styles.categoryTitle}>{category}</Text>
                {MENU.filter((dish) => dish.category === category).map((dish) => {
                  const quantity = quantities[dish.id] ?? 0;
                  return (
                    <View key={dish.id} style={[styles.row, quantity > 0 && styles.rowChosen]}>
                      <DishPicture emoji={dish.emoji} size={52} />
                      <View style={styles.rowText}>
                        <Text style={styles.dishName}>{dish.name}</Text>
                        <Text style={styles.dishPrice}>
                          {quantity > 1
                            ? `${quantity} × ${formatPrice(dish.price)} = ${formatPrice(subtotal({ menuItemId: dish.id, quantity }))}`
                            : formatPrice(dish.price)}
                        </Text>
                      </View>
                      <Stepper
                        value={quantity}
                        min={0}
                        max={MAX_PER_DISH}
                        onChange={(q) => setQuantity(dish.id, q)}
                        label={dish.name}
                      />
                    </View>
                  );
                })}
              </View>
            ))}
          </>
        ) : (
          <View style={styles.closed}>
            <Text style={styles.closedTitle}>Pre-order closes 2 hours before your visit.</Text>
            <Text style={styles.intro}>You can order at the restaurant. Your table is still free.</Text>
          </View>
        )}
      </ScrollView>

      {/* Stays at the bottom while the list scrolls. */}
      <View style={styles.footer}>
        {items.length > 0 ? (
          <>
            <View style={styles.totalRow}>
              <Text style={styles.totalLabel}>Total</Text>
              <Text style={styles.totalValue}>{formatPrice(total(preOrder))}</Text>
            </View>
            <Text style={styles.kitchen}>
              Kitchen starts cooking at {kitchenStartTime(preOrder, params.time)}
            </Text>
          </>
        ) : (
          canPreOrder && <Text style={styles.kitchen}>No dishes chosen — you can also order at the restaurant.</Text>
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
    padding: Spacing.m,
    gap: Spacing.m,
    width: '100%',
    maxWidth: 600,
    alignSelf: 'center',
  },
  intro: {
    fontSize: FontSize.body,
    color: Colors.text,
  },
  category: {
    gap: Spacing.s,
  },
  categoryTitle: {
    fontSize: FontSize.large,
    fontWeight: 'bold',
    color: Colors.text,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.s,
    backgroundColor: Colors.card,
    borderRadius: 14,
    borderWidth: 2,
    borderColor: Colors.border,
    padding: Spacing.s,
  },
  rowChosen: {
    borderColor: Colors.primary,
  },
  rowText: {
    flex: 1,
  },
  dishName: {
    fontSize: FontSize.body,
    fontWeight: 'bold',
    color: Colors.text,
  },
  dishPrice: {
    fontSize: FontSize.small + 1,
    color: Colors.primary,
    fontWeight: '600',
  },
  closed: {
    backgroundColor: Colors.card,
    borderRadius: 14,
    borderWidth: 2,
    borderColor: Colors.border,
    padding: Spacing.m,
    gap: Spacing.s,
  },
  closedTitle: {
    fontSize: FontSize.body,
    fontWeight: 'bold',
    color: Colors.text,
  },
  footer: {
    borderTopWidth: 1,
    borderTopColor: Colors.border,
    backgroundColor: Colors.card,
    paddingHorizontal: Spacing.m,
    paddingTop: Spacing.s,
    paddingBottom: Spacing.l,
    gap: Spacing.s,
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  totalLabel: {
    fontSize: FontSize.large,
    fontWeight: 'bold',
    color: Colors.text,
  },
  totalValue: {
    fontSize: FontSize.large,
    fontWeight: 'bold',
    color: Colors.text,
  },
  kitchen: {
    fontSize: FontSize.small + 1,
    color: Colors.textSecondary,
  },
});
