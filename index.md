# index.html — Build Instructions

Source: I don't care — file key `ylnWTnbYY5dojszsW1yW1X`
Base frame size: **1920 x 1080** (px -> vw divides by 1920)
Base template: `basic-template.html` — content goes in `.main-container > .stage`

**STATUS: built** (Frame 4 `3:591` and Frame 5 `3:781` are ONE page in two states)

---

## Navigation

← from: none
→ to: situations.html (the Start button links there).
The `situation` frame and the two clouds in Frame 5 are parked off-canvas (y -1266 / -623) — not built, see Open questions.

State toggle: `body.is-shrug`. Default = Frame 4 (intro). **Hovering the boy** (`.boy-hover-zone`) adds it = Frame 5; mouse leave removes it.
Start button is a link to `situations.html`. There is no back button.

---

## 0. Assets

### 0.1 — Images

| File | Layer / use | Natural px |
|---|---|---|
| bg.png | orange swirls, full frame | 1920x1080 |
| body.png | hoodie, identical in both states (left 660.8, top 629.3) | 578x452 |
| face.png | the head, both states (left 751.5, top 248.8); tilts 5.3deg clockwise on hover | 410x465 |
| lefthand.png / right.png | intro clapping hands (3:662 / 3:644) | 303x346 / 406x429 |
| lefthover.png / righthover.png | shrug hands (3:852 / 3:834) | 361x321 / 418x392 |
| Idont.png / care.png | headline words (3:870 / 3:872) | 534x249 / 406x228 |
| idonthi.png / carehi.png | Hindi headline (centred where the English words sit) | 365x322 / 500x322 |
| idontgj.png / caregj.png | Gujarati headline | 362x278 / 400x292 |
| background.png, stage-spacer.png | transparent shell images | 1920x1080 |

Not used: home.png (not in either frame).
Built in CSS, no image: pink radial gradient, glow, white+yellow ellipse, Start button (157x68, #ffcf25, 1px black border, radius 34px, Lalezar 40px #fe5050).
| star.png | 7 stars, scaled per state | 40x40 |

### 0.2 — Fonts

| Family | Used for | File in /fonts/ |
|---|---|---|
| Baloo | English text, Start label | Baloo Regular 400.ttf |
| Devanagari (ITFDevanagari) | Hindi text (`.hindi`) | ITFDevanagari.ttc |
| Noto Sans Gujarati | Gujarati text (`.gujrati`) | NotoSansGujarati-Regular.ttf |

---

## 1. Palette

```
--pink-inner:  #ffc9e5   page radial gradient, stop 33.65%
--pink-outer:  #efb2c2   page radial gradient, stop 76.44%
--yellow:      #ffcf25   ellipse fill
--ink:         #232230   ellipse hairline
--white:       #ffffff   ellipse ring, stars
```

---

## 2. Structure

```
.main-container
└── .stage
    ├── img.stage-spacer       1920x1080 (content extent)
    ├── .glow
    ├── .ellipse-ring > .ellipse-fill
    ├── img.headline-idont, img.headline-care
    ├── img.boy-face                              (tilts on hover)
    ├── img.boy-body                              (never changes)
    ├── img.hand-right-clap, img.hand-left-clap     intro
    ├── img.hand-right-shrug, img.hand-left-shrug   shrug
    ├── img.start-btn
```

Content extent: y 26..987 (y 26 was the back button top, now removed; topmost art is a star at y 49.7) .. Start shadow bottom -> spacer 1920x961.
All vertical % measured from y=26. Swirls (bg.png) are the page background (.page-bg, object-fit cover); the boy is cut at y=987 by the stage.

---

## 3. Frame 3:591 — intro

    3.1- ellipse centre (944.4, 505.4), same ring scaled 0.784 (ring thickness scales with it), rotate -3.97deg
    3.2- stars (star.png) (x,y,size): 136.1,593.5,71.6 / 1674.8,424.2,71.6 / 570.0,85.0,71.6 / 119.5,544.9,38.6 / 1648.6,347.7,38.6 / 1407.2,756.4,38.6 / 691.0,99.1,38.6
    3.3- face.png 751.5,248.8; body.png 660.8,629.3; right.png 858.9,600.0; lefthand.png 657.9,592.0 (the intro hoodie sat 11.1px right of the shrug one in Figma; the intro head and clap hands are shifted -11.1px so the shared body fits both)
    3.4- headline words collapsed behind the face (797,449 / 1100,388), opacity 0
    3.5- Start button (CSS) centred: left 50% + translateX(-50%), top y 917 — click -> situations.html; hover on boy -> Frame 3:781

## 4. Frame 3:781 — shrug

    4.1- ellipse centre (944.3, 505.0), white axes 1720.6x818.2 (true axes solved from the rotated bbox), yellow inset 1.8vw on every side, rotate -4.66deg
    4.2- stars (star.png): 51.8,633.1,82.2 / 1817.1,438.9,82.2 / 549.6,49.7,82.2 / 32.7,577.3,44.3 / 1787.1,351.1,44.3 / 1510,820,44.3 / 688.4,65.9,44.3
    4.3- face.png tilts 5.3deg; body.png unchanged; righthover.png 1069.9,572; lefthover.png 442,630.8
    4.4- Idont.png 167.7,411.5 w533.5; care.png 1197.8,289.6 w405.1
    4.4a- Hindi / Gujarati headline images (`.hindi` / `.gujrati`, shown by the language switch) are centred on the English words' centres, natural size (Hindi tweaks: idonthi.png pushed right +2% to 15.12%; carehi.png reduced to 21% wide, same centre, so it clears the head), and collapse/grow the same way
    4.5- no back button (removed at the user's request)
    4.6- language bar always visible (both states)
    4.6a- hands wipe like windscreen wipers: each shrug hand starts in the intro pose (pure rotation, no sideways slide: left rotate +85deg about 81.3% 79.3% of lefthover.png; right rotate -94deg about 29% 81.4% of righthover.png — the pivots are the single points that carry the intro pose onto the shrug pose) and swings to 0 in 0.8s. Hard cut between clap and shrug image (no fade).
    4.6b- head: the same face.png tilts 5.3deg clockwise about its neck (origin 49.6% 100%) on hover, 0.8s
    4.6c- Start button rises 4vw (translateY) while the boy is hovered, same 0.8s transition
    4.6d- the Start button counts as part of the hover area (no flicker when the pointer moves from the boy onto the button)
    4.7- transition 0.8s cubic-bezier(0.4,0,0.2,1) on left/top/width/transform/opacity

Both: glow = white 24% ellipse 1550x1090 at (146,2), blur 59.8px (3.11vw).
Page gradient: radial, centre (50%, 23.6vw), radii 72.2vw x 40.67vw.

---

## 5. Open questions

1. Parked off-canvas in Frame 5: `situation` card ("1. Situation : Question : If you are watching TV and someone knocks at the door, what would you do ?", AT HOME) and white/gray clouds ("I understand…", "I don't need to bother opening the door. Mom will do it"). Build them? Where do they appear?
2. Lalezar and Baloo font files, plus Hindi/Gujarati for Start and the situation texts.
3. Frame 5's language bar is red-outlined; the template's `#langSelect` is blue and marked never-touch. Left as the template.
