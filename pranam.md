# pranam.html — Build Instructions

Source: the Gyan Panchami pranam page (`projects/gyanpanchami/pranam.html` + `assets/css/pranam.css`), rebuilt on this project's shell.
Base template: `basic-template.html` shell (`.main-container > .stage`), global language toggle `#langSelect`.

**STATUS: built**

## Navigation

← from: `situations.html?set=surroundings` — the arrow on the last slide of the surroundings set
→ to: `index.html` (the Home button on the card)
The round back button (top left, level with the language toggle) returns to `situations.html?set=surroundings`.

## 0. Assets

| File | Use |
|---|---|
| assets/images/bg.png | page background (`.page-bg`, outside the container) |
| assets/images/pranam-img.png | the framed orange card |
| assets/images/pranam-bg-1.png | white studio backdrop inside the round video window |
| assets/images/home-btn-1.png | the Home button |
| assets/images/back.png | back button |
| assets/images/stage-spacer.png | transparent spacer sizing `.stage` |
| assets/videos/pranam.mp4 | the namaste video (muted, looping, autoplay) |
| assets/audio/pranam.mp3 | plays once on arrival; if the browser blocks it, on the first click / key / touch |

Fonts: Baloo (English), ITFDevanagari (Hindi), Noto Sans Gujarati (Gujarati). The Gyan Panchami page used Berkshire Swash for the English title; that font is not in this project, so Baloo is used.

## 1. Structure

```
body
├── img.page-bg (bg.png)
├── a.back-btn            level with #langSelect (top 4%)
└── .main-container       align-content: center
    └── .stage
        ├── img.stage-spacer
        └── .pranam-container   45vw, centred
            ├── .pranam-img      85% wide card image
            │   ├── .pranam-video   28vw circle, masked video
            │   ├── .pranam-title   Pranam / प्रणाम / પ્રણામ
            │   └── img
            └── a.home-btn-1     15vw, grows to 1.15 on hover, label Home / होम / ઘર
```

Differences from the Gyan Panchami CSS, to follow this project's rules: no fixed heights (the video circle uses `aspect-ratio: 1`, the video `aspect-ratio: 1.0843`), no inline script (sound is in `assets/js/pranam.js`), pink gradient + `bg.png` background instead of `background.jpg`.
