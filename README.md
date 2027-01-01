# ZOGARA AI STUDIO — Mobile Edition v0.2.0

A phone-first installable web app/PWA starter. It is designed to be managed entirely from an Android phone.

## What works in this free edition
- Responsive mobile dashboard with bottom navigation.
- Text-to-video, image-to-video, music-video, lyric-video, loop and editor project workflows.
- Upload image and audio files from the phone for preview/context.
- Save project metadata locally in the browser.
- Create and download a basic animated WebM preview locally in supported mobile browsers; optionally include an uploaded audio track.
- Offline app shell after first visit (PWA service worker).

## What is not AI-generated yet
The local animated preview is a designed motion graphic, not an AI-generated video model output. Real text-to-video and image-to-video inference requires a model running on hardware or a third-party hosted inference service. Free hosted services are quota-limited and may change; this version does not call paid APIs or claim unlimited generation.

## Phone-only publishing (free hosting)
You can publish the static PWA using GitHub Pages from your phone:
1. Create/sign into a GitHub account in your phone browser.
2. Create a public repository named `zogara-ai-studio` (or any name).
3. Upload the contents of this folder to the repository root using GitHub's web upload interface. Upload `index.html`, `styles.css`, `app.js`, `manifest.webmanifest`, `sw.js`, and the other project files. The `public` folder should be the site root for Pages; easiest is to upload the contents of `public/` to the repository root.
4. Open repository **Settings → Pages** and choose **Deploy from a branch**, branch `main`, folder `/ (root)`, then Save.
5. After deployment, open the Pages URL in Chrome on Android, use the three-dot menu → **Add to Home screen** (or **Install app** if shown).

For GitHub Pages, upload the contents of `public/` to the repository root. The PWA is static and does not require Node.js or a backend for its local features. Provider settings are informational in this edition.

## Privacy
Project metadata is stored in browser localStorage on the device. Uploaded media is not uploaded to a server by the static edition. Clearing browser site data can remove saved project metadata. Do not publish private media or personal information in a public GitHub repository.

## Local server alternative
The original Node server is retained for later development, but the phone-only static PWA does not require it.
