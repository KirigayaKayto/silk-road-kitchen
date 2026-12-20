# Requirements — Phase 1: Home screen

## Scope
- Remove the example code of the Expo template.
- Brand colours, font sizes and spacing in one file, `src/constants/theme.ts`.
- Navigation skeleton: a root `Stack` with a `(tabs)` group inside it.
- Tab bar with three tabs: **Home**, **Menu**, **My Bookings**.
- Home screen as in the Home wireframe: restaurant name, a picture, opening
  hours, address, "Book a table" and "View menu" buttons.
- Menu and My Bookings are placeholder screens in this phase (a title and one
  line of text); they are built in Phases 2 and 5.

## Decisions
- Tab icons are emoji (🏠, 📖, 📅): no icon library is added.
- The picture on Home is a terracotta banner with a large 🍲 emoji until the
  restaurant sends real photos (to be put in `assets/images/`).
- "View menu" opens the Menu tab. "Book a table" opens the Book a table
  screen, which is a placeholder in this phase (pushed on top of the tabs, with
  a back button) and is built in Phase 3.
- Light theme only: `userInterfaceStyle` is `light` in `app.json`.
- The app name shown on the phone is "Silk Road Kitchen".

## Context
- Opening hours: daily 11:00–23:00. Address: Amir Temur street 15, Tashkent.
- Design rules in `specs/tech-stack.md`: buttons ≥ 56 px high with 18 pt text,
  body text ≥ 18, titles 28.
- Wireframe: `docs/wireframes/` (Home screen).
