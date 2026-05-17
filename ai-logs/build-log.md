# AI Build Log — Daily Affirmations & Motivation (Aura)

## Project Overview
A React Native / Expo mobile app called **Aura** — a personalized daily affirmations app with streak tracking, favorites, onboarding, and a profile page.

---

## Session 1 — Initial Setup & Architecture

**Prompt / Task:** Bootstrap the Aura affirmations app on top of the 8xsocial/template-mobile base template. Rebrand colors, rename screens, define the data layer.

**AI Assistance Used:**
- Designed the theme file (`lib/theme.ts`) with a deep cosmic violet palette (`#8B5CF6` accent, `#08080F` background, gold secondary `#F59E0B`)
- Created `lib/constants.ts` with `APP_NAME`, `APP_TAGLINE`, `APP_DESCRIPTION` constants
- Created `lib/affirmations.ts` with 10 categories (confidence, gratitude, health, love, success, peace, joy, growth, morning, strength), each containing 8–10 unique affirmations
- Created `lib/localAuth.ts` for AsyncStorage-based offline auth (no Supabase required) with streak tracking, favorites, goals, and reminder hour storage
- Created `hooks/useAffirmations.ts` with `useDailyAffirmation`, `useFavorites`, `useStreak`, `useProfile` hooks

**Key Decisions:**
- Opted for local-only auth (AsyncStorage) instead of Supabase to keep the app fully offline-first
- Used `DeviceEventEmitter` for cross-component auth state changes (sign in / sign out / onboarding complete)

---

## Session 2 — Onboarding Flow

**Prompt / Task:** Build a 3-step onboarding screen: name input → goal selection → reminder time.

**AI Assistance Used:**
- Built `app/(onboarding)/index.tsx` with Reanimated `SlideInRight` / `SlideOutLeft` step transitions
- Added a progress bar, skip button, and animated goal cards using `FadeIn`
- Integrated `completeOnboarding()` from `localAuth.ts` to persist name, goals, and reminder hour

---

## Session 3 — Main Tabs

**Prompt / Task:** Build the four main tabs: Today (home), Explore (categories), Favorites, Profile.

**AI Assistance Used:**
- `app/(tabs)/index.tsx` — Daily affirmation card with swipe-to-next, category chips, share button using native Share API, heart/favorite toggle
- `app/(tabs)/explore.tsx` — Full category grid using `CATEGORIES` from affirmations lib, navigates to `app/category/[id].tsx`
- `app/(tabs)/activity.tsx` — Favorites list with animated entry/exit using `Layout.springify()`, empty state with CTA
- `app/(tabs)/profile.tsx` — Avatar initials, streak stats, activity calendar (5-week grid), goals list, settings (reminder + sign out)

---

## Session 4 — Category Screen

**Prompt / Task:** Build the drilldown affirmations list for each category.

**AI Assistance Used:**
- Created `app/category/[id].tsx` — dynamic route showing all affirmations for a given category
- Each affirmation card has a heart toggle, gradient accent bar, and share action

---

## Session 5 — Bug Fixes & Startup Errors

**Prompt / Task:** Fix multiple startup crashes — Metro watcher timeout, undefined variables, broken imports.

**Issues Fixed with AI:**
1. `metro-file-map/src/Watcher.js` — patched `MAX_WAIT_TIME` from `240000` → `600000` ms to prevent Windows file-watcher timeout
2. `app/(onboarding)/index.tsx` — restored missing `SlideOutLeft` and `FadeOut` Reanimated imports that were incorrectly removed
3. `app/(tabs)/profile.tsx` — restored `ACCENT_DIM` theme import used in calendar `cellActive` style
4. `app/index.tsx` — restored `APP_TAGLINE` import that was stripped but still referenced in JSX
5. Removed genuinely unused imports across all tab screens to reduce bundler noise
6. Fixed sign-out on web: `Alert.alert` on React Native Web only shows a single-button dialog, so switched to `window.confirm()` via `Platform.OS === 'web'` check

---

## Reflection

*See `ai-logs/reflection.md`*
