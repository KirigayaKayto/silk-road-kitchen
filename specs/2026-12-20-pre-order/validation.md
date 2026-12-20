# Validation — Phase 4: Pre-order and confirmation

> **Layout changed in Phase 6:** see `specs/2026-12-20-match-wireframes/`.
> The rules below still hold; the look of the screens follows the wireframes.

The phase can be merged when every item holds:

- [x] `npx tsc --noEmit` finishes without errors.
- [x] **The task of the user flow:** Friday, 19:00, 4 guests → Pre-order;
      Plov `+` once and Achichuk salad `+` twice → the screen shows
      Plov 45 000 UZS, Achichuk salad 2 × 18 000 = 36 000 UZS,
      **Total 81 000 UZS**, "Kitchen starts cooking at 18:00".
- [x] The total and "Confirm booking" stay visible while the list scrolls.
- [x] `−` cannot go below 0.
- [x] "Confirm booking" opens Booking confirmed with a number like `SRK-1234`;
      the details are closed.
- [x] "Show details" opens Friday 19:00, 4 guests, table 6, 1 × Plov, 2 × Achichuk salad, 81 000 UZS;
      "Hide details" closes them again.
- [x] The browser console shows the order sent to the kitchen, with each dish,
      its quantity and the start time 18:00.
- [x] Booking confirmed has no back button; "Back to Home" opens Home and
      "My bookings" opens the My Bookings tab.
- [x] After this booking, another booking for 4 guests on Friday at 19:00 gets
      table 7 (table 6 is now taken by the guest's own booking).
- [x] A booking for today less than 2 hours from now shows "Pre-order closes
      2 hours before your visit" and no dishes, and can still be confirmed
      without a pre-order.
- [x] Confirming with no dishes chosen makes a booking without a pre-order
      ("No pre-order" in the details of the confirmed screen).
