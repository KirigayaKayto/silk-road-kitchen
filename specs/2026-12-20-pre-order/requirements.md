# Requirements — Phase 4: Pre-order and confirmation

> **Layout changed in Phase 6:** see `specs/2026-12-20-match-wireframes/`.
> The rules below still hold; the look of the screens follows the wireframes.

## Scope
- The functions of the class diagram: `subtotal(item)`, `total(preOrder)`,
  `kitchenStartTime(preOrder, bookingTime)`, `confirm(booking)`, `cancel(booking)`.
- The guest's own bookings are kept in one React context, `BookingsProvider`
  (in memory in this phase; Phase 5 saves them on the phone). The availability
  check of Phase 3 now also counts the guest's own bookings.
- Pre-order screen: the summary of the booking, then every dish of the menu
  with `−` / `+`, the subtotal of each chosen dish, the total in UZS, and the
  time when the kitchen starts cooking.
- "Confirm booking" does step (5) of the sequence diagram: the service creates
  the booking and the pre-order, confirms the booking, sends the pre-order to
  the kitchen and returns a confirmation number.
- Booking confirmed screen with the confirmation number and a summary.

## Decisions
- **2-hour rule (Malika):** dishes can be pre-ordered only when the booking
  starts at least 2 hours from now. Otherwise the screen says "Pre-order closes
  2 hours before your visit. You can order at the restaurant." and the guest can
  still confirm the booking.
- **One button:** "Confirm booking". If no dish is chosen, the booking is made
  without a pre-order (no separate "Skip pre-order" button: one button is
  simpler for older guests).
- The dishes are listed by category, as on the Menu. Each dish: 0 to 20.
- The total and "Confirm booking" stay at the bottom of the screen while the
  list scrolls.
- **Kitchen start time** = booking time − the longest preparation time of the
  chosen dishes, so that every dish is ready when the guest arrives
  (plov 60 min at 19:00 → 18:00).
- **Sending to the kitchen is simulated:** `sendToKitchen` writes the
  pre-order (every dish with its quantity and the start time) to the console.
  There is no kitchen screen in the first version.
- **Confirmation number:** `SRK-` and 4 digits, e.g. `SRK-4821`.
- A new booking is created with status `requested` and then `confirm()`ed, so
  it is stored as `confirmed`.
- **Details are closed at first**, as in the Booking confirmed wireframe: the
  screen shows "Your table is booked!" and the confirmation number; "Show
  details" opens the date, guests, table, name and dishes, and "Hide details"
  closes them.
- The Booking confirmed screen has no back button (the booking is done), and
  two buttons: "My bookings" and "Back to Home".

## Context
- Sequence diagram, step (4): `loop [for each dish]` the guest adds a dish and
  the app shows the updated pre-order and total; step (5): confirm.
- Malika wants to see each dish and its quantity, not just a total price.
- Wireframes: Pre-order and Booking confirmed in `docs/wireframes/`.
