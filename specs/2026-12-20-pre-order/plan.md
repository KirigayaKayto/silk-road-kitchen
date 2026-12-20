# Plan — Phase 4: Pre-order and confirmation

## 1. Model functions
1. `src/models/pre-order.ts`: `subtotal(item)`, `total(preOrder)`,
   `longestPrepMinutes(preOrder)`, `kitchenStartTime(preOrder, bookingTime)`.
2. `src/models/booking.ts`: `confirm(booking)` and `cancel(booking)` return a
   copy with the new status.

## 2. Bookings of the guest
1. `src/state/bookings-context.tsx`: `BookingsProvider` with `bookings`,
   `addBooking(booking)`, `cancelBooking(id)`, and the hook `useBookings()`.
2. Wrap the root stack in `BookingsProvider`.
3. `src/app/book.tsx`: check availability against the other guests' bookings
   and the guest's own bookings.

## 3. Booking service
1. `createBooking(customer, tableNumber, date, time, guests, items)`: makes the
   booking (status `requested`) with a pre-order if there are items, confirms
   it, calls `sendToKitchen`, returns the booking with its confirmation number.
2. `sendToKitchen(booking)`: writes the pre-order to the console.

## 4. Screens
1. `src/app/preorder.tsx`: summary; 2-hour rule; dishes by category with
   `Stepper` and subtotals; footer with total, kitchen start time and
   "Confirm booking".
2. `src/app/confirmed.tsx`: confirmation number; "Show details" / "Hide
   details" for the summary, pre-order lines and total; "My bookings" and "Back to Home"; no back button.

## 5. Check
1. `npx tsc --noEmit` passes.
2. Go through `validation.md` in the browser.
