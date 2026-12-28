import type { ClientModule } from 'claude-code'

import { HEIGHT, INKS, JUMP_TICKS, TICK_MS, WIDTH, draw, stretchOf } from './fox'
import type { Moment } from './fox'

// The desktop app's way in: the fox, perched on the message box. A Client, because
// nothing else drawn there can be clicked; one Box per run of pixels, because the app
// takes no picture there (busy-clawd, MIT, showed that this works).

// A cell of the app is 2.25 times as tall as it is wide, so these make square pixels.
const DOWN = 0.15
const ACROSS = DOWN * 2.25
const FEET = 8 // the column between them
export const COLUMNS = WIDTH * ACROSS
export const ROWS = HEIGHT * DOWN

// Neighbours overlap by a hair: the app rounds sizes, and a gap would show as a line.
const HAIR = 0.003

// `moves`: false once the person calmed the fox, where their system asks for less motion.
type Props = { isOpen: boolean; streak: number; moves: boolean; isCalling: boolean }

// Kept beside the surface, whose own state is only what was last drawn.
const lives = new WeakMap<object, Moment & { streak: number; moves: boolean }>()

export const Icon: ClientModule<Props, string> = ({ isOpen, streak, moves, isCalling }, surface) => {
  const { Box } = surface.elements
  let life = lives.get(surface)
  if (life === undefined) {
    const fresh = { tick: 0, isOpen, jump: 0, streak, moves, isCalling }
    life = fresh
    lives.set(surface, fresh)
    // A render hook may not write state, so the icon itself tells that it shows.
    let told = surface.isMotionReduced
    surface.post({ isStill: told })
    surface.onPointer(e => {
      // Not the empty air above it, which is only room to jump.
      if (e.type === 'down' && e.button === 'left' && e.y >= Math.floor(ROWS - 16 * DOWN)) surface.post('toggle')
    })
    surface.every(TICK_MS, () => {
      if (told !== surface.isMotionReduced) {
        told = surface.isMotionReduced
        surface.post({ isStill: told })
      }
      if (told && !fresh.moves) {
        Object.assign(fresh, { tick: 0, jump: 0 })
      } else if (surface.isWindowFocused || fresh.jump > 0) {
        fresh.tick += 1
        fresh.jump = Math.max(0, fresh.jump - 1)
      }
      const now = `${stretchOf(fresh)} ${draw(fresh).join()}`
      if (now !== surface.state) surface.setState(now)
    })
  }
  // One more right answer. Folded, it is only the saved score being read at the start.
  if (isOpen && streak > life.streak && (moves || !surface.isMotionReduced)) life.jump = JUMP_TICKS
  Object.assign(life, { isOpen, streak, moves, isCalling })

  // Around the feet, so they stay on the message box.
  const stretch = stretchOf(life)
  const [wide, tall] = [ACROSS * (1 - stretch), DOWN * (1 + stretch)]
  return (
    <Box width={COLUMNS} height={ROWS}>
      {draw(life).flatMap((row, y) =>
        [...row.matchAll(/([A-Z])\1*/g)].map(({ 0: run, index }) => (
          <Box
            position="absolute"
            left={FEET * ACROSS + (index - FEET) * wide}
            top={ROWS - (HEIGHT - y) * tall}
            width={run.length * wide + HAIR}
            height={tall + HAIR}
            backgroundColor={INKS[run[0] ?? ''] ?? '#000000'}
          />
        )),
      )}
    </Box>
  )
}

export default Icon
