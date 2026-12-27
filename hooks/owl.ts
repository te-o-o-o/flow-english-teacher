// The owl, drawn in letters: one per pixel, '.' for nothing. No Claude Code here, so a
// test or a preview can draw any moment of it.
export const WIDTH = 18
export const HEIGHT = 22 // 16 for the owl, the rest is room to jump
const JUMP = 5

export const INKS: Record<string, string> = {
  C: '#5f8ca3', T: '#d8b45a', B: '#97795a', L: '#d3bd9a', W: '#f1ece2', K: '#262425', O: '#cf9350', G: '#b9c4c9', H: '#7a5c3e',
}

const OWL = [
  '.......CC.......',
  '.....CCCCCC.....',
  '..CCCCCCCCCCCC..',
  '.....CCCCCC..T..',
  '...BBCCCCCCBBT..',
  '..BBBBBBBBBBBT..',
  '..BWWWWBBWWWWB..',
  '..BWWWWBBWWWWB..',
  '..BWWWWOOWWWWB..',
  '..BWWWWOOWWWWB..',
  '..BBBBLLLLBBBB..',
  '..BBBLLLLLLBBB..',
  '..BBBLLLLLLBBB..',
  '..BBBBLLLLBBBB..',
  '...BBBBBBBBBB...',
  '....OO....OO....',
]
const PUPIL = ['KK', 'KK']
const SHUT = ['BBBB', 'BBBB', 'KKKK', 'BBBB']
const HAPPY = ['BBBB', 'BKKB', 'KBBK', 'BBBB']
const LENS = [
  '..GGG....',
  '.GWWWG...',
  'GWWWWWG..',
  'GWWWWWG..',
  'GWWWWWG..',
  '.GWWWG...',
  '..GGGHH..',
  '.....HHH.',
  '.......HH',
]
const BIG_PUPIL = ['KKK', 'KKK', 'KKK']

export const TICK_MS = 70
export const JUMP_TICKS = 20 // two hops
const WINK_EVERY = 80 // about 6 seconds
const LOOKS = [0, 1, 1, 0, -1, -1] // along the line it reads

export type Moment = { tick: number; isOpen: boolean; jump: number } // jump: ticks left of it

export function draw({ tick, isOpen, jump }: Moment): string[] {
  const rows = Array.from({ length: HEIGHT }, () => Array<string>(WIDTH).fill('.'))
  const hop = Math.round(JUMP * Math.abs(Math.sin((jump / JUMP_TICKS) * 2 * Math.PI)))
  const top = HEIGHT - OWL.length - hop
  const stamp = (x: number, y: number, picture: string[]) =>
    picture.forEach((line, dy) => {
      ;[...line].forEach((ink, dx) => {
        const row = rows[top + y + dy]
        if (ink !== '.' && row !== undefined && x + dx < WIDTH) row[x + dx] = ink
      })
    })

  stamp(0, 0, OWL)
  if (jump > 0) {
    stamp(3, 6, HAPPY)
    stamp(9, 6, HAPPY)
    return rows.map(row => row.join(''))
  }
  const look = isOpen ? (LOOKS[Math.floor(tick / 12) % LOOKS.length] ?? 0) : 0
  if (tick % WINK_EVERY >= WINK_EVERY - 4) stamp(3, 6, SHUT)
  else stamp(4 + look, 7, PUPIL)
  if (isOpen) {
    stamp(8, 4, LENS)
    stamp(10 + look, 6, BIG_PUPIL)
  } else {
    stamp(10, 7, PUPIL)
  }
  return rows.map(row => row.join(''))
}
