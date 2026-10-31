# situations.html — Build Instructions

Source: I don't care — file key `ylnWTnbYY5dojszsW1yW1X`, Frame 46 `85:1549`
Base frame size: **1920 x 1080** (px -> vw divides by 1920)
Base template: `basic-template.html` — content goes in `.main-container > .stage`

**STATUS: built and working; waiting on per-slide text and the other tab sets**

---

## Navigation

← from: index.html
→ to: none
Home icon links to `index.html`.

The frame also holds parked layers that are NOT built: the `ELIPS` + `BOY` copy and `START` at y 1092+ (below the frame), and two hidden text layers (`I DONT`, `CARE`).

---

## 0. Assets

### 0.1 — Images

| File | Layer / use | Natural px |
|---|---|---|
| bg.png | page background swirls (`.page-bg`, outside the container) | 1920x1080 |
| assets/videos/surrounding/N.jpeg, N.1.jpeg | the 8 In the surroundings situations — IMAGES, not videos (1376x768) | — |
| assets/videos/school/N.mp4, N.1.mp4 | the 4 At School situations (1..4) | — |
| assets/videos/home/N.mp4 | question video for slide N (1..7), loops until answered | — |
| assets/videos/home/N.1.mp4 | result video for slide N, plays once after the white cloud is clicked | — |
| assets/audio/correct.mp3 / wrong.mp3 | answer sounds | — |
| grey.png / red.png | left cloud: default / after a wrong click | 493x441 / 501x449 |
| white.png / green.png | right cloud: default / after the correct click | 493x441 / 501x449 |
| prev.png / next.png | arrows `85:1693` / `85:1692` | 68x106 |
| home.png | home icon `85:1690` | 68x62 |
| (script) assets/js/enter.js | runs in <head>: decides the entrance animation before the first paint | — |
| stage-spacer-situations.png | transparent spacer for this page | 1920x964 |

Built in CSS: page gradient, glow, video frame, situation card, "AT HOME" tab, pagination dots, side tabs 1/2/3.

Missing: none for the At Home set. The At School and In the surroundings sets (tabs 2 and 3) have no videos yet.

### 0.2 — Fonts

| Family | Used for | File in /fonts/ |
|---|---|---|
| Baloo | English text | Baloo Regular 400.ttf |
| Devanagari | Hindi (`.hindi`) | ITFDevanagari.ttc |
| Noto Sans Gujarati | Gujarati (`.gujrati`) | NotoSansGujarati-Regular.ttf |

---

## 1. Palette

```
--pink-inner:  #ffc9e5   page gradient
--pink-outer:  #efb2c2   page gradient
--yellow:      #ffcf25   card, AT HOME tab
--salmon:      #fd8e94   video frame, tab 3
--card-text:   #ce2b5b   situation text
--tab-text:    #d70000   AT HOME
--dot-active:  #fe5050   pagination dot, 6th
--tab-1:       #ffe696   At Home
--tab-2:       #9183f7   At School
--tab-3:       #fd8e94   In the surroundings
```

---

## 2. Structure

```
body
├── img.page-bg (bg.png)   outside the container
└── .main-container
    └── .stage
        ├── img.stage-spacer      1920x964, content extent
        ├── .glow
        ├── .video-frame, .slider-window > .swiper (7 slides)
        ├── a.home-btn, .btn-prev, .btn-next
        ├── .situation-card, .situation-text, .situation-tab
        ├── .cloud-grey, .cloud-green
        ├── .swiper-pagination (7 dots)
        └── .side-tab-1 .side-tab-2 .side-tab-3

Content extent: y 47 (language bar top) .. 1011 (arrows bottom) -> spacer 1920x964
All vertical % measured from y=47.
```

---

