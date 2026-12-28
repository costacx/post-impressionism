# Post-Impressionism

**A post-impressionist animation skill for AI agents.** Pictures made of thousands of thick brush strokes that follow a current: swirling skies, pure colours side by side, dark blue contours and paint with real relief on linen. All in code: no image generator, no style-transfer filter and no footage.

<p align="center"><a href="https://skillshubmcp.com/en/skill/videos/"><img src="https://raw.githubusercontent.com/costacx/claymation/main/media/skillshub-videos-en.jpg" width="800" alt="SkillsHub MCP: Claude skills for making videos. Styles, skills and tools to create, animate and edit"></a></p>

<p align="center"><b>Looking for many more styles?</b> Visit <a href="https://skillshubmcp.com/en/skill/videos/">SkillsHub MCP</a>: visual styles, skills and tools to create, animate and edit videos with Claude, each one with its own page.</p>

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

## Second example: sailboat

<p align="center"><img src="media/example-2.jpg" width="800" alt="Five frames of the second example. Thick strokes paint a sun, a sea and a boat"></p>

Thick strokes paint a sun, a sea and a boat. It is short on purpose, so that you can read all its code in one minute: [`sailboat.js`](skills/post-impressionism/examples/sailboat.js). [Watch it with sound](media/example-2.mp4). To see it move, copy it over `assets/scene.js`.

## Near the surface

<p align="center"><img src="media/details.jpg" width="800" alt="Four details of the example video at full size"></p>

Four details of the main example at full size, to see how it is made. The numbers behind it, a palette and five ways to begin are in the [style reference](skills/post-impressionism/references/style.md).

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
| [pop-art](https://github.com/costacx/pop-art) | thick ink, dot screens and a big "POW!" |
| [bauhaus](https://github.com/costacx/bauhaus) | circles, squares and triangles that build a poster |
| [ukiyo-e](https://github.com/costacx/ukiyo-e) | a Japanese print, made colour by colour, that comes alive |
| [rubber-hose](https://github.com/costacx/rubber-hose) | a 1930s cartoon, with its worn film and its own band |
| [watercolor](https://github.com/costacx/watercolor) | a storybook page that takes colour where drops fall |
| [charcoal](https://github.com/costacx/charcoal) | a raw drawing that remembers every former pose |
| [shadow-puppetry](https://github.com/costacx/shadow-puppetry) | leather lace, a trembling flame and soft shadows |
| [german-expressionism](https://github.com/costacx/german-expressionism) | crooked painted streets and a shadow with its own will |
| [sand-animation](https://github.com/costacx/sand-animation) | sand on a lit glass, drawn and swept by a hand |
| [miniature-diorama](https://github.com/costacx/miniature-diorama) | a tiny painted town on a table, under a macro lens |
| [stained-glass](https://github.com/costacx/stained-glass) | coloured glass, lead and a sun that rises behind |
| [mosaic](https://github.com/costacx/mosaic) | small stones that fly in and make a picture |
| [chalkboard](https://github.com/costacx/chalkboard) | chalk, dust and a duster that never cleans well |
| [flipbook](https://github.com/costacx/flipbook) | pencil drawings on paper that a thumb makes run |
| [low-poly](https://github.com/costacx/low-poly) | a faceted world of flat triangles and clean light |
| [kinetic-typography](https://github.com/costacx/kinetic-typography) | words that act what they say |
| [oil-painting](https://github.com/costacx/oil-painting) | thick paint, canvas and a visible brush |
| [ink-wash](https://github.com/costacx/ink-wash) | black ink that spreads on wet rice paper |
| [psychedelic](https://github.com/costacx/psychedelic) | melting posters, liquid letters and colours that vibrate |
| [blacklight](https://github.com/costacx/blacklight) | fluorescent paint that only glows in the dark |
| [steampunk-puppetry](https://github.com/costacx/steampunk-puppetry) | brass, gears, steam and strings |
| [pointillism](https://github.com/costacx/pointillism) | thousands of dots that mix in your eye |
| [art-nouveau](https://github.com/costacx/art-nouveau) | whiplash lines, flowers and golden halos |
| [paper-quilling](https://github.com/costacx/paper-quilling) | rolled strips of paper standing on their edge |
| [voxel-art](https://github.com/costacx/voxel-art) | a world of little cubes, built block by block |

They install the same way: `npx skills add costacx/<name>`.

## Credits

Made by Ricardo Xalma, [CostaCX](https://costacx.com).

MIT licensed. See [NOTICE](NOTICE.md) for the font and the CostaCX brand.

## ¿Hablas español?

<p align="center"><a href="https://skillshubmcp.com/skill/videos/"><img src="https://raw.githubusercontent.com/costacx/claymation/main/media/skillshub-videos-es.jpg" width="800" alt="SkillsHub MCP: skills de Claude para hacer vídeos. Estilos, skills y herramientas para crear, animar y editar"></a></p>

<p align="center"><b>¿Buscas muchos más estilos?</b> Entra en <a href="https://skillshubmcp.com/skill/videos/">SkillsHub MCP</a>: estilos visuales, skills y herramientas para crear, animar y editar vídeos con Claude, cada uno con su ficha.</p>
