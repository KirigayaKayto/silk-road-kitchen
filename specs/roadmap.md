# Roadmap

Phases are small: each one is a slice of the app that can be built, checked
and merged on its own. The phases follow the user flow in `docs/wireframes/`
and the class and sequence diagrams in `docs/uml/`.

## Phase 1 — Home screen ✅
- [x] Remove the example code of the Expo template (`npm run reset-project`)
- [x] Brand colours and sizes in `src/constants/theme.ts`, light theme only
- [x] Tab bar with Home, Menu and My Bookings
- [x] Home screen as in `docs/wireframes/`: restaurant name, photo, opening
      hours, "Book a table" and "View menu" buttons

## Phase 2 — Menu ✅
- [x] Mock data for menu items, following the `MenuItem` class
- [x] Menu screen grouped by category, with photo, name and price in UZS
- [x] Dish details screen (photo, name, price, cooking time, description)
      with a "Book a table" button
- [x] Replan after the wireframes: main ingredients in every row of the menu

## Phase 3 — Book a table ✅
- [x] Types from the class diagram in `src/models/`, mock tables in `src/data/`
- [x] `BookingService.findFreeTable(date, time, guests)` asks every table
      `isFree(date, time)`, as in the sequence diagram
- [x] Book a table screen: date (next 7 days), time, number of guests, name, phone
- [x] "Check availability": if a table is free, go on to the Pre-order screen;
      if not, show "No free table" and suggest the nearest free times

## Phase 4 — Pre-order and confirmation ✅
- [x] Pre-order screen: every dish with `−` / `+` buttons, subtotal per dish,
      total in UZS, the time when the kitchen starts cooking
- [x] Pre-order only when the booking is at least 2 hours away (Malika's rule);
      booking without dishes is always possible
- [x] "Confirm booking": the service creates the booking and the pre-order,
      sends the pre-order to the kitchen and returns a confirmation number
- [x] Booking confirmed screen with the number and a summary
- [x] Replan after the wireframes: "Show details" on Booking confirmed

## Phase 5 — My Bookings ✅
- [x] Bookings saved on the phone with AsyncStorage
- [x] My Bookings tab: list of bookings with date, time, guests, table, status
      and pre-order total, upcoming first
- [x] "Cancel booking" with a confirmation question; status becomes cancelled

## Phase 6 — Match the wireframes ✅
- [x] Top bar, tab bar and all six screens as drawn in `docs/wireframes/`
- [x] Class diagram and sequence diagram in `docs/uml/`

Later (not planned yet): online payment, reviews, loyalty points, kitchen
screen, Uzbek and Russian languages, reminders.
