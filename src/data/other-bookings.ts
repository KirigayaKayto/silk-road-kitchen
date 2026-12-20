import { Booking } from '@/models/booking';
import { nextDays, weekday } from '@/utils/time';

import { TABLES } from './tables';

// Bookings of other guests (mock data), so that some times are taken.
// In the next 7 days:
// - Friday: tables 3, 4 and 5 are booked at 19:00;
// - Saturday: every table is booked at 19:00.
function otherBooking(date: string, tableNumber: number, time: string): Booking {
  return {
    id: `other-${date}-${tableNumber}-${time}`,
    confirmationNumber: '',
    customer: { name: 'Another guest', phone: '' },
    tableNumber,
    date,
    time,
    guests: 2,
    status: 'confirmed',
    preOrder: null,
  };
}

function makeOtherBookings(): Booking[] {
  const bookings: Booking[] = [];
  for (const date of nextDays(7)) {
    if (weekday(date) === 5) {
      for (const tableNumber of [3, 4, 5]) {
        bookings.push(otherBooking(date, tableNumber, '19:00'));
      }
    }
    if (weekday(date) === 6) {
      for (const table of TABLES) {
        bookings.push(otherBooking(date, table.number, '19:00'));
      }
    }
  }
  return bookings;
}

export const OTHER_BOOKINGS: Booking[] = makeOtherBookings();
