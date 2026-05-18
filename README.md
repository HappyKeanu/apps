# Visual Virality

Mobile-first Southern Vietnamese learning app scaffold.

## Getting started

1. Install dependencies:
   ```bash
   npm install
   ```
2. Run the app:
   ```bash
   npm run start
   ```
3. Open on Android emulator or device:
   ```bash
   npm run android
   ```

## Project structure

- `app/` — Expo Router screen routes
- `src/` — app logic, models, content, and services
- `assets/` — audio, images, icons, fonts
- `scripts/` — content validation and import helpers
- `docs/` — product docs and roadmap

## Notes

- Southern Vietnamese is the MVP accent.
- Northern accent is included as a placeholder.
- Content is stored in `src/content` and separated from UI code.
- Use `eas.json` for Android APK and AAB builds.
