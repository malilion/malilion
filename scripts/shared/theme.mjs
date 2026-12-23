// Colours, frame and fonts of the npm and activity cards (../profile-cards), to match the
// README tiles of this branch. A null colour leaves that ornament out.
export const GOLD = '#ffe27a'
export const AMBER = null
export const GOLD2 = '#fff4c4'
export const RED = '#e0457f'
export const RED2 = null
export const INK = '#14162a'
export const WHITE = '#ffffff'
export const TINT = null
export const MUTED = '#c9c5ee'
export const DIM = '#4a4d75'

/** Empty margin around a card, corner radius, and frame lines as [colour, width, inset]. */
export const PAD = 8
export const RADIUS = 20
export const FRAME = [['#c9b8ff', 7, 0]]

/** Google Fonts per face, Latin first: D = display, B = body, H = Chinese in small display text. */
export const FONTS = {
  'D': [
    'Unbounded:wght@900',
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
