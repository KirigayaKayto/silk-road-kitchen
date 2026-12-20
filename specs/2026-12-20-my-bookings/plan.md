# Plan — Phase 5: My Bookings

## 1. Saving on the phone
1. `npx expo install @react-native-async-storage/async-storage`.
2. `src/storage/bookings-storage.ts`: `loadBookings()` and `saveBookings(bookings)`.
3. `src/state/bookings-context.tsx`: load once when the app starts (`loaded`
   flag), save after every change.

## 2. My Bookings tab
1. `src/components/status-badge.tsx`: coloured label for a `BookingStatus`.
2. `src/components/booking-card.tsx`: date and time, badge, guests and table,
   confirmation number, `PreOrderLines`, and the cancel question when the
   booking can be cancelled.
3. `src/app/(tabs)/bookings.tsx`: empty state, or the two groups.

## 3. Other screens
1. `src/app/confirmed.tsx`: wait for `loaded` before saying "not found".

## 4. Check
1. `npx tsc --noEmit` passes.
2. Go through `validation.md` in the browser.
