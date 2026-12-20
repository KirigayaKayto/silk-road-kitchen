// PreOrder and OrderItem from the class diagram in docs/uml/.

import { findMenuItem } from '@/data/menu';
import { fromMinutes, toMinutes } from '@/utils/time';

// One menu item in some quantity.
export type OrderItem = {
  menuItemId: string;
  quantity: number;
};

// A pre-order belongs to exactly one booking (composition): it is stored
// inside its Booking and has no life of its own. It has one or more items.
export type PreOrder = {
  items: OrderItem[];
};

// OrderItem.subtotal(): price of the menu item × quantity
export function subtotal(item: OrderItem): number {
  const menuItem = findMenuItem(item.menuItemId);
  return menuItem ? menuItem.price * item.quantity : 0;
}

// PreOrder.total(): sum of the subtotals
export function total(preOrder: PreOrder): number {
  let sum = 0;
  for (const item of preOrder.items) {
    sum += subtotal(item);
  }
  return sum;
}

// The longest preparation time of the chosen dishes, in minutes.
export function longestPrepMinutes(preOrder: PreOrder): number {
  let longest = 0;
  for (const item of preOrder.items) {
    const menuItem = findMenuItem(item.menuItemId);
    if (menuItem && menuItem.prepMinutes > longest) {
      longest = menuItem.prepMinutes;
    }
  }
  return longest;
}

// PreOrder.kitchenStartTime(): when the kitchen must start cooking so that
// every dish is ready at the booking time. Plov (60 min) at 19:00 -> "18:00".
export function kitchenStartTime(preOrder: PreOrder, bookingTime: string): string {
  return fromMinutes(toMinutes(bookingTime) - longestPrepMinutes(preOrder));
}
