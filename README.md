# CampusStore (`campusstore-mobile`)

A mobile campus-essentials browsing app built with **Expo**, **React Native**, **TypeScript**, and **Expo Router**. Students can explore stationery, snacks, study gear, bottles, and room essentials.

## Running the App

```bash
npm install
npx expo start
```

Scan the QR code with **Expo Go**, or press `a` for Android emulator / `i` for iOS simulator.

## Milestone History

### Assignment 1 — Foundation: CampusStore Home (`assignment-1`)
- Built the static **CampusStore** Home screen in `src/app/index.tsx`.
- Added a branded header with app name (`CampusStore`), tagline (`Ready for your next class`), and campus location badge (`North Quad` / `Main Campus · Student Union Pickup`) arranged using Flexbox (`flexDirection: 'row'`).
- Added an uncontrolled search `TextInput` with a descriptive placeholder.
- Added a `ScrollView` containing the **Shop by Category** section title and introductory text.
- Used `SafeAreaView` (`react-native-safe-area-context`) and `StyleSheet.create` for organized styling.
- Study notes: [`docs/assignment-1-notes.md`](./docs/assignment-1-notes.md)

### Assignment 2 — Interactive Home + Data-Driven Categories (`assignment-2`)
- Converted the search `TextInput` into a controlled input using `useState` (`searchQuery`), with a conditional **Clear** button and a `"Searching for: ..."` preview when `searchQuery.trim()` is nonempty (no filtering yet).
- Created `src/data/categories.ts` exporting the `Category` type (`{ id, name, image }`) and 6 original campus categories.
- Created `src/components/CategoryCard.tsx` accepting `category: Category` and `onPress: (category: Category) => void` with `Pressable`, `Image` (plus an accessible initial fallback on `onError`), and `numberOfLines={2}`.
- Rendered a responsive 2-column category grid on Home using `CATEGORIES.map` with stable `category.id` keys and `flexWrap: 'wrap'`.
- Tapping a category displays an `Alert` with the selected category name.
- Study notes: [`docs/assignment-2-notes.md`](./docs/assignment-2-notes.md)
