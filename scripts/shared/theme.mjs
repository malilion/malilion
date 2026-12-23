// Colours, frame and fonts of the npm and activity cards (../profile-cards), to match the
// README tiles of this branch. A null colour leaves that ornament out.
export const GOLD = '#fab81c'
export const AMBER = null
export const GOLD2 = null
export const RED = '#d63a20'
export const RED2 = null
export const INK = '#172642'
export const WHITE = '#fff1cd'
export const TINT = null
export const MUTED = '#cfd6e4'
export const DIM = '#41547a'

/** Empty margin around a card, corner radius, and frame lines as [colour, width, inset]. */
export const PAD = 8
export const RADIUS = 0
export const FRAME = [['#172642', 8, 0], ['#fff1cd', 5, 8]]

/** Google Fonts per face, Latin first: D = display, B = body, H = Chinese in small display text. */
export const FONTS = {
  'D': [
    'Alfa+Slab+One',
    'Noto+Serif+TC:wght@900'
  ],
  'B': [
    'Archivo:wght@700',
    'Noto+Sans+TC:wght@700'
  ],
  'H': [
    'Noto+Serif+TC:wght@900'
  ]
}
