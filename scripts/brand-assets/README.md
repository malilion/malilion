# README tiles: Surf trip (衝浪旅程)

This branch holds one look of the profile README. The others are `style/comic`, `style/pixel`,
`style/cinema`, `style/matchbox`, `style/foil`, `style/poster`, `style/street` and `style/bento`.

The top picture is a 16-second loop: a paper plane carries the whole wall between two of
MaliLion's own worlds, Project Island (sun, big waves) and Neon Taipei (night, rain, flat water).

## Switch the profile to this look

1. GitHub → repository **Settings** → **General** → **Default branch** → choose `style/surf`.
   The profile page shows the README of the default branch.
2. **Actions** → *Generate Malilion UI profile cards* → **Run workflow** → choose `style/surf`. This redraws the npm and
   activity cards in this look. Without it they change at the next run, every 6 hours.

## Redraw the tiles

```bash
npm install
node render.mjs surf        # needs Playwright's Chromium
node render.mjs surf hero   # only the animation; any other tile name works too
```

- `surf/hero.mjs`: the animation. Its words are in `T`, the times of the two flights in `GO` and
  `RETURN`, and the cards' places and the plane's routes in `LAYOUT`.
- `surf/lion.mjs`: the lion's faces and poses. `surf/stage.mjs`: looping, flap strips and curves.
  `surf/type.mjs`: turns text into outlines.
- `data.mjs`: every other word, link and list. The component count is `COMPONENTS`.
- `tiles.mjs`: the markup and layout of the tiles below the animation; `styles/surf.mjs` is their look.
- `build-glyphs.mjs` (`npm run glyphs`): outlines of the characters in the npm and activity cards.
  Run it after changing words in `../profile-cards/cards/`. Colours are in `../shared/theme.mjs`.

Everything in the animation is drawn in advance: waves, weather and mood are part of the story, not
live data. The component count, games, certificates and "now building" list come from `data.mjs` or
match it. The live numbers are in the npm and activity cards further down.
People who turn on "reduce motion" see a still of Project Island.

## Pictures

`assets/brand/shots/<slug>.webp` holds one picture per project, about 1.95:1 and 640 px wide.
They are screenshots of the live projects, or images from the projects' own repositories and
malilion.com. To refresh one, replace the file, then run `render.mjs`.

## Fonts

Chiron GoRound TC, under the SIL Open Font License 1.1.
