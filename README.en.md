# 🎸 RockVoc – vocal studio

[Polski](README.md) | **English**

A free recording studio in your browser, made for people with no studio experience.
Record vocals over a backing track, fix them, add effects and save the finished song, e.g. as MP3.
No installation and no account needed.

## Features

- **Recording:** microphone selection, level meter with a clipping warning, headphone monitoring, 4-3-2-1 count-in, metronome, punch-in fixes in the middle of a take.
- **Multiple tracks:** each with volume, pan, mute and solo. Move clips in time with the mouse.
- **Effects with ready-made sounds** (“Natural vocal”, “Radio”, “Concert hall”, “Echo” and more): rumble filter, EQ (bass, mid, treble), compression, reverb, echo.
- **Editing:** trim, delete and silence parts, gradual fade-in and fade-out, normalize, remove noise in the gaps, copy / cut / paste, undo / redo.
- **Import:** MP3, WAV, OGG, FLAC, M4A, WebM (also by dragging a file onto the window).
- **Export:** MP3, WAV (16/24/32-bit), M4A / WebM. Save the whole mix, a single track or just the selected part.
- **Projects:** save and open `.wokal` files to continue working later.
- **10 color themes:** dark (Night, Rock, Ocean, Emerald, Sunset) and light (Light, Sand, Sky, Lavender, Mint). Your choice is remembered in the browser.
- **Tutorial:** a short guided tour on first launch. You can start it again from the Help window.
- **Two languages:** Polish and English, with a PL / EN switch in the top bar.

## How to run

1. Open `index.html` in **Chrome**, **Edge** or **Firefox**.
2. Allow microphone access when the browser asks.
3. On first launch the tutorial shows you where everything is. Detailed instructions are in the **Help** window (the question-mark icon).

> Headphones are recommended. Without them the backing track gets recorded together with your voice.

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

Official RockVoc version: **https://nalatomojpies-maker.github.io/RockVoc/** (once GitHub Pages is enabled in the repository).

### Netlify (fastest, no Git)

1. Go to [app.netlify.com/drop](https://app.netlify.com/drop) and sign in.
2. Drag the whole app folder onto the page.
3. Done. Netlify gives you an `https://…netlify.app` address, which you can change in the settings.

## License

RockVoc code: © 2026 Bartek, [MIT](LICENSE) license.
You may freely use, modify and distribute it, including commercially, as long as you keep the author notice and the license text.

Third-party software (the **lamejs** MP3 encoder, LGPL-3.0) is described in [THIRD-PARTY-NOTICES.md](THIRD-PARTY-NOTICES.md).
