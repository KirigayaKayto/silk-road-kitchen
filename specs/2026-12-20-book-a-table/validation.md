# Validation — Phase 3: Book a table

> **Layout changed in Phase 6:** see `specs/2026-12-20-match-wireframes/`.
> The rules below still hold; the look of the screens follows the wireframes.

The phase can be merged when every item holds:

- [x] `npx tsc --noEmit` finishes without errors.
- [x] Home → "Book a table" opens the form with 7 dates (Today, Tomorrow, …),
      times from 12:00 to 21:00, guests 2 by default, name and phone.
- [x] The selected date and time are terracotta; the others are white.
- [x] Guests cannot go below 1 or above 8.
- [x] "Check availability" with an empty name or a short phone shows a red
      message under the field and does not continue.
- [x] **Friday, 19:00, 4 guests** (the task of the user flow) → the Pre-order
      screen shows "Table 6", Friday, 19:00, 4 guests.
- [x] **Saturday, 19:00, 4 guests** → "No free table" with the suggestions
      16:30, 17:00 and 21:00; tapping 21:00 selects 21:00, and "Check
      availability" then goes to the Pre-order screen.
- [x] 2 guests on Friday at 19:00 get table 1 (the smallest free table).
- [x] The Pre-order screen has a back button that returns to the form, with
      the form still filled in.
