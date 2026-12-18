# Munch Rush: AR face game

**Created by Rahul Nanda** · Powered by [Nearbuystore.in](https://nearbuystore.in)

© 2026 Rahul Nanda. All rights reserved. See [LICENSE](LICENSE).

Food falls from the top of the screen. Open your mouth on camera to catch it, and keep your mouth shut when a bomb goes past.

- Treats give 10 or 15 points. The gold star gives 50 points. Every 5 catches in a row raise the multiplier, up to x5.
- Each bomb you catch costs one of your 3 hearts.
- The hunger bar drains over time and refills when you eat. If it runs empty, the game ends.
- Touch mode works without a camera: drag to move the mouth and hold your finger down to open it.

Face tracking uses Google MediaPipe Face Landmarker. It runs entirely on the phone, so no video leaves the device.

## Files

| File | What it is |
|---|---|
| `index.html` | The whole game |
| `manifest.json` | App name, icons, fullscreen and portrait settings |
| `sw.js` | Caches the game so it opens fast |
| `icons/` | App icons (192, 512 and maskable 512) |

## 1. Test it on your phone (10 minutes)

The camera only works over **https**, so the game has to be hosted online.

1. Create a free account at https://github.com, then create a new public repository called `munch-rush`.
2. Upload every file in this folder, including the `icons` folder.
3. Go to **Settings → Pages**, set the source to the `main` branch, and save.
4. After a minute, open `https://YOUR-NAME.github.io/munch-rush/` on your Android phone in Chrome. Allow the camera and play.

Netlify Drop (https://app.netlify.com/drop) also works. Drag the folder onto the page and you get an https link.

## 2. Turn it into a Play Store app

1. Go to https://www.pwabuilder.com and paste your game's https link.
2. Choose **Package for stores → Android → Generate**. You'll get a zip containing:
   - an `.aab` file, which you upload to the Play Store
   - a signing key, which you **must keep safe** because you need it for every future update
   - an `assetlinks.json` file
3. Upload `assetlinks.json` to your site at `/.well-known/assetlinks.json`. This file hides the browser address bar so the game looks like a native app. On GitHub Pages, add an empty file named `.nojekyll` to the repository so the `.well-known` folder gets published.

## 3. Publish on Google Play

1. Sign up for a Google Play Console account at https://play.google.com/console. There is a one-time $25 fee.
2. Create an app, fill in the store listing (screenshots, description, icon), complete the content rating, and add a privacy policy. The privacy policy should say that the camera is used only on the device for face tracking and that nothing is recorded or uploaded.
3. **New personal accounts must run a closed test first.** You need at least 12 testers who stay opted in for 14 days in a row, and only then can you apply for production access. Organization accounts don't have this requirement.
4. Upload the `.aab` file to the closed testing track, then promote it to production once you're approved.

## Ideas for the next version

- Load the face model from the app's own files instead of Google's servers, so it starts faster and works offline.
- Add hats or face paint that follow the face, plus power-ups such as a slow-motion clock or a magnet.
- Add a global leaderboard and a "share my score" screenshot.
