# 🦁 Safari Explorer — Sprout Task 4

A React Native (Expo + TypeScript) app where **Leo the Lion** sends children on real-world photo missions — "Find 2 flowers," "Find 2 trees," "Find 1 bird" — using the device camera, with object-recognition-driven rewards and a collectible trophy case.

---

## 1. Product Overview

| | |
|---|---|
| **Audience** | Ages 3–8, played alongside (not unattended by) a grown-up, outdoors or in a garden/park |
| **Core loop** | Pick mission → open camera → snap real-world object → Leo confirms the find → reward + progress dot → repeat → trophy on mission completion |
| **Why a camera mission, not a screen game** | It's Sprout's strongest differentiator: most learning apps are 100% on-screen. A "go look at the real world" mission builds observation skills and gets a child moving, while still using the phone as the trigger/reward layer — exactly the kind of feature a funded ed-tech startup would want a developer to *own end-to-end*, per the job listing. |
| **Session length** | Designed for 5–10 minutes, matching a short walk/garden visit |
| **Offline-first** | All missions, progress, and trophies persist locally via AsyncStorage; only the recognition call needs network (and degrades gracefully — see §9) |

## 2. User Flow

```
Home (mission list, trophy count)
   │  tap a mission card
   ▼
Mission detail (Leo explains, shows progress dots)
   │  tap "Open Camera"
   ▼
Camera screen (live viewfinder, mission hint pill)
   │  tap shutter
   ▼
 "Leo is looking..." (recognition in flight)
   │
   ├─ match found ──▶ Reward screen (confetti + Leo praise)
   │                       │ mission not yet complete → "Find More" → back to Camera
   │                       │ mission complete → trophy earned → back to Home
   │
   └─ no match ─────▶ stay on Camera, gentle retry prompt from Leo (no penalty, no fail state)
```

A child can always back out to Home from any screen — no dead ends, no required exits through ads or upsells.

## 3. Folder Structure

```
task4-safari-explorer/
├── App.tsx                       # Entry point: store hydration + navigation mount
├── app.json                      # Expo config, camera permission strings
├── package.json
├── tsconfig.json
├── assets/
│   └── sounds/                   # shutter / success / trophy / roar clips (see §13)
└── src/
    ├── components/
    │   ├── BigButton.tsx         # 64dp+ touch target button w/ haptics
    │   ├── LeoBubble.tsx         # Animated mascot speech bubble (narrates every screen)
    │   └── MissionCard.tsx       # Mission list item with progress dots
    ├── hooks/
    │   └── useSafariSounds.ts    # Preloaded expo-av sound effect hook
    ├── navigation/
    │   └── RootNavigator.tsx     # Typed React Navigation stack
    ├── screens/
    │   ├── HomeScreen.tsx
    │   ├── MissionScreen.tsx
    │   ├── CameraScreen.tsx      # expo-camera + recognition flow
    │   ├── RewardScreen.tsx      # Confetti celebration
    │   └── TrophyCaseScreen.tsx
    ├── services/
    │   └── recognitionService.ts # Pluggable AI recognition interface (see §9)
    ├── state/
    │   ├── types.ts
    │   ├── missions.ts           # Today's mission config
    │   └── useSafariStore.ts     # Zustand store + AsyncStorage persistence
    └── theme/
        └── tokens.ts             # Shared design tokens (colors, spacing, type)
```

All 16 source files pass a TypeScript/JSX syntax check (`@babel/preset-typescript`) — see the bottom of this README for how to run the same check yourself.

## 4. Camera Integration

