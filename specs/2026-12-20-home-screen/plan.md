# Plan — Phase 1: Home screen

## 1. Clean the template
1. Run `npm run reset-project` (answer `n`: delete the example code).
2. Remove the `reset-project` script from `package.json`.
3. Set the app name to "Silk Road Kitchen" and `userInterfaceStyle` to `light`
   in `app.json`.

## 2. Theme
1. Create `src/constants/theme.ts` with `Colors`, `FontSize`, `Spacing` and
   `MIN_BUTTON_HEIGHT = 56`.
2. Create `src/components/big-button.tsx`: a large rounded button, filled
   (terracotta) or outlined, at least 56 px high, 18 pt bold text.

## 3. Navigation
1. `src/app/_layout.tsx`: a root `Stack`, `(tabs)` without a header.
2. `src/app/(tabs)/_layout.tsx`: `Tabs` with Home (`index`), Menu (`menu`) and
   My Bookings (`bookings`), emoji icons, terracotta for the active tab,
   labels 14 pt.
3. Placeholder screens `src/app/(tabs)/menu.tsx`, `src/app/(tabs)/bookings.tsx`
   and `src/app/book.tsx` (in the root stack, title "Book a table").

## 4. Home screen
1. `src/app/(tabs)/index.tsx`: name, banner, opening hours, address,
   "Book a table" (filled) and "View menu" (outlined).
2. "View menu" → Menu tab; "Book a table" → `/book`.

## 5. Check
1. `npx tsc --noEmit` passes.
2. Open the app on the web (`npx expo start`, press `w`) and go through
   `validation.md`.
