// Colours, frame and fonts of the npm and activity cards (../profile-cards), to match the
// README tiles of this branch. A null colour leaves that ornament out.
export const GOLD = '#ffd21f'
export const AMBER = null
export const GOLD2 = null
export const RED = '#d6121f'
export const RED2 = null
export const INK = '#15242b'
export const WHITE = '#fff7dc'
export const TINT = null
export const MUTED = '#c5d2d6'
export const DIM = '#45595f'

/** Empty margin around a card, corner radius, and frame lines as [colour, width, inset]. */
export const PAD = 8
export const RADIUS = 5
export const FRAME = [['#ffffff', 5, 0]]

/** Google Fonts per face, Latin first: D = display, B = body, H = Chinese in small display text. */
export const FONTS = {
  'D': [
    'Archivo:wght@900',
    'Noto+Sans+TC:wght@900'
  ],
  'B': [
    'Archivo:wght@700',
    'Noto+Sans+TC:wght@700'
  ],
  'H': [
    'Noto+Sans+TC:wght@900'
  ]
}