`CameraScreen.tsx` uses `expo-camera`'s `CameraView` + `useCameraPermissions`:
- Permission is requested with a child-friendly, Leo-voiced explanation rather than the raw OS dialog text.
- `takePictureAsync({ quality: 0.5 })` keeps capture fast on mid-range Android (full-resolution photos aren't needed for label matching, and smaller files mean faster recognition round-trips).
- A full-screen `ActivityIndicator` + "Leo is looking..." copy covers the recognition latency so the UI never feels frozen.

## 5. AI Recognition Logic

See `src/services/recognitionService.ts` for full inline documentation. Summary:

- The service is built behind a single `recognizeImage(uri): Promise<RecognitionResult>` interface, so the screen/component code never needs to change when the backend changes.
- **For this submission**, it runs a clearly-labelled **mock classifier** with simulated latency and confidence scores, so the entire flow (capture → recognize → match → reward → trophy) is demonstrable end-to-end without requiring a paid API key or backend deployment for a take-home assignment.
- **For production**, the file documents and stubs three real options: (1) Google Cloud Vision label detection via a backend proxy — recommended first step; (2) on-device TFLite (e.g. `react-native-fast-tflite`) for offline/instant feedback; (3) a hybrid of both. Swapping in option 1 is a ~20-line change isolated to this one file.
- Matching logic: each `Mission` defines `matchLabels` (e.g. `['flower','blossom','rose',...]`); a returned label is matched case-insensitively against the active mission's keywords, with a confidence threshold (`> 0.55`) before counting as a find.

## 6. State Management

`useSafariStore` (Zustand) holds the day's missions, per-mission progress, and the lifetime trophy collection:
- **Daily reset, lifetime trophies:** missions reset each calendar day (`todayKey()`), but the trophy case persists indefinitely — children build a growing collection across many days, which is the retention hook.
- **Fail-open persistence:** every write goes to `AsyncStorage` but the in-memory state updates first and storage errors are swallowed — a storage failure should never block gameplay.
- **`recordCapture()`** is the single source of truth for "did this complete a mission," returning whether a trophy was just earned so the Reward screen can branch its copy/confetti intensity.

## 7. Rewards, Animation & Sound

- **Progress dots** fill in on the Mission screen after every successful capture — visible, incremental proof of progress.
- **Confetti** (`react-native-confetti-cannon`) fires on every successful match, with a bigger burst (140 vs 60 particles) when a mission is fully completed.
- **Haptics** (`expo-haptics`) fire on every button press — a tactile cue layered on top of visual/audio feedback, which matters for the camera's physical "go touch the world" framing.
- **Sound** via `expo-av`, preloaded once per session (not reloaded per tap, for mid-range Android performance) — see `useSafariSounds.ts`.
- **Leo's speech bubble** animates with a small bounce on every new message, reinforcing that Leo is reacting to *this* moment, not displaying static text.

## 8. Installation Guide / Expo Setup

```bash
cd task4-safari-explorer
npm install
npx expo start
```
Then either:
- Press `i` / `a` in the terminal for iOS Simulator / Android Emulator, or
- Scan the QR code with the **Expo Go** app on a physical phone (camera missions are far more fun tested on a real device outdoors).

> Camera permission prompts will appear automatically on first "Open Camera" tap, using the strings configured in `app.json`.

## 9. Build APK Instructions (EAS)

```bash
npm install -g eas-cli
eas login
eas build:configure
eas build --platform android --profile preview
```
This produces a downloadable `.apk` link in the terminal/EAS dashboard — installable directly on any Android test device without going through the Play Store, ideal for sharing a reviewable build.

## 10. GitHub Setup

```bash
cd task4-safari-explorer
git init
git add .
git commit -m "Safari Explorer - Sprout Task 4"
git branch -M main
git remote add origin https://github.com/<your-username>/safari-explorer.git
git push -u origin main
```

## 11. Demo Video Script (≤2 minutes)

1. **(0:00–0:10)** "Hi, I'm building Safari Explorer for Sprout — Leo the Lion sends kids on real-world photo missions." Show Home screen, mission list.
2. **(0:10–0:25)** Tap "Find 2 flowers" mission → show Leo's bubble narrating, progress dots empty.
3. **(0:25–0:45)** Open camera, point at a real flower (plant/garden), tap shutter → show "Leo is looking..." → confetti + reward screen.
4. **(0:45–1:00)** Repeat for the second flower → trophy earned moment, bigger confetti burst.
5. **(1:00–1:20)** Show Trophy Case screen with the new trophy added to the collection.
6. **(1:20–1:45)** Quick voiceover over code: "Recognition is behind a pluggable service — swapping the mock for Cloud Vision is a single-file change," show `recognitionService.ts` briefly.
7. **(1:45–2:00)** Close on Home screen, mention offline persistence and the no-fail-state design philosophy.

## 12. Verifying the code yourself (no Expo install needed)

Every `.ts`/`.tsx` file in `src/` and `App.tsx` was syntax-validated with Babel's TypeScript + React presets before delivery:
```bash
npx @babel/cli --presets @babel/preset-typescript,@babel/preset-react src --out-dir /tmp/check
```

## 13. Recommended free sound sources for §7 assets
- [Pixabay Audio](https://pixabay.com/sound-effects/) — CC0, no attribution required
- [Mixkit Free Sound Effects](https://mixkit.co/free-sound-effects/) — free for commercial use
- [Freesound.org](https://freesound.org/) — filter by CC0 license

Search terms: "camera shutter click", "magic chime success", "kids cheer trophy", "friendly lion roar short".
