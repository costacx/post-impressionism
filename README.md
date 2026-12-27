# Post-Impressionism

**A post-impressionist animation skill for AI agents.** Pictures made of thousands of thick brush strokes that follow a current: swirling skies, pure colours side by side, dark blue contours and paint with real relief on linen. All in code: no image generator, no style-transfer filter and no footage.

<p align="center"><img src="media/demo.webp" width="300" alt="On bare linen, a robot with a straw hat paints a swirling sky, a lavender field and flowers, and then paints a sunset over them"></p>

<p align="center"><a href="media/demo.mp4">Watch the full video with sound</a></p>

<p align="center"><img src="media/storyboard.jpg" width="800" alt="Ten frames of the example video"></p>

The storyboard reads from left to right, top row first. A robot is drawn and painted on bare linen, and then it paints its own world: the sky, the hills, a field of lavender and the flowers. In the second row it dips the brush in orange, changes its mind and paints a sunset on top. Wide teal strokes cover everything, and the signature is painted over them.

## Install

```bash
npx skills add costacx/post-impressionism
```

Or copy `skills/post-impressionism/` into your agent's skills folder. In the Claude app, zip that folder and upload it as a skill.

## Ask for it

> Use the post-impressionism skill. Vertical 8-second video: a sailing boat enters a bright sea under a swirling sky. Everything is painted from the sun outwards, on bare linen. Title "SAIL AWAY".

> Use the post-impressionism skill. Paint my restaurant's table by the sea at sunset: bread, lemons and a blue jug, with thick strokes that go around each thing. End with the name of the place. 6 seconds, 1080x1920.

More prompts, and a step-by-step guide, in the [mini manual](skills/post-impressionism/MANUAL.md).

## What it does

- **Strokes that follow a current:** whirls, waves, rings, rows of a field, or any formula.
- **Thick paint,** with bristle marks, dry ends and light on the ridges.
- **Broken colour:** each stroke is a little different from the one next to it.
- **Pictures that get painted** in front of you, from wherever you want, on bare linen.
- **Painting over:** a new coat can cover the old one, stroke by stroke.
- **A sky that keeps turning,** and strokes that travel with the object they belong to.
- **Contours, flowers and lettering** made of strokes too.
- **MP4 export** in any size, with simple synthesised sounds.

## Frames

| | | |
|---|---|---|
| ![The robot painting the sky on bare linen](media/frame-1.jpg) | ![The sunset painted over the field](media/frame-2.jpg) | ![The signature](media/frame-3.jpg) |

## Try it without an agent

You need Python, Chrome and ffmpeg.

```bash
pip install -r skills/post-impressionism/scripts/requirements.txt
python3 skills/post-impressionism/scripts/capture.py skills/post-impressionism/assets sheet   # contact sheet
python3 skills/post-impressionism/scripts/capture.py skills/post-impressionism/assets video   # 1080x1920 MP4
```

To play it live, run `python3 -m http.server -d skills/post-impressionism/assets` and open `http://localhost:8000`.

## More animation skills

| Skill | Look |
|---|---|
| [claymation](https://github.com/costacx/claymation) | plasticine sculpted by hand, fingerprints included |
| [cubism](https://github.com/costacx/cubism) | front and profile at once, in bold colour planes |
| [linocut](https://github.com/costacx/linocut) | white cuts carved into black ink |
| [pixel-art](https://github.com/costacx/pixel-art) | a true 180x320 grid, dithering and sprites |
| [needle-felting](https://github.com/costacx/needle-felting) | soft wool, fuzzy edges and felt leaves |
| [cardboard](https://github.com/costacx/cardboard) | boxes, tape and corrugated edges in 3D |
| [wooden-puppets](https://github.com/costacx/wooden-puppets) | carved blocks, chipped paint and twisted cord |
| [embroidery](https://github.com/costacx/embroidery) | satin stitch, frayed patches and a needle that sews |
| [cutout](https://github.com/costacx/cutout) | magazine cuttings, halftone dots and ransom-note letters |
| [origami](https://github.com/costacx/origami) | sheets that really fold, cranes and pleated forests |
| [surrealism](https://github.com/costacx/surrealism) | melting shapes, impossible objects and old varnish |

They install the same way: `npx skills add costacx/<name>`.

## Credits

Made by Ricardo Xalma, [CostaCX](https://costacx.com).

MIT licensed. See [NOTICE](NOTICE.md) for the font and the CostaCX brand.
