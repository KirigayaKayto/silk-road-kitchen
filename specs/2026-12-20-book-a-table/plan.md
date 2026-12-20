# Plan — Phase 3: Book a table

## 1. Model (class diagram)
1. `src/models/customer.ts`: `Customer`.
2. `src/models/table.ts`: `Table`, and `isFree(table, date, time, bookings)`.
3. `src/models/booking.ts`: `BookingStatus`, `Booking`.
4. `src/models/pre-order.ts`: `OrderItem`, `PreOrder` (types only).

## 2. Dates and times
1. `src/utils/time.ts`: `toMinutes("19:00")`, `fromMinutes(1140)`,
   `nextDays(7)`, `dayLabel(date)` ("Today", "Tomorrow", "Fri 25 Dec"),
   `bookingTimes(date)` (12:00–21:00 every 30 min, later than now + 1 h for today).

## 3. Data
1. `src/data/tables.ts`: 9 tables.
2. `src/data/other-bookings.ts`: other guests' bookings on the next Friday and
   Saturday, as in `requirements.md`.

## 4. Booking service (sequence diagram)
1. `findFreeTable(date, time, guests, bookings)`: tables with enough seats, smallest
   first; returns the first one for which `isFree` is true, or `null`.
2. `suggestOtherTimes(date, time, guests, bookings)`: up to 3 free times of the
   same day, nearest to the wanted time, in time order.

## 5. Screens
1. `src/components/choice-chip.tsx`: a large selectable button (for dates and times).
2. `src/components/stepper.tsx`: `−` value `+`, buttons 48 × 48.
3. `src/app/book.tsx`: the Book a table form; "Check availability" validates
   name and phone, calls `findFreeTable`; free → `/preorder` with parameters,
   not free → a message with suggested times.
4. `src/app/preorder.tsx`: summary of the booking (Phase 4 adds the dishes).

## 6. Check
1. `npx tsc --noEmit` passes.
2. Go through `validation.md` in the browser.
