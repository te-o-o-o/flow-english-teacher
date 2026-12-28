// The fox, drawn in letters: one per pixel, '.' for nothing. No Claude Code here, so a
// test or a preview can draw any moment of it.
export const WIDTH = 20
export const HEIGHT = 22 // 16 for the fox, the rest is room to jump
const JUMP = 5

export const INKS: Record<string, string> = {
  O: '#bf7a4b', W: '#f1ece2', K: '#262425', C: '#5f8ca3', G: '#b9c4c9', H: '#7a5c3e', Y: '#d8b45a',
}

// In parts, so the head can breathe, turn and nod over a body that stays.
const HEAD = [
  '..OOOOOOOOOOOO..',
  '..OOOOOOOOOOOO..',
  '..OOOOOOOOOOOO..',
  '..OOOOOOOOOOOO..',
  '..OOOOOOOOOOOO..',
  '..WWOOOOOOOOWW..',
  '..WWWWOKKOWWWW..',
  '...WWWWWWWWWW...',
]
const BODY = [
  '....WWWWWWWW....',
  '...CCCCCCCCCC...',
  '....OOWWWWCC....',
  '....HH....HH....',
]
const LEFT_EAR = ['O..', 'OO.', 'OKO']
const RIGHT_EAR = ['..O', '.OO', 'OKO']
const LOW_LEFT_EAR = ['...', 'OO.', 'OOK']
const LOW_RIGHT_EAR = ['...', '.OO', 'KOO']
const TAILS = [
  ['......', '......', '......', '...OWW', '.OOOWW', 'OOOOO.', 'OOO...'],
  ['......', '....WW', '...OWW', '..OOO.', '.OOOO.', 'OOOO..', 'OOO...'],
  ['...WW.', '..WWW.', '..OOO.', '..OOO.', '.OOOO.', 'OOOO..', 'OOO...'],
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
const SMALL_Z = ['GG.', '.G.', '.GG']
const BIG_Z = ['GGGG', '..G.', '.G..', 'GGGG']
const CALL = ['.YYY.', 'YYKYY', 'YYKYY', 'YYYYY', 'YYKYY', '.YYY.']
const STAR = ['.Y.', 'YYY', '.Y.']

export const TICK_MS = 70
export const JUMP_TICKS = 24 // two hops
const HOP_TICKS = 14 // two small hops
const ACT = 60 // about 4 seconds: a small hop, then one of the acts below
const ACTS = ['look', 'wink', 'wag', 'nap'] as const
const READS = [0, 1, 1, 0, -1, -1] // along the line it reads

// jump: ticks left of it; isCalling: it has something new to show
export type Moment = { tick: number; isOpen: boolean; jump: number; isCalling?: boolean }

// How the fox holds itself. Tick 0 is its resting pose: it stays there when less motion is asked for.
type Pose = { up: number; turn: number; nod: number; tail: number; eyes: 'open' | 'wink' | 'shut' | 'happy'; ears: 'up' | 'left' | 'both'; stretch?: number }

const sway = (tick: number, pace: number) => [1, 2, 1, 0][Math.floor(tick / pace) % 4] ?? 1
const twice = (height: number, part: number) => Math.round(height * Math.abs(Math.sin(part * 2 * Math.PI)))

// Flat where it touches the ground, long where it moves fastest, itself at the top.
const SQUASH = 0.1
const STRETCH = 0.07
const bounce = (part: number) => {
  const height = Math.abs(Math.sin(part * 2 * Math.PI))
  return height < 0.3 ? -SQUASH * (1 - height / 0.3) : STRETCH * Math.abs(Math.cos(part * 2 * Math.PI))
}

function pose({ tick, isOpen, jump, isCalling }: Moment): Pose {
  const breath = Math.floor(tick / 11) % 2
  if (jump > 0) {
    const part = Math.max(0, jump - 2) / (JUMP_TICKS - 2) // the last two ticks are the landing
    const up = twice(JUMP, part)
    return { stretch: bounce(part), up, turn: 0, nod: up === 0 ? 1 : 0, tail: sway(jump, 2), eyes: 'happy', ears: up > 2 ? 'both' : 'up' }
  }
  const at = tick % ACT
  if (isOpen) {
    const turn = READS[Math.floor(tick / 12) % READS.length] ?? 0
    return { up: 0, turn, nod: breath, tail: sway(tick, 9), eyes: at >= 50 && at < 53 ? 'shut' : 'open', ears: at >= 30 && at < 36 ? 'left' : 'up' }
  }

  const next = ACTS[Math.floor(tick / ACT) % ACTS.length]
  const act = isCalling && next === 'nap' ? 'wag' : next // no sleeping on it
  if (act === 'nap') {
    // Nods off, then a start: ears up, eyes open.
    return at < 54
      ? { up: 0, turn: 0, nod: at < 8 ? 0 : 1, tail: 0, eyes: at < 4 ? 'open' : 'shut', ears: at < 12 ? 'up' : 'both' }
      : { up: 1, turn: 0, nod: 0, tail: 2, eyes: 'open', ears: 'up' }
  }
  const rest: Pose = { up: 0, turn: 0, nod: breath, tail: sway(tick, 7), eyes: 'open', ears: 'up' }
  if (at < HOP_TICKS + 2) {
    const part = Math.min(1, at / HOP_TICKS)
    const up = twice(2, part)
    return { ...rest, stretch: at === 0 ? 0 : bounce(part), up, nod: 0, tail: up > 0 ? 2 : 1 }
  }
  switch (act) {
    case 'look':
      return { ...rest, turn: at >= 20 && at < 34 ? -1 : at >= 36 && at < 50 ? 1 : 0, eyes: at === 34 || at === 35 ? 'shut' : 'open' }
    case 'wink':
      return { ...rest, eyes: at >= 19 && at < 25 ? 'wink' : 'open', ears: [36, 37, 40, 41, 44, 45].includes(at) ? 'left' : 'up' }
    default:
      return { ...rest, tail: sway(tick, 2), eyes: at >= 22 && at < 50 ? 'happy' : 'open' }
  }
}

// How much taller than itself the fox is, and as much narrower: 0.07 is 7%.
export const stretchOf = (moment: Moment): number => pose(moment).stretch ?? 0

export function draw(moment: Moment): string[] {
  const { up, turn, nod, tail, eyes, ears } = pose(moment)
  const rows = Array.from({ length: HEIGHT }, () => Array<string>(WIDTH).fill('.'))
  const ground = HEIGHT - 16
  const stamp = (x: number, y: number, picture: string[] = []) =>
    picture.forEach((line, dy) => {
      ;[...line].forEach((ink, dx) => {
        const row = rows[ground + y + dy]
        if (ink !== '.' && row !== undefined && x + dx >= 0 && x + dx < WIDTH) row[x + dx] = ink
      })
    })
  const onHead = (x: number, y: number, picture: string[]) => stamp(x + turn, y + nod - up, picture)

  stamp(12, 8 - up, TAILS[tail])
  stamp(0, 12 - up, BODY)
  onHead(0, 4, HEAD)
  onHead(2, 1, ears === 'up' ? LEFT_EAR : LOW_LEFT_EAR)
  onHead(11, 1, ears === 'both' ? LOW_RIGHT_EAR : RIGHT_EAR)

  if (eyes === 'happy') {
    onHead(3, 7, HAPPY)
    onHead(9, 7, HAPPY)
  } else {
    if (eyes === 'open') onHead(4 + turn, 7, PUPIL)
    else onHead(3, 8, SHUT)
    if (eyes === 'shut') onHead(9, 8, SHUT)
    else onHead(10 + turn, 7, PUPIL)
  }

  const { tick, isOpen, jump, isCalling } = moment
  if (isOpen && jump === 0) {
    onHead(8, 4, LENS)
    if (eyes === 'shut') onHead(9, 7, ['GGGGG'])
    else onHead(10 + turn, 6, BIG_PUPIL)
  }
  if (jump > 0 && jump < JUMP_TICKS - 3) {
    const far = Math.floor(jump / 3) % 2
    stamp(0, far - 3, STAR)
    stamp(16, -2 - far, STAR)
  }
  if (isCalling && jump === 0) stamp(15, -5 + (Math.floor(tick / 6) % 2), CALL)
  const at = tick % ACT
  if (!isOpen && jump === 0 && ears === 'both') {
    // Z's drift up while it naps.
    const drift = Math.floor((at - 12) / 7) % 3
    stamp(14, 1 - drift, SMALL_Z)
    if (at >= 26) stamp(16, -3 - drift, BIG_Z)
  }
  return rows.map(row => row.join(''))
}
