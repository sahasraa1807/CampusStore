# Assignment 1 Study Notes — Foundation: CampusStore Home

**Milestone Tag:** `assignment-1`  
**Concepts Covered (Class 1):** Expo, `View`, `Text`, `SafeAreaView`, `StyleSheet`, Flexbox, `ScrollView`, `TextInput`.

---

## 1. What We Built
We scaffolded the Expo TypeScript project and built the initial static **CampusStore** Home screen in `src/app/index.tsx`.

### Key UI Sections
1. **CampusStore Header (`View` + Flexbox row):**
   - App name: **CampusStore**
   - Tagline: *"Ready for your next class"*
   - Campus location badge (`North Quad`) aligned horizontally beside the brand block using `flexDirection: 'row'`, `justifyContent: 'space-between'`, and `alignItems: 'center'`.
   - Campus subtitle: *"Main Campus · Student Union Pickup"*
2. **Search Area (`View` + `Text` + `TextInput`):**
   - Uncontrolled `TextInput` with a clear placeholder (`"Search notebooks, snacks, bottles, study gear..."`) and `accessibilityLabel`.
   - Controlled state (`useState`) is intentionally deferred to **Assignment 2**.
3. **Shop by Category Intro (`ScrollView` + `View` + `Text`):**
   - Section title `"Shop by Category"` and short introductory text explaining what students will browse.
   - Category cards are intentionally omitted in A1 and will be added in **Assignment 2**.

---

## 2. Core Concepts & Why They Matter

### Why `Text` instead of raw strings inside `View`?
In React Native, `View` is a layout container (similar to a `<div>` on the web, but without text rendering capabilities). Every string of text must be wrapped inside a `<Text>` component, otherwise React Native throws a runtime error (`Text strings must be rendered within a <Text> component`).

### `SafeAreaView` (`react-native-safe-area-context`)
Modern phones have status bars, notches, Dynamic Islands, and rounded corners. Wrapping the screen in `<SafeAreaView edges={['top', 'left', 'right']}>` ensures our header never collides with the system status bar or notch.

### `ScrollView`
Small phone screens can easily overflow vertically when content grows. Wrapping the main body in `<ScrollView>` (with `contentContainerStyle` for padding and `gap`) guarantees the screen remains scrollable and readable on any device size.

### Flexbox in React Native
- Unlike CSS on the web (where `flexDirection` defaults to `'row'`), React Native defaults to `flexDirection: 'column'`.
- In `headerTopRow`, we explicitly set `flexDirection: 'row'` to place the brand title/tagline on the left and the campus location badge on the right.
- `flex: 1` on `brandBlock` lets the title block take available horizontal space without pushing the location badge off-screen.

### `StyleSheet.create`
Using `StyleSheet.create({...})` keeps styles organized outside the JSX, validates style property names in TypeScript, and avoids recreating style objects on every render.

---

## 3. Files Created / Modified in A1
- `src/app/index.tsx` — CampusStore static Home screen.
- `README.md` — Project overview and Assignment 1 summary.
- `docs/assignment-1-notes.md` — These study notes.

---

## 4. Verification & Checks
- `npx tsc --noEmit` — Verified zero TypeScript errors in `src/app/index.tsx`.
- `npx expo lint` — Verified zero ESLint errors or warnings in `src/app/index.tsx`.

---

## 5. Quick Viva Check (A1)
1. **Why does a React Native screen use `<Text>` instead of raw text inside `<View>`?**  
   Because `<View>` only handles layout and styling; `<Text>` is the native primitive responsible for rendering text on iOS and Android.
2. **What is the default `flexDirection` in React Native?**  
   `'column'` (vertical), which is why we explicitly use `flexDirection: 'row'` for horizontal rows like our header.
3. **Why use `ScrollView` even when A1 content fits on a large phone?**  
   On smaller phones or with larger system font settings, static content can exceed screen height; `ScrollView` keeps everything accessible.
