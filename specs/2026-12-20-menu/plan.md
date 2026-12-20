# Plan — Phase 2: Menu

## 1. Data
1. `src/models/menu-item.ts`: the `MenuItem` type and the list of categories.
2. `src/data/menu.ts`: 13 dishes, and `findMenuItem(id)`.
3. `src/utils/format.ts`: `formatPrice(45000)` → `"45 000 UZS"`.

## 2. Menu screen
1. `src/components/dish-picture.tsx`: the emoji tile in a given size.
2. `src/app/(tabs)/menu.tsx`: a `SectionList` with one section per category;
   each row shows the picture, name, ingredients, price and `›`; tapping a row opens
   `/dish/<id>`.

## 3. Dish details screen
1. `src/app/dish/[id].tsx`: big picture, name, price, category and cooking time,
   description, "Book a table" button → `/book`.
2. The header title is the name of the dish; an unknown id shows "Dish not found".
3. Register `dish/[id]` in the root stack.

## 4. Check
1. `npx tsc --noEmit` passes.
2. Go through `validation.md` in the browser.
