// Colours, frame and fonts of the npm and activity cards (../profile-cards), to match the
// README tiles of this branch. A null colour leaves that ornament out.
export const GOLD = '#ffe14d'
export const AMBER = null
export const GOLD2 = null
export const RED = '#8c1a10'
export const RED2 = null
export const INK = '#14204f'
export const WHITE = '#f4e9cf'
export const TINT = null
export const MUTED = '#c9d3ff'
export const DIM = '#3a55b8'

/** Empty margin around a card, corner radius, and frame lines as [colour, width, inset]. */
export const PAD = 12
export const RADIUS = 0
export const FRAME = [['#0a0d24', 6, 0], ['#ffffff', 5, 6]]

/** Google Fonts per face, Latin first: D = display, B = body, H = Chinese in small display text. */
export const FONTS = {
  'D': [
    'DotGothic16',
    'Noto+Sans+TC:wght@700'
  ],
  'B': [
    'DotGothic16',
    'Noto+Sans+TC:wght@500'
  ],
  'H': [
    'DotGothic16',
    'Noto+Sans+TC:wght@700'
  ]
}
