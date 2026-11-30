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
