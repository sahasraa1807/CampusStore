# Assignment 5 Study Notes — Complete CampusStore Browsing Experience

**Milestone Tag:** `assignment-5`  
**Concepts Covered (Class 2 step 2.7):** `FlatList`, `data`, `renderItem`, `keyExtractor`, `numColumns`, `columnWrapperStyle`, `ListHeaderComponent`, `ListEmptyComponent`, conditional rendering, safe-area edges, flex layouts.

---

## 1. What We Built
We refactored the Assignment 4 `ScrollView` + `.map()` product list into a production-style two-column **`FlatList`** in `src/app/category/[id].tsx` and updated `ProductCard.tsx` to fit cleanly in a two-column grid:
1. **Two-Column `FlatList` (`src/app/category/[id].tsx`):**
   - `data={categoryProducts}`
   - `keyExtractor={(item) => item.id}`
   - `numColumns={2}`
   - `columnWrapperStyle={styles.columnWrapper}` (`justifyContent: 'space-between'`)
   - `renderItem={({ item }) => <ProductCard product={item} onAdd={handleAddProduct} />}`
   - `ListHeaderComponent`: Displays the category banner (`CAMPUS CATEGORY`, category name, and item count).
   - `ListEmptyComponent`: Displays a friendly empty-catalog card when a **valid** category has zero products.
2. **Distinct Invalid Category View (`!category`):**
   - Handled **before** rendering `FlatList` so an unknown route like `/category/999` shows `404 · UNKNOWN CATEGORY` / `"Category not found"` with a **Back to Home** button — clearly different from a valid category with 0 products.
3. **Two-Column `ProductCard` (`src/components/ProductCard.tsx`):**
   - Updated `card` style with `flex: 1` and `maxWidth: '48.5%'` so two cards sit side-by-side evenly (even if a category has an odd number of items).

---

## 2. Core Concepts & Complete Viva Answers (All 10 Prompts)

1. **Why does a React Native screen use `Text` instead of raw text inside `View`?**  
   `View` is strictly a layout container and cannot render text nodes; React Native requires all visible strings to be wrapped inside `<Text>` so native iOS/Android text views can render them.
2. **Why is the search `TextInput` called "controlled"?**  
   Its displayed text is driven by React state (`value={searchQuery}`) and every edit updates that state (`onChangeText={setSearchQuery}`), keeping state as the single source of truth.
3. **Why use `Category[]` and `Product[]` rather than untyped objects?**  
   TypeScript enforces required fields (`id`, `name`, `price`, `categoryId`, etc.) and catches typos or wrong types at compile time before the app runs.
4. **Why does `product.categoryId` refer to `category.id`?**  
   It models a normalized one-to-many relationship (one category has many products) without duplicating category data on every product.
5. **What happens if a route uses an unknown category ID?**  
   `CATEGORIES.find((item) => item.id === id)` returns `undefined`. The screen safely falls back to `"Category"` in the header and renders the `"Category not found"` view with a Back button instead of crashing.
6. **Explain why `router.push` is called inside a press callback.**  
   Navigation is an event-driven side effect of tapping a card (`onPress`), not something that should execute during component render.
7. **Why `find` for the category but `filter` for products?**  
   `find` returns a single matching `Category` (or `undefined`) because category IDs are unique, whereas `filter` returns a `Product[]` array of all products belonging to that category.
8. **What does `renderItem` receive and what does `keyExtractor` return?**  
   `renderItem` receives an object `{ item, index, separators }` (we destructure `{ item }`) and returns the JSX element for that row/card. `keyExtractor` receives `(item, index)` and returns a unique string key (`item.id`).
9. **When would `FlatList` be better than `ScrollView` + `map`?**  
   `ScrollView` renders every child immediately, which hurts memory and scroll performance for long lists. `FlatList` virtualizes off-screen items, rendering only what is near the viewport, and provides built-in `numColumns`, `ListHeaderComponent`, and `ListEmptyComponent`.
10. **Why is `ADD` only an `Alert` in this two-class project?**  
    Global cart state, persistence (`AsyncStorage`), and checkout flows are out of scope for Class 1–2; the `onAdd` callback demonstrates clean parent-child event flow without adding untaught state libraries.
