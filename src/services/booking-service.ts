// BookingService from the sequence diagram in docs/uml/.

import { findMenuItem } from '@/data/menu';
import { TABLES } from '@/data/tables';
import { Booking, confirm } from '@/models/booking';
import { Customer } from '@/models/customer';
import { kitchenStartTime, OrderItem } from '@/models/pre-order';
import { isFree, Table } from '@/models/table';
import { bookingTimes, toMinutes } from '@/utils/time';

// findFreeTable(date, time, guests): asks every table with enough seats
// isFree(date, time), smallest table first. Returns the table, or null.
export function findFreeTable(date: string, time: string, guests: number, bookings: Booking[]): Table | null {
  const bigEnough = TABLES.filter((table) => table.seats >= guests);
  const smallestFirst = [...bigEnough].sort((a, b) => a.seats - b.seats);
  for (const table of smallestFirst) {
    if (isFree(table, date, time, bookings)) {
      return table;
    }
  }
  return null;
}

// When no table is free: up to 3 other free times on the same day,
// nearest to the wanted time, in time order.
export function suggestOtherTimes(date: string, time: string, guests: number, bookings: Booking[]): string[] {
  const wanted = toMinutes(time);
  const freeTimes = bookingTimes(date).filter(
    (other) => other !== time && findFreeTable(date, other, guests, bookings) !== null
  );
  const nearestFirst = [...freeTimes].sort(
    (a, b) => Math.abs(toMinutes(a) - wanted) - Math.abs(toMinutes(b) - wanted)
  );
  return nearestFirst.slice(0, 3).sort((a, b) => toMinutes(a) - toMinutes(b));
}

// "SRK-" and 4 digits, e.g. "SRK-4821"
function newConfirmationNumber(): string {
  const digits = 1000 + Math.floor(Math.random() * 9000);
  return `SRK-${digits}`;
}

// Step (5) of the sequence diagram: create the booking and the pre-order,
// confirm the booking, send the pre-order to the kitchen.
// Returns the booking; the app shows its confirmationNumber.
export function createBooking(
  customer: Customer,
  tableNumber: number,
  date: string,
  time: string,
  guests: number,
  items: OrderItem[]
): Booking {
  const requested: Booking = {
    id: String(Date.now()),
    confirmationNumber: newConfirmationNumber(),
    customer,
    tableNumber,
    date,
    time,
    guests,
    status: 'requested',
    // A pre-order has one or more items, so no items means no pre-order.
    preOrder: items.length > 0 ? { items } : null,
  };
  const booking = confirm(requested);
  sendToKitchen(booking);
  return booking;
}

// Simulated: there is no kitchen screen in the first version (see mission.md),
// so the order is written to the console.
export function sendToKitchen(booking: Booking): void {
  if (!booking.preOrder) {
    return;
  }
  const lines = booking.preOrder.items.map((item) => {
    const name = findMenuItem(item.menuItemId)?.name ?? item.menuItemId;
    return `  ${item.quantity} × ${name}`;
  });
  console.log(
    [
      `Kitchen: pre-order ${booking.confirmationNumber}, table ${booking.tableNumber}, ${booking.date} ${booking.time}`,
      `Start cooking at ${kitchenStartTime(booking.preOrder, booking.time)}`,
      ...lines,
    ].join('\n')
  );
}
