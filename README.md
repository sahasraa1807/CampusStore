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

### Assignment 3 — Category Navigation (`assignment-3`)
- Restructured navigation with a root `Stack` in `src/app/_layout.tsx` and native tab navigator in `src/app/(tabs)/_layout.tsx` (preserving Home and Explore tabs).
- Created the single dynamic route `src/app/category/[id].tsx` using typed `useLocalSearchParams<{ id?: string }>()` and `CATEGORIES.find(item => item.id === id)`.
- Replaced A2's `Alert` on Home with `router.push({ pathname: '/category/[id]', params: { id: category.id } })`.
- Added dynamic Stack header title (`category?.name ?? 'Category'`), a `"Products coming next"` placeholder for valid categories, and a `"Category not found"` fallback with Back navigation for unknown IDs (e.g. `/category/999`).
- Study notes: [`docs/assignment-3-notes.md`](./docs/assignment-3-notes.md)

### Assignment 4 — Product Data and Reusable Cards (`assignment-4`)
- Created `src/data/products.ts` exporting the `Product` type (`{ id, categoryId, name, price, quantity, image }`) and `PRODUCTS` with 12 campus products (2 per category across all 6 categories).
- Created `src/components/ProductCard.tsx` accepting `product: Product` and `onAdd: (product: Product) => void`, displaying product image (with fallback), 2-line capped name, quantity/pack size, `₹` price, and `ADD` `Pressable`.
- Updated `src/app/category/[id].tsx` to filter `PRODUCTS` by `product.categoryId === id` and render `ProductCard`s inside a `ScrollView` using `.map()` with stable `product.id` keys.
- Tapping `ADD` triggers a product-specific `Alert` saying cart is coming soon (no cart state/storage).
- Study notes: [`docs/assignment-4-notes.md`](./docs/assignment-4-notes.md)
