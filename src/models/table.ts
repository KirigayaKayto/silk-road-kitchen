import { toMinutes } from '@/utils/time';

import { Booking } from './booking';

// Table from the class diagram in docs/uml/.
export type Table = {
  number: number;
  seats: number;
};

// A visit lasts 2 hours.
export const VISIT_MINUTES = 120;

// Is this table free on this date at this time?
// It is busy if another booking of the same table (not cancelled) starts
// less than 2 hours before or after this time.
export function isFree(table: Table, date: string, time: string, bookings: Booking[]): boolean {
  const wanted = toMinutes(time);
  for (const booking of bookings) {
    const sameTable = booking.tableNumber === table.number;
    const sameDate = booking.date === date;
    const active = booking.status !== 'cancelled';
    const overlaps = Math.abs(toMinutes(booking.time) - wanted) < VISIT_MINUTES;
    if (sameTable && sameDate && active && overlaps) {
      return false;
    }
  }
  return true;
}
