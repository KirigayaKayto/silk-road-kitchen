# Validation — Phase 6: Match the wireframes

The phase can be merged when every item holds:

- [x] `npx tsc --noEmit` finishes without errors.
- [x] Each of the six screens has the same parts in the same order as its
      drawing in `docs/wireframes/`.
- [x] The tab bar says Home, Menu, Bookings.
- [x] Book a table: tapping Date opens 7 days, choosing "Fri 25 Dec" closes them
      and shows "Fri 25 Dec"; Time works the same way.
- [x] An empty name or a short phone number shows a red message.
- [x] **The task of the user flow:** Friday, 19:00, 4 guests, 1 Plov, 2 Achichuk
      salad → Pre-order says "Fri 25 Dec, 19:00, 4 guests, table 6" and Total
      81 000 UZS → Booking confirmed → My bookings shows "Fri 25 Dec – 19:00",
      "4 guests, table 6", "Pre-order – 81 000 UZS".
- [x] Saturday, 19:00, 4 guests → "No free table" with 16:30, 17:00 and 21:00.
- [x] "Cancel" asks first; after "Yes, cancel" the card says "Cancelled".
- [x] "‹ Back" on Pre-order returns to the form, still filled in.
- [x] Book a table opened from the Plov page says "‹ Plov" and returns there.
- [x] Buttons are at least 56 px high; `−`, `+` and the date and time choices at
      least 48 px.
