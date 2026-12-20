# Requirements — Phase 3: Book a table

> **Layout changed in Phase 6:** see `specs/2026-12-20-match-wireframes/`.
> The rules below still hold; the look of the screens follows the wireframes.

## Scope
- All types of the class diagram in `src/models/`: `Customer`, `Table`,
  `BookingStatus`, `Booking`, `PreOrder`, `OrderItem` (`MenuItem` exists).
  The functions of `PreOrder` and `OrderItem` come in Phase 4.
- Mock tables in `src/data/tables.ts`, and mock bookings of other guests in
  `src/data/other-bookings.ts`, so that some times are taken.
- `src/services/booking-service.ts` with `findFreeTable(date, time, guests,
  bookings)` and `suggestOtherTimes(...)`, following the sequence diagram:
  the service asks every table `isFree(date, time)`.
- Book a table screen: date, time, number of guests, name, phone, and a
  "Check availability" button.
- If a table is free, the app goes to the Pre-order screen. In this phase the
  Pre-order screen only shows the summary of the booking (date, time, guests,
  table); the dishes come in Phase 4.
- If no table is free, the app says so and suggests up to 3 nearest free times
  on the same day; tapping a suggestion selects that time.

## Decisions
- **Dates:** the next 7 days, as large buttons: "Today", "Tomorrow", then
  "Tue 22 Dec" and so on.
- **Times:** every 30 minutes from 12:00 to 21:00 (the restaurant closes at 23:00
  and a visit lasts 2 hours). For today, only times at least 1 hour from now.
- **Guests:** 1 to 8, with large `−` and `+` buttons. Default 2. Under the
  stepper: "More than 8 guests? Call us: +998 71 200 00 00".
- **Name and phone** are typed on this screen (no login). The name must not be
  empty, and the phone must have at least 9 digits; errors are shown in red
  under the field when the guest taps "Check availability".
- **Tables:** 9 tables: 1–2 have 2 seats, 3–6 have 4 seats, 7–8 have 6 seats,
  9 has 8 seats.
- **When is a table free:** a visit lasts 2 hours, so a table is busy at a time
  if a booking of that table that is not cancelled starts less than 2 hours
  before or after that time on the same date.
- **Which table:** the smallest free table with enough seats.
- **Other guests' bookings (mock):** on Friday, tables 3, 4 and 5 are booked
  at 19:00 (so a table for 4 on Friday at 19:00 is still free: table 6). On
  Saturday every table is booked at 19:00, so Saturday 17:30–20:30 is full
  and the app suggests other times.
- Data is passed to the Pre-order screen in the route parameters (date, time,
  guests, table, name, phone).

## Context
- User flow in `docs/wireframes/`: Home → Book a table → decision "Table free?"
  → yes: Pre-order; no: suggest another time and back to Book a table.
- Sequence diagram in `docs/uml/`: `chooseSlot` → `findFreeTable` →
  `isFree` for each table → `alt [table found] / [no free table]`.
- Booking status values: `requested`, `confirmed`, `cancelled`.
