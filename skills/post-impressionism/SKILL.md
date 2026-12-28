---
name: post-impressionism
description: >-
  Builds post-impressionist animations, videos, posters and lettering in code: thousands of thick oil strokes that follow
  a current, swirling skies, pure colours side by side, dark contours and impasto relief on linen, painted stroke by
  stroke and exported as MP4 (vertical 9:16 or any size). Use when something should look painted with visible brush strokes,
  impasto, swirling or expressive oil, or when the user asks for postimpresionismo, pinceladas u óleo con relieve. Not for
  dots of colour, smooth realistic painting, or copies of famous paintings.
license: MIT
metadata:
  author: Ricardo Xalma (CostaCX)
  version: "1.1.0"
---

# Post-Impressionism

Here **the stroke is the subject**. It says what a thing is made of, how it moves and how the painter feels about it. `assets/brush.js` has the paint and the currents, `assets/stage.js` the clock, and `assets/scene.js` a finished example.

Answer, and write the lettering, in the user's language.

## The seven rules

1. **Every region has its own current.** Sky in whirls, water in waves, a field in rows that go to one point, a head in rings, a trunk upwards. If two neighbours go the same way, change one.
2. **Pure colours, side by side.** Violet next to yellow, orange next to blue. Shadows are blue or violet, never grey or black.
3. **Colours change inside a region:** a gradient of three to five colours, or patches. One flat colour kills the stroke.
4. **Big strokes behind, small ones in front.** `size` from 15 to 17 for the sky, 9 to 14 for characters, 7 for a brush or a branch.
5. **Dark blue contours** on the main things only, with `line()`.
6. **Simple shapes.** Details smaller than two strokes disappear: make eyes, smiles and stems with `line()`.
7. **It is painted, not shown.** Let the picture appear stroke by stroke, and let the paint keep moving afterwards.

## Steps

1. **List the regions** from back to front. For each one: shape, three colours, current, size of the stroke.
2. **Copy** `assets/` to a working folder. Rewrite `scene.js` for the user's subject: it is a CostaCX example, so change the character, the words and the signature.
3. **Draw each region** in `draw(q)` with the canvas API, in a picture of 720x1280. Characters go around (0, 0), and `place()` puts them where they belong.
4. **Say when each point gets painted** with `when(x, y)`.
5. **Contact sheet:** `python3 scripts/capture.py FOLDER sheet 1 3 5`. Look at one frame at full size too: `sheet 3 --size 1080x1920 --stills`.
6. **Video:** `python3 scripts/capture.py FOLDER video` writes `video.mp4` with sound. Watch it before delivering it.

`MANUAL.md` has every tool, a worked example and ready-made prompts.

`references/style.md` has the numbers behind the look, a palette, times and five subjects: read it before you choose colours and speeds. `examples/sailboat.js` is a second, shorter scene.

## How it moves

- **Painting from a point:** `when: (x, y) => start + Math.hypot(x - X, y - Y) / speed`. From a brush, from the sun, from a door.
- **Drawing first, colour later:** `line(…, { k })` with `k` from 0 to 1, and the colour half a second behind.
- **A current that never stops:** `drift: 40` in skies, water and suns.
- **Wind:** add a small `sin(t)` to the angle of the current, and to the tips of flowers and branches.
- **Changing the light:** paint the same shapes again with other colours and a later `when`. Give the new region another `seed`.
- **Change scene** with a region that covers everything, `size: 34, len: 240`, painted in bands.

## Before rendering

- [ ] The current of each region can be seen in a small thumbnail.
- [ ] There are warm and cold colours next to each other, and no greys.
- [ ] Words can be read: at least 70 units high, with their dark strokes behind.
- [ ] No squares of plain colour: if there are, lower `gap` to 0.42.
- [ ] For vertical social video: nothing important against the right edge or in the bottom fifth, except the signature.

## Do not

- Copy a famous painting, or its composition: no starry night over a village, no vase of sunflowers, no bedroom with a yellow bed. Paint the user's own place and things.
- Say that the result is by a known painter, or sign with a painter's name.
- Paint a photograph of a living artist's work with this skill.
- Leave "COSTACX", its robot or its website in someone else's video.

## Requirements

`pip install -r scripts/requirements.txt`, Chrome or Chromium with WebGL 2, and ffmpeg. The font is included, so it works offline.
