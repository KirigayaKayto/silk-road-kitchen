// BookingService from the sequence diagram in docs/uml/.

import { TABLES } from '@/data/tables';
import { Booking } from '@/models/booking';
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
