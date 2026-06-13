# TripCraft 🧭

AI-powered trip planner — React Native (Expo Router) + Node.js backend

## Frontend Setup

```bash
npm install
npx expo start
```

Scan the QR with **Expo Go** on Android/iOS.

**Add your API key** in `constants/api.js`:
```js
export const ANTHROPIC_API_KEY = 'sk-ant-...';
```

## Backend Setup

```bash
cd backend
npm install
cp .env.example .env   # fill in your values
npm run dev
```

Requires MongoDB running locally or a MongoDB Atlas URI.

## Project Structure

```
TripCraft/
├── app/
│   ├── _layout.jsx            # Root layout (providers)
│   ├── index.jsx              # Auth redirect
│   ├── (auth)/
│   │   ├── sign-in.jsx        # Login screen
│   │   └── sign-up.jsx        # Register screen
│   ├── (tabs)/
│   │   ├── homescreen.jsx     # Trip planner input
│   │   ├── saved.jsx          # Saved trips (FlatList)
│   │   └── profile.jsx        # User profile + theme picker
│   └── screens/
│       └── generate.jsx       # AI itinerary display
├── components/
│   ├── SafeScreen.jsx
│   ├── TripCard.jsx
│   └── NoTripsFound.jsx
├── context/
│   └── ThemeContext.jsx        # Theme with AsyncStorage
├── hooks/
│   └── useAuth.js             # Auth context
├── services/
│   ├── authApi.js
│   ├── tripApi.js
│   └── itineraryApi.js        # Claude AI call
├── constants/
│   ├── colors.js              # 5 travel themes
│   └── api.js
├── assets/styles/
│   ├── auth.styles.js
│   ├── home.styles.js
│   └── itinerary.styles.js
└── backend/                   # Separate Node.js API
    ├── server.js
    ├── models/
    ├── controllers/
    ├── routes/
    └── middleware/
```

## Course Requirements ✅

- ✅ 5+ screens (Login, Signup, Home, Saved, Profile, Generate)
- ✅ React Navigation via expo-router (Stack + Bottom Tabs)
- ✅ `useEffect` for AI fetch, AsyncStorage load, stats load
- ✅ `FlatList` in Saved screen, `ScrollView` throughout
- ✅ `StyleSheet` in every screen
- ✅ Interactive forms, chip toggles, pace selector
- ✅ Context API — `AuthContext` + `ThemeContext`
- ✅ Backend subfolder with full REST API (Node + Express + MongoDB)
