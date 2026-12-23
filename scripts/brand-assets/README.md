# README tiles: Bento wall (便當格儀表板)

This branch holds one look of the profile README. The others are `style/comic`, `style/pixel`,
`style/cinema`, `style/matchbox`, `style/foil`, `style/poster` and `style/street`.

The top picture is a 16-second loop: MaliLion works until 17:59, runs across every card at 18:00
and switches it to side-project mode, builds all night, and is hauled back to the desk at 09:00.

## Switch the profile to this look

1. GitHub → repository **Settings** → **General** → **Default branch** → choose `style/bento`.
   The profile page shows the README of the default branch.
2. **Actions** → *Generate Malilion UI profile cards* → **Run workflow** → choose `style/bento`. This redraws the npm and
   activity cards in this look. Without it they change at the next run, every 6 hours.

## Redraw the tiles

```bash
npm install
node render.mjs bento        # needs Playwright's Chromium
node render.mjs bento hero   # only the animation; any other tile name works too
```

- `bento/hero.mjs`: the animation. Its words are in `T`, the times of the story in `LEAP`, `HOME`,
  `ALARM`, `ROPE` and `BACK`, and the cards' places and the running route in `LAYOUT`.
- `bento/lion.mjs`: the lion's faces and poses. `bento/type.mjs`: turns text into outlines.
- `data.mjs`: every other word, link and list. The component count is `COMPONENTS`.
- `tiles.mjs`: the markup and layout of the tiles below the animation; `styles/bento.mjs` is their look.
- `build-glyphs.mjs` (`npm run glyphs`): outlines of the characters in the npm and activity cards.
  Run it after changing words in `../profile-cards/cards/`. Colours are in `../shared/theme.mjs`.

Everything in the animation is drawn in advance: battery, messages, weather and commits are part of
the story, not live data. The live numbers are in the npm and activity cards further down.
People who turn on "reduce motion" see a still of the night.

## Pictures

`assets/brand/shots/<slug>.webp` holds one picture per project, about 1.95:1 and 640 px wide.
They are screenshots of the live projects, or images from the projects' own repositories and
malilion.com. To refresh one, replace the file, then run `render.mjs`.

## Fonts

Chiron GoRound TC, under the SIL Open Font License 1.1.
