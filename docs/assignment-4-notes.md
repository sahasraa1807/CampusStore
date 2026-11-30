# Assignment 4 Study Notes — Product Data and Reusable Cards

**Milestone Tag:** `assignment-4`  
**Concepts Covered (Class 2 steps 2.5–2.6):** `Product` type, typed arrays, relational modeling via `categoryId`, `Array.prototype.find` vs `Array.prototype.filter`, `Image`, `Pressable`, typed `onAdd` callback, component props.

---

## 1. What We Built
We replaced Assignment 3's `"Products coming next"` placeholder with a real, typed product catalog and reusable product cards:
1. **Product Data Model (`src/data/products.ts`):**
   - Exported `type Product = { id: string; categoryId: string; name: string; price: number; quantity: string; image: string }`.
   - Exported `PRODUCTS: Product[]` with **12 campus products** (2 products for each of our 6 categories).
   - Stored `price` as a `number` in data and formatted it with the `₹` symbol in the UI (`₹{product.price}`).
2. **Reusable `ProductCard` (`src/components/ProductCard.tsx`):**
   - Props: `{ product: Product; onAdd: (product: Product) => void }`.
   - Renders `Image` (with `onError` initial fallback), product `name` (`numberOfLines={2}`), `quantity` (`numberOfLines={1}`), `₹{product.price}`, and an accessible `ADD` `Pressable`.
3. **Filtered Product List (`src/app/category/[id].tsx`):**
   - Used `PRODUCTS.filter((product) => product.categoryId === id)` to show only products belonging to the selected category.
   - Rendered the filtered products in a `ScrollView` using `.map()` with `key={product.id}` (`FlatList` optimization comes in **Assignment 5**).
   - Passed `handleAddProduct` to `onAdd`, triggering a product-specific `Alert` (`Cart Coming Soon`) without any cart state or storage.
   - Preserved the `"Category not found"` fallback for unknown IDs.

---

## 2. Core Concepts & Why They Matter

### Why does `product.categoryId` refer to `category.id`?
This is a **foreign-key relationship** in TypeScript data models. Instead of duplicating category names or nesting products inside categories, each product stores the `categoryId` of the category it belongs to. That makes it easy to filter products for any category (`product.categoryId === id`) and keeps the data normalized.

### Why `find` for the category, but `filter` for products?
- `CATEGORIES.find(item => item.id === id)` returns **one** `Category` object (or `undefined`) because category IDs are unique.
- `PRODUCTS.filter(product => product.categoryId === id)` returns an **array** (`Product[]`) of all products matching that `categoryId` (0, 1, or many).

### Why keep `price` as a `number` instead of a string like `"₹120"`?
Keeping `price` numeric in the data model lets us format, sort, or calculate totals later without parsing strings, while the UI handles display formatting (`₹{product.price}`).

### Why is `ADD` only an `Alert` in this two-class project?
State management across screens (Context, Redux, or AsyncStorage) is outside Class 1 and Class 2 scope. Using a typed `onAdd: (product: Product) => void` callback proves the component can emit the exact `Product` object to its parent screen, ready for a real cart in future classes.

---

## 3. Files Created / Modified in A4
- `src/data/products.ts` — `Product` type and 12-item `PRODUCTS` array.
- `src/components/ProductCard.tsx` — Reusable product card with `onAdd` callback and image fallback.
- `src/app/category/[id].tsx` — Filtered product list with `ScrollView` + `map` and `Alert` on `ADD`.
- `README.md` — Added Assignment 4 summary.
- `docs/assignment-4-notes.md` — These study notes.

---

## 4. Verification & Checks
- `npx tsc --noEmit` — Zero TypeScript errors in all Assignment 4 files.
- `npx expo lint` — Zero ESLint errors or warnings in all Assignment 4 files.
