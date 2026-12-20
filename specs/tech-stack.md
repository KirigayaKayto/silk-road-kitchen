# Tech Stack

| Layer | Choice | Why |
|---|---|---|
| Language | TypeScript | Types catch mistakes early, and the agent writes better code with them |
| Framework | React Native with **Expo** (SDK 58) | One codebase for Android and iPhone (Aziza's requirement) |
| Navigation | Expo Router: a root `Stack`, with a `Tabs` group inside it | Tabs for Home, Menu and My Bookings; detail and booking screens are pushed on top of the tabs and have a back button |
| Data | Mock data in TypeScript files in `src/data/` (menu items and tables), no server yet | The restaurant has no server; the menu and the tables change rarely |
| Saving bookings | `@react-native-async-storage/async-storage` on the phone | The guest's bookings must still be there after the app is closed and opened again |
| Styling | React Native `StyleSheet`, colours and sizes in `src/constants/theme.ts` | See "Design rules" below |

## Design rules (for Aziza's parents)
- Brand colours: terracotta `#B5532E` (buttons, selected items), cream `#FBF5EC`
  (background), dark brown `#3B2418` (text), white cards.
- Body text at least **18**, screen titles **28**, prices bold.
- Buttons at least **56** pixels high with **18** pt text; small `+`/`−`
  buttons at least **48 × 48**.
- Light theme only.
- Prices are whole numbers of UZS, written with spaces: `45 000 UZS`.

## Data model
The data model follows the class diagram in `docs/uml/`. Types live in
`src/models/`.

| Type | Fields | Functions |
|---|---|---|
| `Customer` | `name: string`, `phone: string` | |
| `Table` | `number: number`, `seats: number` | `isFree(table, date, time, bookings): boolean` |
| `BookingStatus` | `'requested' \| 'confirmed' \| 'cancelled'` | |
| `Booking` | `id: string`, `confirmationNumber: string`, `customer: Customer`, `tableNumber: number`, `date: string` (`YYYY-MM-DD`), `time: string` (`HH:MM`), `guests: number`, `status: BookingStatus`, `preOrder: PreOrder \| null` | `confirm(booking)`, `cancel(booking)` |
| `PreOrder` | `items: OrderItem[]` (one or more) | `total(preOrder): number`, `kitchenStartTime(preOrder, bookingTime): string` |
| `OrderItem` | `menuItemId: string`, `quantity: number` | `subtotal(item): number` |
| `MenuItem` | `id: string`, `name: string`, `category: string`, `price: number` (UZS), `prepMinutes: number`, `ingredients: string`, `description: string`, `emoji: string` | |

Relations from the class diagram: a customer makes 0..* bookings; a booking
reserves 1 table; a booking has 0..1 pre-order (composition: the pre-order is
stored inside its booking); a pre-order consists of 1..* order items
(composition); an order item points to 1 menu item.

The `BookingService` from the sequence diagram is `src/services/booking-service.ts`:
`findFreeTable`, `suggestOtherTimes`, `createBooking`, and `sendToKitchen`
(simulated: it only writes the pre-order to the console).

## Running the app
- `npx expo start`, then scan the QR code with the Expo Go app,
  or press `w` to open the app in a web browser.
- `npx tsc --noEmit` must pass. Run `npx expo start` once before it: Expo Router
  generates the types of the routes (`.expo/types/`) when it starts, and a new
  screen is unknown to TypeScript until then.
- Links to screens with a parameter use the object form:
  `router.push({ pathname: '/dish/[id]', params: { id } })`.

## What we are not using
- No backend server or database in the first version
- No UI kit (no NativeWind, Tamagui, React Native Paper): only `StyleSheet`
- No global state library (no Redux, Zustand): one React context for bookings
- No date library: dates are plain `YYYY-MM-DD` strings and the built-in `Date`
