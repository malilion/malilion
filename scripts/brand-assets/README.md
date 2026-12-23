# README tiles: Lion-brand matchbox (獅標火柴盒)

This branch holds one look of the profile README. The others are `style/pixel`, `style/cinema`,
`style/matchbox`, `style/foil`, `style/poster`, `style/street` and `style/comic`.

## Switch the profile to this look

1. GitHub → repository **Settings** → **General** → **Default branch** → choose `style/matchbox`.
   The profile page shows the README of the default branch.
2. **Actions** → *Generate Malilion UI profile cards* → **Run workflow** → choose `style/matchbox`. This redraws the npm and
   activity cards in this look. Without it they change at the next run, every 6 hours.

## Redraw the tiles

```bash
npm install
python3 prep.py            # needs Pillow and numpy; once, or after changing a picture
node render.mjs matchbox        # needs Playwright's Chromium
node render.mjs matchbox now    # only the tile named "now"
```

- `data.mjs`: every word, link and list. The component count is `COMPONENTS`.
- `tiles.mjs`: the markup and layout every style shares.
- `styles/matchbox.mjs`: this look's fonts, colours, section names, hero and animation.
- `prep.py`: picture treatments (pixels, halftone, woodcut), written to `.art/`.
- `build-glyphs.mjs` (`npm run glyphs`): outlines of the characters in the npm and activity cards.
  Run it after changing words in `../profile-cards/cards/`. Colours are in `../shared/theme.mjs`.

## Pictures

`assets/brand/shots/<slug>.webp` holds one picture per project, about 1.95:1 and 640 px wide.
They are screenshots of the live projects, or images from the projects' own repositories and
malilion.com. To refresh one, replace the file, then run `prep.py` and `render.mjs`.

## Fonts

Alfa Slab One, Archivo, Noto Sans TC, Noto Serif TC. All under the SIL Open Font License 1.1.
