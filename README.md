# ZOGARA AI STUDIO — Mobile Edition v0.3.0

Phone-first installable PWA designed to be managed from Android.

## New in v0.3.0 — free AI generation handoff
- Free community model launchers for LTX Video on Hugging Face and Wan 2.2 through NiftyVid.
- Text-to-video and image-to-video generation are opened in their own hosted demo pages.
- Copy-prompt helper for moving a prompt into the hosted model.
- Import downloaded MP4/WebM clips back into ZOGARA for local playback preview.
- Settings now explain the free community model choices.

## What works in this free edition
- Responsive mobile dashboard and PWA shell.
- Text-to-video, image-to-video, music-video, lyric-video, loop and editor project workflows.
- Upload image, music and generated video from the phone.
- Save project metadata locally in the browser.
- Create a basic animated WebM preview locally, optionally with uploaded audio, on supported browsers.
- Preview an imported AI-generated video locally.

## Important limitations
- AI generation runs on third-party community demo pages, not inside ZOGARA's own backend yet. You generate there, download the result, then import it back into ZOGARA.
- Free shared GPU demos can have queues, cold starts, rate limits, downtime or changed access. There is no unlimited-free guarantee.
- Images uploaded to a community generator are sent to that third-party service. Do not upload sensitive or private media.
- The local animated preview is a motion graphic, not AI-generated footage.
- Imported videos are previewed locally; this version does not yet create a full multitrack edit or persist large video files across devices.

## Free phone-only publishing
1. Create/sign into GitHub from your phone browser.
2. Create a repository.
3. Upload the contents of `public/` to the repository root.
4. Open repository Settings → Pages → Deploy from a branch → `main` → `/ (root)`.
5. Open the published HTTPS URL in Chrome on Android and choose ⋮ → Add to Home screen.

## Privacy
Project metadata is stored in browser localStorage. Uploaded media is not sent to ZOGARA's server in the static PWA. Media is only sent to a third-party service if you manually upload it there. Clearing browser site data can remove saved project metadata.
