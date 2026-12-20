# Validation — Phase 5: My Bookings

> **Layout changed in Phase 6:** see `specs/2026-12-20-match-wireframes/`.
> The rules below still hold; the look of the screens follows the wireframes.

The phase can be merged when every item holds:

- [x] `npx tsc --noEmit` finishes without errors.
- [x] With no bookings, My Bookings shows "You have no bookings yet." and a
      "Book a table" button that opens the form.
- [x] After the booking of the user flow (Friday 19:00, 4 guests, 1 plov,
      2 salads), My Bookings shows it under "Upcoming" with "Confirmed",
      4 guests, table 6, the confirmation number, the dishes and 81 000 UZS.
- [x] After reloading the page (or closing and opening the app), the booking
      is still there.
- [x] "Cancel booking" asks "Cancel this booking?"; "No, keep it" changes
      nothing; "Yes, cancel" moves it to "Past and cancelled" with a grey
      "Cancelled" badge and no cancel button.
- [x] After cancelling, a new booking for 4 guests on Friday at 19:00 gets
      table 6 again.
- [x] Opening the Booking confirmed page of a saved booking after a reload
      still shows the booking.
