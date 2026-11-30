# Assignment 3 Study Notes — Category Navigation

**Milestone Tag:** `assignment-3`  
**Concepts Covered (Class 2 steps 2.1–2.4):** Root `Stack` + `(tabs)` layout, Expo Router, `useRouter` / `router.push`, dynamic `[id]` route, `useLocalSearchParams`, `Array.prototype.find`, optional chaining (`?.`) & nullish coalescing (`??`), conditional rendering.

---

## 1. What We Built
We replaced Assignment 2's category `Alert` with real multi-screen navigation using **Expo Router**:
1. **Root Stack + Tabs Layout:**
   - Moved `index.tsx` and `explore.tsx` into `src/app/(tabs)/`.
   - Created `src/app/(tabs)/_layout.tsx` rendering `<AppTabs />` so Home and Explore tabs remain intact.
   - Updated `src/app/_layout.tsx` to use `<Stack>` with `(tabs)` (`headerShown: false`) and `category/[id]`.
2. **Typed Navigation from Home (`src/app/(tabs)/index.tsx`):**
   - Used `const router = useRouter()`.
   - Inside `handleCategoryPress(category)`, called:
     ```ts
     router.push({
       pathname: '/category/[id]',
       params: { id: category.id },
     });
     ```
3. **Single Dynamic Category Screen (`src/app/category/[id].tsx`):**
   - Read the route param with `const { id } = useLocalSearchParams<{ id?: string }>()`.
   - Looked up the category with `CATEGORIES.find((item) => item.id === id)`.
   - Set the Stack header title dynamically using `<Stack.Screen options={{ title: category?.name ?? 'Category' }} />`.
   - Rendered the category banner + `"Products coming next"` placeholder when `category` exists, or `"Category not found"` with a **Back to Home** button when `category` is `undefined` (such as `/category/999`).

---

## 2. Core Concepts & Why They Matter

### Why a single `category/[id].tsx` instead of one file per category?
In file-based routing, `[id].tsx` is a **dynamic route** that matches any `/category/<anything>` URL. Whether we have 4 categories or 100 categories, one screen file handles all of them by reading `id` from the URL params.

### Why `router.push` inside a press callback?
`router.push` is an imperative navigation action triggered by a user event (`onPress`), not something that runs during render. Passing a callback (`() => handleCategoryPress(category)`) ensures navigation only happens when the user taps a card.

### Why `find` instead of `filter` for the category?
Each category `id` is unique, so we want **at most one** `Category` object (or `undefined` if not found). `Array.prototype.find` returns the first matching item or `undefined`, which pairs cleanly with optional chaining (`category?.name`) and nullish fallback (`?? 'Category'`).

### What happens on an unknown ID like `/category/999`?
`CATEGORIES.find(...)` returns `undefined`. Because we use `category?.name ?? 'Category'` for the header title and conditional rendering (`category ? (...) : (...)`) for the body, the app never crashes and instead displays a helpful `"Category not found"` view with a back button.

---

## 3. Files Created / Modified in A3
- `src/app/_layout.tsx` — Root `Stack` navigator.
- `src/app/(tabs)/_layout.tsx` — Tabs layout wrapper (`AppTabs`).
- `src/app/(tabs)/index.tsx` — Moved Home tab and wired `router.push`.
- `src/app/(tabs)/explore.tsx` — Preserved Explore tab inside `(tabs)`.
- `src/app/category/[id].tsx` — Dynamic category detail screen with `find` and not-found fallback.
- `README.md` — Added Assignment 3 summary.
- `docs/assignment-3-notes.md` — These study notes.

---

## 4. Verification & Checks
- `npx tsc --noEmit` — Zero TypeScript errors in all Assignment 3 files.
- `npx expo lint` — Zero ESLint errors or warnings in all Assignment 3 files.

---

## 5. Quick Viva Check (A3)
1. **What does `category?.name ?? 'Category'` do?**  
   If `category` is `undefined`, `category?.name` safely evaluates to `undefined` instead of throwing, and `?? 'Category'` provides `'Category'` as the fallback title.
2. **Why is `(tabs)` wrapped in parentheses?**  
   In Expo Router, `(folder)` is a **route group** — it organizes screens under a shared layout (`(tabs)/_layout.tsx`) without adding `(tabs)` to the URL path.
