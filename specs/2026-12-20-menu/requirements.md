# Requirements — Phase 2: Menu

> **Layout changed in Phase 6:** see `specs/2026-12-20-match-wireframes/`.
> The rules below still hold; the look of the screens follows the wireframes.

## Scope
- Mock data for the menu in `src/data/menu.ts`, following the `MenuItem`
  class: `id`, `name`, `category`, `price` (UZS), `prepMinutes`,
  `ingredients`, `description`, and `emoji` (stands in for the photo).
- Menu tab: all dishes grouped by category, each row with a picture, the name,
  the main ingredients and the price in UZS.
- Dish details screen (`/dish/<id>`): big picture, name, price, category,
  cooking time ("Ready in 60 min"), description, and a "Book a table" button.

## Decisions
- The main ingredients are shown under the name of the dish, as in the Menu
  wireframe, so that a guest can choose without opening every dish.
- Categories, in this order: Mains, Soups, Salads, Samsa & bread, Drinks.
- 13 dishes; prices are realistic for a family restaurant in Tashkent in 2026.
  Plov is 45 000 UZS and takes 60 minutes.
- The "photo" of a dish is a large emoji on a light terracotta tile, until the
  restaurant sends real photos. The tile is the same size as a photo would be,
  so the layout does not change when photos arrive.
- Prices are written as `45 000 UZS` by one helper, `formatPrice`, in
  `src/utils/format.ts`.
- The whole row of a dish is tappable (large target), not only the name.
- Dish details is pushed on top of the tabs (no tab bar, back button), as in the
  wireframe.
- "Book a table" on Dish details opens the Book a table screen.

## Context
- Stakeholders: guests want "the menu with photos and prices"; Malika needs the
  preparation time of each dish (used in Phase 4 for the kitchen start time).
- Wireframes: Menu and Dish details in `docs/wireframes/`.
- Class diagram: `MenuItem` in `docs/uml/`.
