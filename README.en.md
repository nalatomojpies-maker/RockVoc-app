# 🎸 RockVoc – vocal studio

[Polski](README.md) | **English**

A free recording studio in your browser, made for people with no studio experience.
Record vocals over a backing track, fix them, add effects and save the finished song, e.g. as MP3.
No installation and no account needed.

## Features

After launch you choose a mode: **Studio** (all the tools) or **Kids mode**.

### Kids mode 🧸

- Big, colorful buttons, a 3-2-1 countdown and one red **Record** button.
- Three color styles: 🌈 Colorful, 👧 Girl (pink) and 👦 Boy (blue).
- **22 funny voices:** e.g. Robot, Chipmunk, Mouse, Monster, Dinosaur, Giant, Alien, Ghost, Underwater, Choir, Cave, Space, Rock star, Old radio, Wobble, Frog, Parrot and Backwards (played in reverse). The voice changes only the singing, not the song, and can be changed after recording, too. The **Voice strength** slider (0–100%) sets how much the voice changes.
- **3-2-1 countdown** switched with the ⏱️ button next to the microphone (on by default; untick it to start recording right away).
- **Backing track – recorded or from a file:**
  - record your own backing track with the microphone (e.g. guitar, piano, beatbox), then sing over it;
  - from a file (MP3, WAV…): the backing track starts together with the recording and is saved cleanly.
- **Big “Backing” and “Voice” sliders** next to the record button – separate volume for the backing track and the voice in the recording, which you can also change while listening.
- **My recordings:** playback with pause (▶ / ❚❚ – resumes where you paused), a seek bar, download as MP3 and delete.
- Works on phones too: the colors sit next to the app name, followed by the backing track, recording, funny voices and my recordings. The ⛶ button switches to full screen (in kids mode and in the studio; not available in Safari on iPhone).
- Its own simple tutorial (backing track, recording, countdown, volume, voices, recordings, plus full screen and installing for parents). Leaving to the studio requires holding a button for 3 seconds, so kids don't exit by accident.
- **Free and for home use:** RockVoc costs nothing (MIT license). Recordings with other people's songs are for home use only – don't publish them online without the song authors' permission.

### Studio

- **Recording:** microphone selection, level meter with a clipping warning, headphone monitoring, 4-3-2-1 count-in, metronome, punch-in fixes in the middle of a take.
- **Multiple tracks:** each with volume, pan, mute and solo. Move clips in time with the mouse.
- **Effects with ready-made sounds** (“Natural vocal”, “Radio”, “Concert hall”, “Echo” and more): rumble filter, EQ (bass, mid, treble), compression, reverb, echo, plus an **Effect strength** slider (0–200%) that makes the whole effect stronger or weaker at once.
- **Editing:** trim, delete and silence parts, gradual fade-in and fade-out, normalize, remove noise in the gaps, copy / cut / paste, undo / redo.
- **Import:** MP3, WAV, OGG, FLAC, M4A, WebM (also by dragging a file onto the window).
- **Export:** MP3, WAV (16/24/32-bit), M4A / WebM. Save the whole mix, a single track or just the selected part.
- **Projects:** save and open `.wokal` files to continue working later.
- **10 color themes:** dark (Night, Rock, Ocean, Emerald, Sunset) and light (Light, Sand, Sky, Lavender, Mint). Sand is the default, and your choice is remembered in the browser.
- **Tutorial:** a short guided tour on first launch (including full screen and installing as an app). You can start it again from the Help window.
- **Two languages:** Polish and English, with a PL / EN switch in the top bar.

## How to run

1. Open `index.html` in **Chrome**, **Edge** or **Firefox**.
2. Allow microphone access when the browser asks.
3. On first launch the tutorial shows you where everything is. Detailed instructions are in the **Help** window (the question-mark icon).

> Headphones are recommended. Without them the backing track gets recorded together with your voice.

## Full screen and installing as an app

- **Full screen:** <kbd>F11</kbd> on a computer, the ⛶ button in the top bar on a phone (Safari on iPhone doesn't support full screen for web pages).
- **Windows** (Chrome or Edge): the **Install** button in the top bar or the install icon in the address bar. RockVoc then opens in its own window and appears in the Start menu.
- **Android** (Chrome): the **Install** button or the ⋮ menu → **Install app** / **Add to Home screen**.
- **iPhone and iPad** (Safari): **Share → Add to Home Screen** adds a shortcut.
- Installing works from an `https://` page (e.g. GitHub Pages), not from a file opened from disk. The installed app always loads the latest version and opens the last saved one when you're offline.

## Privacy

The app runs entirely in your browser. Recordings are **never uploaded** to any server.
Only the first MP3 export makes the browser download an MP3 encoder from `cdnjs.cloudflare.com`.

## Publishing online

The browser allows microphone access **only on `https://` pages**.
The free hosts below provide https automatically.

### GitHub Pages

1. Create an account on [github.com](https://github.com) and a new **public** repository.
2. Click **Add file → Upload files** and upload all files from this folder.
3. Go to **Settings → Pages**. Under *Build and deployment* choose **Deploy from a branch**, branch `main`, folder `/ (root)`, then **Save**.
4. After 1–2 minutes the site is available at `https://YOUR-NAME.github.io/REPOSITORY-NAME/`.

Official RockVoc version: **https://nalatomojpies-maker.github.io/RockVoc-app/**
Project website: **https://nalatomojpies-maker.github.io/RockVoc-web/**

### Netlify (fastest, no Git)

1. Go to [app.netlify.com/drop](https://app.netlify.com/drop) and sign in.
2. Drag the whole app folder onto the page.
3. Done. Netlify gives you an `https://…netlify.app` address, which you can change in the settings.

## License

RockVoc code: © 2026 Bartek, [MIT](LICENSE) license.
You may freely use, modify and distribute it, including commercially, as long as you keep the author notice and the license text.

Third-party software (the **lamejs** MP3 encoder, LGPL-3.0) is described in [THIRD-PARTY-NOTICES.md](THIRD-PARTY-NOTICES.md).
