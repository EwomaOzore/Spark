# Spark

Minimal dating app built with React Native (Expo). Swipe through profiles, match, and message.

**Stack:** Expo SDK 56, React Native 0.85, Expo Router, TypeScript, Reanimated, Gesture Handler.

## Features

- Welcome screen with entry into the swipe flow
- Swipe deck (drag or buttons), like / pass, undo
- Profile detail with gallery, like, and chat for matches
- Matches list for mutual likes
- Colors: white, grey, black, red accent

## Screens

| Screen | Route |
|--------|--------|
| Welcome | `src/app/index.tsx` |
| Discover (swipe) | `src/app/swipe.tsx` |
| Profile | `src/app/profile/[id].tsx` |
| Matches | `src/app/matches.tsx` |

## Project structure

```
src/
  app/           routes
  components/    UI primitives
  features/swipe/  cards, deck, action bar, match modal
  store/         match state
  data/          profiles.json
  theme/         colors, type, spacing
  types/
```

## Setup

**Requirements:** Node 20.19+, npm, Expo Go or a simulator.

```bash
npm install
npm start
```

Typecheck: `npx tsc --noEmit`  
Lint: `npm run lint`

## APK

Build (EAS):

```bash
npm i -g eas-cli
eas login
eas build:configure
eas build --platform android --profile preview
```

Upload the `.apk` to Google Drive (anyone with link can view) and put the link below.

**APK download:** `<PASTE_GOOGLE_DRIVE_APK_LINK_HERE>`

Install on Android: open the link, download, allow installs from the browser if asked, then install and open.

## Repository

**Repo:** `<PASTE_GITHUB_REPO_LINK_HERE>`

Add `gideonchukwuoma` as a collaborator with write access before review.

Progress notes: [`gideon.dart`](./gideon.dart)

## Assumptions

- No backend; profiles and state are local and reset on restart.
- Mutual matches are simulated (~70% of likes) via a stable hash on profile id.
- Messages on a profile are stored in screen state only.
- Photos load from Unsplash URLs (network required).

## Limitations

- No auth or persistence
- No real-time chat
- Match simulation is not server-driven
