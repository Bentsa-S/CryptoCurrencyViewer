# Mobile App "Crypto Tracker"

Test task for React Native developer position.

## 📱 Project Overview

A small and fast mobile application for tracking real-time cryptocurrency prices. The app consists of two main screens:

1. **Crypto List** — displays the top 20 most popular coins with local search, pull-to-refresh, and favorite indication.
2. **Coin Details** — detailed statistics for each coin (market cap, 24h high/low, description) with the ability to add coins to "Favorites" (stored locally).

---

## 🛠️ Tech Stack

- **Framework**: React Native (Expo SDK 56)
- **Navigation**: Expo Router (Stack Navigator for natural screen transitions)
- **Local Storage**: AsyncStorage (persisting "Favorites" state across app restarts)
- **Image Caching**: expo-image (smooth logo loading with transitions and optimized caching)
- **Language**: TypeScript (fully strict typing)
- **Icons**: @expo/vector-icons (Ionicons)

---

## 🏗️ Architecture Approach

To ensure code cleanliness, scalability, and testability, a **Layered Architecture** was used with clear separation of concerns:

- **`src/types/`**: Pure TypeScript interfaces describing entities (`Coin`, `CoinDetails`).
- **`src/api/`**: Network layer. The client connects to the CoinGecko API and passes an API key in headers. Includes a **Resilience Fallback mechanism** — in case of network errors or rate limits (HTTP 429), the app automatically switches to structured mock data, ensuring the app remains fully functional and presentable under any conditions.
- **`src/hooks/`**: Isolated business logic. The `useFavorites.ts` hook fully manages favorites state via AsyncStorage, separating logic from UI.
- **`src/components/`**: Reusable UI components (`SearchBar`, `CoinItem`, `ErrorMessage`) responsible for rendering and styling.
- **`src/app/`**: Screens and routing (`index.tsx` and `details/[id].tsx`), acting as controllers for pages.

---

## 🚀 How to Run the App

### 1. Navigate to project folder:

```bash
cd expo-app
```

### 2. Install dependencies (if cloning project):

```bash
npm install
```

### 3. Start Expo development server:

```bash
npm start
```

### 4. Open the app on device:

- **On a real smartphone**: Install **Expo Go** from App Store or Google Play, then scan the QR code from the terminal.
- **On emulator**: Press **`a`** for Android emulator or **`i`** for iOS simulator (macOS required).
- **In browser**: Press **`w`** to run web version.

---

## ✨ Features Implemented

### 1. Main Screen (List):

- Displays top 20 coins with logos, names, tickers, and USD price.
- Color-coded 24h percentage change (green for growth, red for drop) with trend icon.
- Instant local filtering via Search Bar.
- Pull-to-Refresh gesture for data updating.
- Favorite state synchronization when returning from details screen (focus-based update without API refetch).

### 2. Details Screen:

- Extended statistics (market cap, trading volume, 24h high/low).
- Coin description with HTML tag cleanup from API response.
- "Add to favorites" button with interactive UI state and AsyncStorage persistence.

### 3. Error Handling & Rate Limit:

- Dedicated error screen with retry option.
- Automatic fallback to mock data when CoinGecko rate limits are exceeded.

---

## 📝 Possible Improvements (if more time was available):

1. **Charts**: Add interactive candlestick or line charts (sparklines) for 7-day history using `react-native-svg`.
2. **Unit tests**: Add tests for `useFavorites` hook using `@testing-library/react-hooks` and API client tests using `jest`.
3. **Sorting**: Add sorting options for coins by price, name, or percentage change directly on the list screen.
