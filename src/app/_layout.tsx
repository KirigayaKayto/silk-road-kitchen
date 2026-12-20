import { Stack } from 'expo-router';

import { Colors } from '@/constants/theme';
import { BookingsProvider } from '@/state/bookings-context';

// Root stack: the tabs are the first screen; detail and booking screens are
// pushed on top of the tabs and draw their own top bar (ScreenHeader).
export default function RootLayout() {
  return (
    <BookingsProvider>
      <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: Colors.background } }}>
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="dish/[id]" options={{ title: 'Dish' }} />
        <Stack.Screen name="book" options={{ title: 'Book a table' }} />
        <Stack.Screen name="preorder" options={{ title: 'Pre-order' }} />
        {/* The booking is done: no swipe back to the booking screens. */}
        <Stack.Screen name="confirmed" options={{ title: 'Booking confirmed', gestureEnabled: false }} />
      </Stack>
    </BookingsProvider>
  );
}
