# Spark — Dating App Prototype

A minimalistic mobile **dating application prototype** built with **React Native (Expo)** for the Lead / Senior React Native Developer technical assessment.

Spark lets you discover curated profiles, swipe **Tinder-style** to like or pass, and chat with the people you match with — all wrapped in a clean black / white / grey interface with a single red accent.

> **Stack:** Expo SDK 56 · React Native 0.85 · React 19.2 · Expo Router · TypeScript (strict) · Reanimated 4 · Gesture Handler

---

## Table of Contents

- [Project Overview](#project-overview)
- [Features Implemented](#features-implemented)
- [Tech Stack](#tech-stack)
- [Screens](#screens)
- [Architecture & Project Structure](#architecture--project-structure)
- [Setup & Installation](#setup--installation)
- [Running the App](#running-the-app)
- [Building the APK](#building-the-apk)
- [APK Download](#apk-download)
- [Repository](#repository)
- [Assumptions Made](#assumptions-made)
- [Known Limitations](#known-limitations)

---

## Project Overview

Spark is a 3-screen (plus one bonus) dating app prototype. It demonstrates a
production-grade React Native setup: file-based routing, a typed design system,
reusable components, predictable state management, and a smooth, gesture-driven
swipe deck powered by Reanimated on the UI thread.

The design follows the brief's minimalist direction: a white surface, a neutral
grey ramp, near-black text, and **red as the single accent** used for likes,
matches and primary actions.

---

## Features Implemented

- **Tinder-style swipe deck**
  - Drag to like (right) / pass (left) with rotation and real-time `LIKE` / `NOPE` stamps.
  - Commit based on distance **or** fling velocity; otherwise the card springs back.
  - Card-stack depth (the next card scales up as it becomes active).
  - Tap a card to open full profile details.
- **Action bar** — rewind (undo), pass, like and details buttons that trigger the
  exact same animation as gestures.
- **Match flow** — celebratory "It's a Match!" overlay, a dedicated matches list,
  and an in-profile match banner.
- **Message composer** — send a message to a matched profile (prototype, local only).
- **Undo / rewind** the last swipe.
- **Haptic feedback** on swipes, likes and matches.
- **Responsive layout** — content is capped and centered on large screens / tablets.
- **Error & empty states** — "all caught up", "no matches yet", "profile not found".
- **Accessibility** — roles, labels and hit-slop on interactive elements.

---

## Tech Stack

| Concern            | Choice                                              |
| ------------------ | --------------------------------------------------- |
| Framework          | Expo SDK 56 (React Native 0.85, React 19.2)         |
| Language           | TypeScript (strict mode)                            |
| Navigation         | Expo Router (file-based) + typed routes             |
| Animations         | react-native-reanimated v4 (UI-thread worklets)     |
| Gestures           | react-native-gesture-handler v2                     |
| Images             | expo-image (disk/memory caching)                    |
| Visual polish      | expo-linear-gradient, @expo/vector-icons (Ionicons) |
| Feedback           | expo-haptics                                        |
| State management   | React Context + `useReducer`                        |
| Engine             | Hermes (bytecode)                                   |

Every dependency is used and intentionally chosen — no unused packages.

---

## Screens

1. **Welcome / Discover** (`src/app/index.tsx`)
   Branding, welcome message, feature highlights and the main call-to-action.

2. **Swipe Match** (`src/app/swipe.tsx`) — *core screen*
   The swipe deck, action bar and match overlay.

3. **Match / Profile Details** (`src/app/profile/[id].tsx`)
   Photo gallery, bio, interests, match confirmation, like indicator and the
   message composer.

4. **Matches** (`src/app/matches.tsx`) — *bonus*
   A list of everyone you've matched with.

---

## Architecture & Project Structure

```
spark/
├─ app.json                  # Expo config (light theme, branding, android package)
├─ src/
│  ├─ app/                   # Expo Router routes
│  │  ├─ _layout.tsx         # Providers (GestureHandler, SafeArea, Matches) + Stack
│  │  ├─ index.tsx           # Welcome / Discover
│  │  ├─ swipe.tsx           # Swipe Match (core)
│  │  ├─ matches.tsx         # Matches list (bonus)
│  │  └─ profile/[id].tsx    # Profile / Match details
│  ├─ components/            # Reusable UI: Text, Button, Screen, Tag, IconButton, Header
│  ├─ features/
│  │  └─ swipe/              # SwipeCard, SwipeDeck, ActionBar, MatchOverlay, constants
│  ├─ store/
│  │  └─ matches-context.tsx # Context + reducer: likes / passes / matches / undo
│  ├─ data/
│  │  ├─ profiles.json       # Local JSON mock data
│  │  └─ profiles.ts         # Typed loader
│  ├─ theme/                 # colors, spacing, radius, typography, shadows
│  └─ types/                 # Shared TypeScript types
```

**Design decisions**

- **Separation of concerns** — routes stay thin; the swipe mechanics live in a
  self-contained `features/swipe` module; UI primitives are reusable.
- **Single source of truth for design** — every screen consumes design tokens and
  the `Text` variant scale, so nothing hardcodes colors or font sizes.
- **Smooth gestures** — all swipe animation runs on the UI thread via Reanimated
  worklets; React state only updates once a card leaves the deck.
- **Predictable state** — a reducer makes like/pass/rewind transitions explicit
  and easy to reason about.

---

## Setup & Installation

### Prerequisites

- **Node.js ≥ 20.19.4** (required by React Native 0.85)
- **npm** (bundled with Node)
- The **Expo Go** app on a device, or an Android/iOS emulator
- For APK builds: an **Expo account** (free) and optionally the **EAS CLI**

### Install

```bash
git clone <REPOSITORY_URL>
cd spark
npm install
```

---

## Running the App

```bash
# Start the Expo dev server
npm start

# or target a platform directly
npm run android
npm run ios
npm run web
```

Then scan the QR code with **Expo Go** (Android) / the Camera app (iOS), or press
`a` / `i` in the terminal to open an emulator.

Quality checks:

```bash
npx tsc --noEmit   # type-check (0 errors)
npm run lint       # eslint (0 warnings)
```

---

## Building the APK

The project is configured for builds (`android.package = com.spark.dating`).

**Option A — EAS Build (recommended, no local Android SDK needed):**

```bash
npm install -g eas-cli
eas login
eas build:configure
eas build --platform android --profile preview   # produces an installable APK
```

When the build finishes, EAS provides a download URL. Download the `.apk`,
then upload it to Google Drive (see below).

**Option B — Local build:**

```bash
npx expo prebuild --platform android
cd android && ./gradlew assembleRelease
# APK output: android/app/build/outputs/apk/release/app-release.apk
```

---

## APK Download

> **Google Drive APK link:** `<PASTE_GOOGLE_DRIVE_APK_LINK_HERE>`

**How to download & install on Android:**

1. Open the Google Drive link above on your Android device.
2. Tap **Download** to save the `.apk` file.
3. Open the downloaded file. If prompted, allow **"Install from unknown sources"**
   for your browser / file manager.
4. Tap **Install**, then **Open** to launch Spark.

> Make sure Drive sharing is set to **"Anyone with the link – Viewer"** so reviewers
> can download it.

---

## Repository

> **GitHub repository:** `<PASTE_GITHUB_REPO_LINK_HERE>`

- Commits are made regularly with meaningful messages.
- `gideonchukwuoma` has been added as a collaborator with full repository access.
- Progress updates are tracked in [`gideon.dart`](./gideon.dart).

---

## Assumptions Made

- **No backend** is required for a prototype, so profiles come from local JSON and
  all state is in-memory (resets on app restart).
- **Matches are simulated.** Since there is no second user, a deterministic
  hash decides whether a right-swipe is mutual (~60–70% match rate), kept stable
  across runs for predictable demos.
- **Messages are local-only** — the composer shows your sent message but does not
  persist or transmit it.
- **Profile images** use public Unsplash placeholders and require an internet
  connection to load (they are cached after first load).
- The app is **portrait-only** and tuned for phones (gracefully capped on tablets).

---

## Known Limitations

- No authentication, onboarding or real user accounts.
- No persistence layer — state is not saved between launches.
- Chat is illustrative (single outgoing message, no conversation history).
- Placeholder images depend on network availability on first load.
- Match logic is simulated rather than driven by a real matching service.

---

_Built for the Lead / Senior React Native Developer technical assessment._
