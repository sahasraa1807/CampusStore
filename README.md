# CampusStore (`campusstore-mobile`)

A mobile campus-essentials browsing app built with **Expo**, **React Native**, **TypeScript**, and **Expo Router**. Students can explore stationery, snacks, study gear, bottles, room essentials, and tech accessories.

## Running the App

```bash
npm install
npx expo start
```

Scan the QR code with **Expo Go**, or press `a` for Android emulator / `i` for iOS simulator.

---

## Navigation Flow

```text
Root Stack (src/app/_layout.tsx)
 ├── (tabs) [headerShown: false] (src/app/(tabs)/_layout.tsx)
 │    ├── Home (src/app/(tabs)/index.tsx)
 │    │    └── Tap CategoryCard ─▶ router.push({ pathname: '/category/[id]', params: { id } })
 │    └── Explore (src/app/(tabs)/explore.tsx)
 └── category/[id] (src/app/category/[id].tsx)
      ├── Valid category + products ─▶ 2-column FlatList of ProductCards
      ├── Valid category + 0 products ─▶ ListEmptyComponent ("No products in this category yet")
      └── Unknown category ID (e.g. /category/999) ─▶ "Category not found" + Back to Home
```

---

## Folder Tree

```text
src/
  app/
    _layout.tsx
    (tabs)/
      _layout.tsx
      index.tsx
      explore.tsx
    category/
      [id].tsx
  components/
    CategoryCard.tsx
    ProductCard.tsx
  data/
    categories.ts
    products.ts
docs/
  assignment-1-notes.md
  assignment-2-notes.md
  assignment-3-notes.md
  assignment-4-notes.md
  assignment-5-notes.md
```

---

## TypeScript Data Models

- `Category` (`src/data/categories.ts`):
  ```ts
  export type Category = {
    id: string;
    name: string;
    image: string;
  };
  ```
- `Product` (`src/data/products.ts`):
  ```ts
  export type Product = {
    id: string;
    categoryId: string;
    name: string;
    price: number;
    quantity: string;
    image: string;
  };
  ```

---

## Test Scenarios

| Scenario | Expected Outcome |
| --- | --- |
| Home initial load | Header (`CampusStore`, tagline, `North Quad` badge), search bar, and 6-category 2-column grid render cleanly. |
| Controlled search | Typing shows **Clear** button and `"Searching for: <trimmed>"` preview; tapping **Clear** resets input. |
| Category navigation | Tapping any category opens `/category/<id>` with matching Stack header title and 2-column `FlatList` of its products. |
| Product `ADD` button | Tapping `ADD` shows a product-specific `Alert` (`Cart Coming Soon`) with product name and `₹` price. |
| Valid empty category | Filtering to `[]` (or opening a valid category with 0 products) renders `ListEmptyComponent` inside `FlatList`. |
| Invalid category ID | Navigating to `/category/999` renders the distinct `"Category not found"` view with a **Back to Home** button. |
| Tabs & Back | Native Back returns to `(tabs)` Home; Home and Explore tabs remain functional. |

---

## Milestone History

- **`assignment-1`**: Static Home shell (`SafeAreaView`, `ScrollView`, Flexbox header, uncontrolled `TextInput`, `StyleSheet`). Notes: [`docs/assignment-1-notes.md`](./docs/assignment-1-notes.md)
- **`assignment-2`**: Controlled search (`useState`), `Category` model, reusable `CategoryCard`, 2-column `flexWrap` grid, `Alert`. Notes: [`docs/assignment-2-notes.md`](./docs/assignment-2-notes.md)
- **`assignment-3`**: Root `Stack` + `(tabs)` layout, `useRouter().push`, dynamic `category/[id].tsx`, `useLocalSearchParams`, `find` + not-found fallback. Notes: [`docs/assignment-3-notes.md`](./docs/assignment-3-notes.md)
- **`assignment-4`**: `Product` model (`12` items), `ProductCard` with `onAdd`, `PRODUCTS.filter`, `₹` pricing, `ADD` `Alert`. Notes: [`docs/assignment-4-notes.md`](./docs/assignment-4-notes.md)
- **`assignment-5`**: 2-column `FlatList` (`numColumns={2}`, `columnWrapperStyle`, `ListHeaderComponent`, `ListEmptyComponent`), distinct empty vs invalid states, final polish. Notes: [`docs/assignment-5-notes.md`](./docs/assignment-5-notes.md)
