import { Stack } from 'expo-router';

import { Colors, FontSize } from '@/constants/theme';
import { BookingsProvider } from '@/state/bookings-context';

// Root stack: the tabs are the first screen; detail and booking screens are
// pushed on top of the tabs and get a back button.
export default function RootLayout() {
  return (
    <BookingsProvider>
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: Colors.background },
          headerTintColor: Colors.primary,
          headerTitleStyle: { color: Colors.text, fontSize: FontSize.large, fontWeight: 'bold' },
          contentStyle: { backgroundColor: Colors.background },
        }}>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="dish/[id]" options={{ title: 'Dish' }} />
        <Stack.Screen name="book" options={{ title: 'Book a table' }} />
        <Stack.Screen name="preorder" options={{ title: 'Pre-order' }} />
        <Stack.Screen
          name="confirmed"
          // The booking is done: no back button (headerLeft hides it on the web too).
          options={{ title: 'Booking confirmed', headerBackVisible: false, headerLeft: () => null, gestureEnabled: false }}
        />
      </Stack>
    </BookingsProvider>
  );
}
