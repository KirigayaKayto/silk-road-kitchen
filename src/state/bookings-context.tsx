import { createContext, ReactNode, useContext, useEffect, useState } from 'react';

import { Booking, cancel } from '@/models/booking';
import { loadBookings, saveBookings } from '@/storage/bookings-storage';

// The bookings the guest made in this app, saved on the phone.

type BookingsContextValue = {
  bookings: Booking[];
  loaded: boolean; // false while the saved bookings are being read
  addBooking: (booking: Booking) => void;
  cancelBooking: (id: string) => void;
};

const BookingsContext = createContext<BookingsContextValue | null>(null);

export function BookingsProvider({ children }: { children: ReactNode }) {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loaded, setLoaded] = useState(false);

  // Read the saved bookings once, when the app starts.
  useEffect(() => {
    loadBookings().then((saved) => {
      setBookings(saved);
      setLoaded(true);
    });
  }, []);

  // Save after every change (but not before the saved ones were read).
  useEffect(() => {
    if (loaded) {
      saveBookings(bookings);
    }
  }, [bookings, loaded]);

  function addBooking(booking: Booking) {
    setBookings((old) => [...old, booking]);
  }

  function cancelBooking(id: string) {
    setBookings((old) => old.map((b) => (b.id === id ? cancel(b) : b)));
  }

  return (
    <BookingsContext.Provider value={{ bookings, loaded, addBooking, cancelBooking }}>
      {children}
    </BookingsContext.Provider>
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
