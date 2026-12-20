# Requirements — Phase 6: Match the wireframes

## Scope
Every screen follows its drawing in `docs/wireframes/`. Where an older feature
spec says something else about the layout, this file wins.

| Screen | What the drawing shows |
|---|---|
| Menu | title in the middle; underlined category; rows with picture, name, ingredients, price, a line between rows |
| Dish details | "‹ Menu"; name, picture, ingredients, price, "Book a table", all in the middle |
| Book a table | "‹ Home" and the title on the right; one line each for Date, Time and Guests; Full name; Phone number; "Check availability" |
| Pre-order | "‹ Back" and the title on the right; one line with date, time, guests and table; dishes with name, price and `−` / `+`; Total; "Confirm booking" |
| Booking confirmed | empty top bar; check mark; "Your table is booked!"; "Confirmation No."; "Show details"; "Home" and "My bookings" side by side |
| My bookings | cards with date and time, guests and table, pre-order total or "No pre-order"; "Cancel" or "Cancelled" at the bottom right |
| Tab bar | Home, Menu, Bookings |

## Decisions
- **Date and Time** show only the chosen value, underlined. Tapping the line
  opens the large buttons with the days or times; choosing one closes them.
  No date picker library is added.
- **The back link names the screen it returns to.** Book a table says "‹ Home"
  when opened from Home, "‹ Plov" from the Plov page, "‹ Bookings" from
  My bookings.
- **Removed, because the drawings do not have them:** the `description` of a
  dish, category and cooking time on Dish details; pictures, categories,
  subtotals and kitchen start time on Pre-order; the dish list and the
  "Upcoming" / "Past and cancelled" headings on My bookings. Subtotals and
  kitchen start time are still in the details of Booking confirmed.
- **Added to the drawing:** the confirmation number on every card of My bookings
  ("No. SRK-1234"), otherwise the guest could not find it again.
- Upcoming bookings still come first, then past and cancelled ones (paler).
- The design rules of `tech-stack.md` still hold: text at least 18, buttons at
  least 56 px high.

## Context
- The wireframes were drawn by hand after Phase 5, so the app is replanned.
- Home has no drawing of its own; it follows Figure 1 of the homework.
