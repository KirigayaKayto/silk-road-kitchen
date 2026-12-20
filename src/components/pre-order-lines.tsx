import { StyleSheet, Text, View } from 'react-native';

import { Colors, FontSize, Spacing } from '@/constants/theme';
import { findMenuItem } from '@/data/menu';
import { kitchenStartTime, PreOrder, subtotal, total } from '@/models/pre-order';
import { formatPrice } from '@/utils/format';

type Props = {
  preOrder: PreOrder | null;
  bookingTime: string;
};

// "1 × Plov ........ 45 000 UZS", the total, and when the kitchen starts.
export function PreOrderLines({ preOrder, bookingTime }: Props) {
  if (!preOrder) {
    return <Text style={styles.text}>No pre-order</Text>;
  }
  return (
    <View style={styles.lines}>
      {preOrder.items.map((item) => (
        <View key={item.menuItemId} style={styles.line}>
          <Text style={styles.text}>
            {item.quantity} × {findMenuItem(item.menuItemId)?.name ?? item.menuItemId}
          </Text>
          <Text style={styles.text}>{formatPrice(subtotal(item))}</Text>
        </View>
      ))}
      <View style={[styles.line, styles.totalLine]}>
        <Text style={styles.total}>Total</Text>
        <Text style={styles.total}>{formatPrice(total(preOrder))}</Text>
      </View>
      <Text style={styles.note}>
        Kitchen starts at {kitchenStartTime(preOrder, bookingTime)} — food ready at {bookingTime}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  lines: {
    gap: Spacing.xs,
  },
  line: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: Spacing.s,
  },
  totalLine: {
    borderTopWidth: 1,
    borderTopColor: Colors.border,
    paddingTop: Spacing.xs,
    marginTop: Spacing.xs,
  },
  text: {
    fontSize: FontSize.body,
    color: Colors.text,
  },
  total: {
    fontSize: FontSize.body,
    fontWeight: 'bold',
    color: Colors.text,
  },
  note: {
    fontSize: FontSize.small + 1,
    color: Colors.textSecondary,
  },
});
