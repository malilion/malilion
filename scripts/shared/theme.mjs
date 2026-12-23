// Colours, frame and fonts of the npm and activity cards (../profile-cards), to match the
// README tiles of this branch. A null colour leaves that ornament out.
export const GOLD = '#ffd98a'
export const AMBER = null
export const GOLD2 = null
export const RED = '#b3182a'
export const RED2 = null
export const INK = '#0e0b0d'
export const WHITE = '#ffe9bd'
export const TINT = null
export const MUTED = '#f3dcc2'
export const DIM = '#5a3a30'

/** Empty margin around a card, corner radius, and frame lines as [colour, width, inset]. */
export const PAD = 8
export const RADIUS = 8
export const FRAME = [['#e8b765', 7, 0]]

/** Google Fonts per face, Latin first: D = display, B = body, H = Chinese in small display text. */
export const FONTS = {
  'D': [
    'Anton',
    'Noto+Serif+TC:wght@900'
  ],
  'B': [
    'Oswald:wght@600',
    'Noto+Sans+TC:wght@700'
  ],
  'H': [
    'Noto+Serif+TC:wght@900'
  ]
}
