# Plan — Phase 6: Match the wireframes

## 1. Top bar and tabs
1. `src/components/screen-header.tsx`: optional "‹ Back" link on the left and an
   optional title on the right; used by the four screens above the tabs.
2. Root stack without its own header; tab label "Bookings"; tab titles centred.

## 2. Menu and Dish details
1. `src/app/(tabs)/menu.tsx`: underlined category, lines between rows.
2. `src/app/dish/[id].tsx`: name, picture, ingredients, price, button.
3. Remove `description` from `MenuItem` and `src/data/menu.ts`.

## 3. Book a table
1. `src/components/choice-field.tsx`: label, underlined value, opens its choices.
2. `src/components/text-field.tsx`: underlined instead of boxed.
3. `src/app/book.tsx`: use them for date, time, name and phone.

## 4. Pre-order, Booking confirmed, My bookings
1. `src/app/preorder.tsx`: summary line, simple rows, total.
2. `src/app/confirmed.tsx`: "Confirmation No.", two buttons side by side.
3. `src/components/booking-card.tsx` and `src/app/(tabs)/bookings.tsx`: the card
   of the drawing, no headings.
4. Delete `src/components/booking-summary.tsx` (not used any more).

## 5. UML
1. `docs/uml/class-diagram.png` and `docs/uml/sequence-diagram.png`.

## 6. Check
1. `npx tsc --noEmit` passes.
2. Go through `validation.md` with the drawings next to the app.
