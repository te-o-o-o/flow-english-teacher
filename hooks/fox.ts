// The fox, drawn in letters: one per pixel, '.' for nothing. No Claude Code here, so a
// test or a preview can draw any moment of it.
export const WIDTH = 18
export const HEIGHT = 22 // 16 for the fox, the rest is room to jump
const JUMP = 5

export const INKS: Record<string, string> = {
  O: '#bf7a4b', W: '#f1ece2', K: '#262425', C: '#5f8ca3', G: '#b9c4c9', H: '#7a5c3e',
}

const FOX = [
  '................',
  '..O..........O..',
  '..OO........OO..',
  '..OKO......OKO..',
  '..OOOOOOOOOOOO..',
  '..OOOOOOOOOOOO..',
  '..OOOOOOOOOOOO..',
  '..OOOOOOOOOOOO..',
  '..OOOOOOOOOOOO..',
  '..WWOOOOOOOOWW..',
  '..WWWWOKKOWWWW..',
  '...WWWWWWWWWW...',
  '....WWWWWWWW....',
  '...CCCCCCCCCC...',
  '....OOWWWWCC....',
  '....HH....HH....',
]
const PUPIL = ['KK', 'KK']
const SHUT = ['KKKK']
const HAPPY = ['.KK.', 'K..K']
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
const HOP_EVERY = 60 // about 4 seconds, while folded
const HOP_TICKS = 14 // two small hops
const LOOKS = [0, 1, 1, 0, -1, -1] // along the line it reads

export type Moment = { tick: number; isOpen: boolean; jump: number } // jump: ticks left of it

export function draw({ tick, isOpen, jump }: Moment): string[] {
  const rows = Array.from({ length: HEIGHT }, () => Array<string>(WIDTH).fill('.'))
  const twice = (height: number, part: number) => Math.round(height * Math.abs(Math.sin(part * 2 * Math.PI)))
  const idle = isOpen ? 0 : twice(2, Math.min(1, (tick % HOP_EVERY) / HOP_TICKS))
  const hop = jump > 0 ? twice(JUMP, jump / JUMP_TICKS) : idle
  const top = HEIGHT - FOX.length - hop
  const stamp = (x: number, y: number, picture: string[]) =>
    picture.forEach((line, dy) => {
      ;[...line].forEach((ink, dx) => {
        const row = rows[top + y + dy]
        if (ink !== '.' && row !== undefined && x + dx < WIDTH) row[x + dx] = ink
      })
    })

  stamp(0, 0, FOX)
  if (jump > 0) {
    stamp(3, 7, HAPPY)
    stamp(9, 7, HAPPY)
    return rows.map(row => row.join(''))
  }
  const look = isOpen ? (LOOKS[Math.floor(tick / 12) % LOOKS.length] ?? 0) : 0
  if (tick % WINK_EVERY >= WINK_EVERY - 4) stamp(3, 8, SHUT)
  else stamp(4 + look, 7, PUPIL)
  if (isOpen) {
    stamp(8, 4, LENS)
    stamp(10 + look, 6, BIG_PUPIL)
  } else {
    stamp(10, 7, PUPIL)
  }
  return rows.map(row => row.join(''))
}
