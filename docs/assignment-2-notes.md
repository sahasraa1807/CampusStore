# Assignment 2 Study Notes — Interactive Home + Data-Driven Categories

**Milestone Tag:** `assignment-2`  
**Concepts Covered (Class 1):** `useState`, controlled `TextInput`, conditional rendering, `Pressable`, `Image`, TypeScript type aliases, typed arrays, component props & callbacks, `Array.prototype.map`.

---

## 1. What We Built
We extended the A1 Home screen without starting over:
1. **Controlled Search Input (`src/app/index.tsx`):**
   - Added `const [searchQuery, setSearchQuery] = useState('')`.
   - Bound `value={searchQuery}` and `onChangeText={setSearchQuery}` to `TextInput`.
   - Conditionally rendered a **Clear** `Pressable` button only when `searchQuery.length > 0`.
   - Conditionally rendered `"Searching for: ..."` only when `searchQuery.trim().length > 0` (no data filtering yet).
2. **Typed Category Data Model (`src/data/categories.ts`):**
   - Exported `type Category = { id: string; name: string; image: string }`.
   - Exported `CATEGORIES: Category[]` with 6 campus-themed categories (`Stationery & Notes`, `Late-Night Snacks`, `Study Gear`, `Bottles & Mugs`, `Room Essentials`, `Tech & Cables`).
3. **Reusable `CategoryCard` Component (`src/components/CategoryCard.tsx`):**
   - Props: `{ category: Category; onPress: (category: Category) => void }`.
   - Uses `Pressable` with `accessibilityRole="button"` and `accessibilityLabel`.
   - Renders `Image` with `source={{ uri: category.image }}` and an `onError` fallback (`imageFailed` state) that shows the category's first letter on a navy background if the network image fails.
4. **2-Column Grid + Alert (`src/app/index.tsx`):**
   - Used `CATEGORIES.map((category) => <CategoryCard key={category.id} ... />)` inside a `View` with `flexDirection: 'row'`, `flexWrap: 'wrap'`, and `justifyContent: 'space-between'`.
   - Tapping any card calls `handleCategoryPress(category)`, which displays `Alert.alert(...)` with the category's name.

---

## 2. Core Concepts & Why They Matter

### Why is the search `TextInput` called "controlled"?
Because React state (`searchQuery`) is the **single source of truth**. The input's displayed value always comes from `value={searchQuery}`, and every keystroke updates state via `onChangeText={setSearchQuery}`. That is why pressing **Clear** (`setSearchQuery('')`) immediately clears the text box too!

### Why use `Category[]` instead of untyped objects?
TypeScript checks at compile time that every item in `CATEGORIES` has `id`, `name`, and `image` as strings, and prevents typos like `category.title` instead of `category.name` across components.

### Why `key={category.id}` in `.map()`?
React uses `key` to track which items changed, were added, or were removed between renders. Using a stable unique ID (`category.id`) is much safer than using the array index.

### Typed Callbacks (`onPress: (category: Category) => void`)
Instead of hardcoding an `Alert` inside `CategoryCard`, the card accepts an `onPress` callback prop. In A2, Home passes an `Alert` handler; in A3, Home will pass `router.push(...)` **without changing `CategoryCard` at all**!

---

## 3. Files Created / Modified in A2
- `src/data/categories.ts` — `Category` type and `CATEGORIES` array.
- `src/components/CategoryCard.tsx` — Reusable, accessible category card with image fallback.
- `src/app/index.tsx` — Controlled search, Clear button, search preview, 2-column category grid, and `Alert` callback.
- `README.md` — Added Assignment 2 summary.
- `docs/assignment-2-notes.md` — These study notes.

---

## 4. Verification & Checks
- `npx tsc --noEmit` — Zero TypeScript errors in `src/app/index.tsx`, `src/components/CategoryCard.tsx`, and `src/data/categories.ts`.
- `npx expo lint` — Zero ESLint errors or warnings in all Assignment 2 files.

---

## 5. Quick Viva Check (A2)
1. **Why do we check `searchQuery.trim().length > 0` for the preview, while checking `searchQuery.length > 0` for the Clear button?**  
   If a user types only spaces, `Clear` should still appear so they can clear the spaces, whereas `"Searching for:   "` with no actual words shouldn't show a search preview.
2. **Why pass `onPress` as a prop to `CategoryCard` instead of putting `Alert.alert` inside `CategoryCard`?**  
   It keeps `CategoryCard` reusable and decoupled from navigation or screen-specific behavior (we'll swap `Alert` for `router.push` in A3).
