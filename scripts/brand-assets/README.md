# README tiles

Draws the comic-page tiles of the profile README into `assets/brand/comic/`.

```bash
npm install && npm run build
```

- `data.mjs`: every word, link and list. The component count is `COMPONENTS`.
- `render.mjs`: draws the tiles. It has no dependencies.
- `build-glyphs.mjs`: turns the characters used in the copy into outlines
  (`../shared/glyphs.json`), so the lettering looks the same on every device.
  `npm run build` runs it first; without it, a new character stops the render with an error.
- `../shared/kit.mjs`: panels, speed lines, halftone and text, shared with
  `../profile-cards`, whose GitHub Action redraws the npm and activity cards every 6 hours.

## Pictures

`assets/brand/shots/<slug>.webp` holds one picture per project, about 1.95:1 and 640 px wide.
They are screenshots of the live projects, or images from the projects' own repositories and
malilion.com. To refresh one, replace the file and run `npm run render`.

## Fonts

Dela Gothic One, Archivo and Noto Sans TC, all under the SIL Open Font License 1.1.
