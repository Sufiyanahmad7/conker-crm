const C = {
  bg:           '#ffffff',
  bgSoft:       '#f8f7ff',
  bgSection:    '#f3f0ff',

  primary:      '#6c3ef6',
  primaryLight: '#ede9ff',
  primaryGlow:  'rgba(108,62,246,0.15)',

  pink:         '#f0429a',
  pinkLight:    '#fff0f7',
  teal:         '#0ea5a0',
  tealLight:    '#e6faf9',
  amber:        '#f59e0b',
  amberLight:   '#fffbeb',
  sky:          '#0ea5e9',
  skyLight:     '#e0f2fe',

  textPrimary:  '#1a1040',
  textSub:      '#6b6589',
  textMuted:    '#9892b4',

  borderLight:  '#ede9ff',
} as const

export type Colors = typeof C
export default C
