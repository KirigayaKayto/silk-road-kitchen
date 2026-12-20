# Requirements — Phase 5: My Bookings

> **Layout changed in Phase 6:** see `specs/2026-12-20-match-wireframes/`.
> The rules below still hold; the look of the screens follows the wireframes.

## Scope
- The guest's bookings are saved on the phone with
  `@react-native-async-storage/async-storage` (listed in `tech-stack.md`) and
  are loaded when the app starts.
- My Bookings tab: every booking of the guest with date, time, guests, table,
  status, confirmation number and pre-order (dishes and total).
- "Cancel booking" on upcoming bookings; the status becomes `cancelled`, the
  table is free again for other bookings.

## Decisions
- Two groups: **Upcoming** (not cancelled and not yet started), soonest first;
  then **Past and cancelled**, newest first.
- Status badge: "Confirmed" green, "Requested" terracotta, "Cancelled" grey.
- **Cancelling asks first, inside the card**: "Cancel this booking?" with
  "Yes, cancel" and "No, keep it". (A system dialog is not used: it does not
  work in the web version.)
- Past and cancelled bookings cannot be cancelled.
- No bookings yet: "You have no bookings yet." and a "Book a table" button.
- All bookings are saved under one key, `silk-road-kitchen/bookings`, as JSON.
  The app saves after every change.
- While the bookings are loading, screens that need them show nothing
  (no "not found" flash). If loading fails, the app starts with no bookings.

## Context
- Guests want "to know for sure that my table is booked": the list with the
  confirmation number answers that, also after the phone was restarted.
- Dilshod wants fewer no-shows: cancelling in the app frees the table.
- Wireframe: My bookings in `docs/wireframes/`.
