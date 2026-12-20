import { createContext, ReactNode, useContext, useState } from 'react';

import { Booking, cancel } from '@/models/booking';

// The bookings the guest made in this app.

type BookingsContextValue = {
  bookings: Booking[];
  addBooking: (booking: Booking) => void;
  cancelBooking: (id: string) => void;
};

const BookingsContext = createContext<BookingsContextValue | null>(null);

export function BookingsProvider({ children }: { children: ReactNode }) {
  const [bookings, setBookings] = useState<Booking[]>([]);

  function addBooking(booking: Booking) {
    setBookings((old) => [...old, booking]);
  }

  function cancelBooking(id: string) {
    setBookings((old) => old.map((b) => (b.id === id ? cancel(b) : b)));
  }

  return (
    <BookingsContext.Provider value={{ bookings, addBooking, cancelBooking }}>{children}</BookingsContext.Provider>
  );
}

// Use it in a screen: const { bookings, addBooking } = useBookings();
export function useBookings(): BookingsContextValue {
  const value = useContext(BookingsContext);
  if (!value) {
    throw new Error('useBookings must be used inside BookingsProvider');
  }
  return value;
}