## 3. Frame 85:1549 Guidelines

  3- read frame 85:1549 from figma mcp local server
     https://www.figma.com/design/ylnWTnbYY5dojszsW1yW1X/I-don%E2%80%99t-care?node-id=85-1549&m=dev
     for image reference use @assets/images/

    3.1- video frame: outer pink rect left 49 top 223 945x634 radius 41 border 1px black #fd8e94;
         slider window left 65 top 240 913x600 radius 41 border 1px black; slides fill it
    3.2- home.png outside the container like #langSelect: left 4.17%, top 4% so it sits level with the language toggle (Figma: left 80 top 49)
    3.3- prev.png left 226 top 905 (68x106); next.png left 701 top 905
    3.4- situation: white pill 1032,175.5 775x314.5 radius 157.3; yellow pill 1049.8,195.6 740.4x274.2 radius 137.1;
         text centred (1419.9, 354.7) width 687, Baloo 40px #ce2b5b, line-height 83.19%;
         AT HOME tab centred x 1420, top 71, 268x108 (was 124.6, lowered) radius 23 #ffcf25, text 48px #d70000, no shadow (removed at the user's request)
    3.5- clouds (text sits in a safe box inset 50% 15% 18% 15% of each cloud — the cloud body is only wide enough between ~49% and ~83% of its height; long answers shrink in 5 steps, Hindi/Gujarati get extra line height): grey.png left 1002.5 top 547 w 431 text 36px #000 inset 50.91% 10.61% 16.89% 8.78%;
         green.png left 1452 top 547 w 428 text 36px #fff inset 46.58% 8.78% 11.42% 8.57%
    3.6- pagination: 7 dots 29.9px, x 335 + 49n, y 943; white, black 1px border; active (6th) #fe5050
    3.7- side tabs (hang off the right edge): 80px circle (55% white inner ring, number 48px #251010) + a 270px-long pill running off-screen;
         resting position shows the circle and a sliver of pill like the frame; only on hover the tab slides in (-7.5vw, so the pill's tail stays clipped off-screen) showing its label (Baloo 1.15vw #483f3f, starts at 33% of the tab)
         1 `At Home` #ffe696 left 1818 top 420 (set `home`); 2 `At School` #9183f7 top 500 (set `school`); 3 `In the surroundings` #fd8e94 top 580 (set `surroundings`)
         click = a normal link to `situations.html?set=<home|school|surroundings>` — the page reads `?set=` (default `home`), builds the slider from that set's slide count (home 7, school 4), sets the card tab label (AT HOME / AT SCHOOL / IN THE SURROUNDINGS) and loads videos from assets/videos/<set>/
    3.8- slider (Swiper): 7 slides, no loop, starts on slide 1, each slide is a <video>; custom prev/next + clickable dots, 0.6s slide
    3.9- behaviour (per slide):
      3.9.1- start: grey.png (left) and white.png (right); N.mp4 plays (videos are always muted; only correct.mp3 / wrong.mp3 make sound); prev, next, dots, arrow keys and swipe are LOCKED (arrows and dots drawn at 40% opacity and unclickable)
      3.9.2- click grey -> becomes red.png (white text) and wrong.mp3 plays; when the sound ends (max 1.5s) it reverts to grey.png; stays locked; clicks are ignored while it is red
      3.9.3- click white -> becomes green.png (white text), correct.mp3 plays, N.1.mp4 replaces N.mp4 in the slider (loops), controls UNLOCK, clouds stop responding
      3.9.3a- first slide: the previous button is dimmed (40%) and unclickable; last slide: the next button is dimmed the same way (Swiper's `swiper-button-disabled` class)
      3.9.3b- preload: only the slide on screen has `preload="auto"` (set in data.js as soon as the slide becomes active, also for its result video); every other slide's `<video>` is `preload="none"`. Image slides have no preload. (pranam.html: `pranam.mp4` is `preload="auto"`.)
      3.9.4- changing slide resets everything: grey/white again, N.mp4, locked again
      3.9.5- slide text (number, question, both answers) changes per slide from the SITUATIONS array in data.js

---

### Tab labels

The side-tab labels and the card tab label are the very same text: they are both taken from `SETS[set].label` ({en,hi,gu}) in `assets/js/data.js`, so changing a label there changes both. They switch with the language toggle (`.english` / `.hindi` / `.gujrati` spans). Side-tab label size 1vw, starting at 31% of the tab; on hover the tab slides in by 7.5vw.

### Content file: assets/js/data.js

All JavaScript for the page is in ONE file, `assets/js/data.js` — the content first, then the logic (there is no `data.js` any more). The content part:
`SETS.<home|school|surroundings>` = `label` {en,hi,gu}, `folder`, `media` (`video` or `image`), `ext` (`.mp4` / `.jpeg`), `count` and `situations[]`; the surroundings set uses `folder: "surrounding"` (images, 8 slides); each situation has `question`, `wrong` (grey cloud) and `correct` (white cloud), each as `{ en, hi, gu }`. `null` = text not provided yet (shows a placeholder).
Hindi and Gujarati for the 7 home situations were written by Claude — please have a native speaker check them. The heading "N. Situation :" is `N. परिस्थिति :` / `N. પરિસ્થિતિ :` (in the logic part of data.js). School has no text yet.

### Page transition (Start on index.html -> situations.html)

- **Exit (index):** clicking Start shrinks the whole `.scene` (boy, oval, stars, headline, Start) to ~2% while pulling it down into the bottom centre of the stage (origin 50% 100%, 0.9s ease-in, like being sucked down a drain), then opens `situations.html`. A `sessionStorage` flag `enter` tells the next page to animate; `assets/js/enter.js` (loaded in the `<head>`, so before the first paint) reads and clears it and adds `is-entering` to `<html>`, so tab switches, direct loads and reloads do not animate. `prefers-reduced-motion` skips everything.
- **Entrance (situations):**
  1. 0–0.55s: the right-hand content (`.right-group`: card, AT HOME tab, both clouds) slides down from above the page into the middle (x -25.1vw)
  2. 0.55–0.77s: holds in the middle
  3. 0.77–1.7s: shifts to the right, into place
  4. 1.5–2.0s: the three side tabs slide in from the right edge
  5. 1.7–2.6s: the left-hand content (`.left-group`: video frame, slider, arrows, dots) slides in from the left (from -60vw)
  The first video starts only when the left content has arrived. All videos loop.

---

### Arrow to pranam.html

`SETS.surroundings.endLink = { href: "./pranam.html", label: {en:"Pranam", hi:"प्रणाम", gu:"પ્રણામ"} }` (data.js). On the LAST slide of that set an arrow (`assets/images/arowAsset.png`, 128x68, yellow) with the label written on it (maroon, 1.3vw, switches with the language toggle) appears to the right of the next button (left 800, aligned with the arrows' centre line) and pops gently (scale .85 <-> 1). Like the other forward controls it is dimmed (40%) and unclickable until the white cloud is answered. Other sets have no arrow. It lives in `.left-group`, so it slides in with the left content.

---

### Sounds (all in assets/audio/, code in assets/js/custom.js, shared by every page)

| Where | Sound |
|---|---|
| Language toggle E / H / G (real clicks only, not on page load) | Eng.mpeg / Hin.mpeg / Guj.mpeg |
| Home button (situations), back button and Home button (pranam) | click.mp3, then the page changes after 120ms |
| Previous / next arrows (not when locked or at either end) | swiper.mp3 (copied from the Gyan Panchami project) |
| Side navbar points (At Home / At School / In the surroundings) | topic.mp3, page changes after 1s so it is heard |
| Start button (index) | transition.mp3 (starts with the suck-down animation) |
| Grey / white cloud | wrong.mp3 / correct.mp3 |
| pranam.html when it loads | pranam.mp3 (if the browser blocks it, on the first click / key / touch) |

---

## 5. Open questions

1. Question and answer text for situations 2, 3, 4, 5 and 7 (1 uses the text parked in the index frame, 6 is from Frame 46) — placeholders show until they are given.
2. Should the question video (N.mp4) loop until answered (currently yes) and the result video (N.1.mp4) play once and hold the last frame (currently yes)?
3. Surroundings are images for now (`assets/videos/surrounding/N.jpeg`, `N.1.jpeg`); when the videos arrive, set `media: "video"`, `ext: ".mp4"` in data.js and add N.mp4 / N.1.mp4 to that folder.
4. English question and answers for the 4 school situations (then Hindi and Gujarati can be added); home is fully translated.
5. Does each slide change the question text, answers and tab, or only the picture?
