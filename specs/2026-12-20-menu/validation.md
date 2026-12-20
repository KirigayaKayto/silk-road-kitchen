# Validation — Phase 2: Menu

> **Layout changed in Phase 6:** see `specs/2026-12-20-match-wireframes/`.
> The rules below still hold; the look of the screens follows the wireframes.

The phase can be merged when every item holds:

- [x] `npx tsc --noEmit` finishes without errors.
- [x] The Menu tab shows the categories Mains, Soups, Salads, Samsa & bread and
      Drinks, in this order, each with its dishes.
- [x] Every dish row shows a picture, the name and the price written like
      `45 000 UZS`.
- [x] Tapping the Plov row opens Dish details with the title "Plov", the price
      45 000 UZS, "Ready in 60 min" and a description.
- [x] Dish details has no tab bar and has a back button that returns to the Menu.
- [x] "Book a table" on Dish details opens the Book a table screen.
- [x] Opening `/dish/unknown` in the browser shows "Dish not found" (the app
      does not crash).
- [x] Every dish row shows the main ingredients between the name and the price
      (Plov: "Rice, beef, carrots, chickpeas").
- [x] Text in the rows is at least 18 pt, the ingredients too.
