import { atom, read, update } from 'claude-code'
import type { EngineInterface, Register } from 'claude-code'

import { FACES, FILMS } from './face'
import type { Mood } from './face'
import { COLUMNS, ROWS } from './icon'
import { byHand, inWords, missing, readWords, request } from './language'
import type { Words } from './language'
import { instructions, levelOf, ownLanguage, readFooter, recurring } from './level'
import type { Entry } from './level'
import { MODES, NO_SCORE, TAGS, addAnswer, cloze, grade, isExact, isRight, lessons, pick } from './lessons'
import type { Kind, Learner, Lesson, Mode, Score } from './lessons'
import { readTalk, requestTalk } from './talk'
import { APPROVED, CHANGES, LESSON, SHOWN, remark } from './remarks'

// One line above the prompt, a lesson's title or a sentence to complete; a click
// opens the lesson. A quiz has its field on the line. The button at its right picks mix, lesson or quiz.

const lesson = atom({ plugin: 'flow-english-teacher', key: 'lesson' } as const, null)
const isQuiz = atom({ plugin: 'flow-english-teacher', key: 'isQuiz' } as const, false)
const isOpen = atom({ plugin: 'flow-english-teacher', key: 'isOpen' } as const, false)
const isUnfolded = atom({ plugin: 'flow-english-teacher', key: 'isUnfolded' } as const, false)
const hasIcon = atom({ plugin: 'flow-english-teacher', key: 'hasIcon' } as const, false)
const score = atom({ plugin: 'flow-english-teacher', key: 'score' } as const, NO_SCORE)
const typed = atom({ plugin: 'flow-english-teacher', key: 'typed' } as const, null)
const mode = atom({ plugin: 'flow-english-teacher', key: 'mode' } as const, 'mix')
const seen = atom({ plugin: 'flow-english-teacher', key: 'seen' } as const, [])
const isStill = atom({ plugin: 'flow-english-teacher', key: 'isStill' } as const, false)
const moves = atom({ plugin: 'flow-english-teacher', key: 'moves' } as const, true)
const talk = atom({ plugin: 'flow-english-teacher', key: 'talk' } as const, [])
const waiting = atom({ plugin: 'flow-english-teacher', key: 'waiting' } as const, null)
const words = atom({ plugin: 'flow-english-teacher', key: 'words' } as const, {})

// In $.store, kept across sessions.
const LOG = 'log' // the level and mistakes of each English message
const LEARNED = 'learned' // lessons marked "Got it"
const MODE = 'mode'
const SCORE = 'score'
const MOVES = 'moves' // false: the person calmed the fox
const TALK = 'talk' // the lessons drawn from the conversations
const WORDS = 'words:' // + a language: its lessons, translated

// Theme keys, not raw colours: they stay readable on a light terminal.
const COLORS: Record<Kind, string> = {
  'phrasal verb': 'success',
  tense: 'suggestion',
  'irregular verb': 'permission',
  expression: 'warning',
  construction: 'merged',
}

// The desktop app around the band is grey, so there the kind gets a muted colour. It
// cannot know the theme: the colour is only a see-through fill, under the app's own text.
const TINTS: Record<Kind, string> = {
  'phrasal verb': '#6f9169',
  'irregular verb': '#7e87b8',
  tense: '#5f8ca3',
  expression: '#a08350',
  construction: '#9c7aa5',
}

// Dark enough for a light window, light enough for a dark one, in large type.
const RIGHT = '#6f9b77'
const WRONG = '#b97c77'

async function learned($: EngineInterface): Promise<string[]> {
  const value = await $.store.get(LEARNED)
  return Array.isArray(value) ? value.map(String) : []
}

async function storedScore($: EngineInterface): Promise<Score> {
  const value = (await $.store.get(SCORE)) as Partial<Score> | null | undefined
  return Array.isArray(value?.last) && typeof value.streak === 'number' ? { last: value.last.map(Boolean), streak: value.streak } : NO_SCORE
}

const asQuiz = (m: Mode) => m === 'quiz' || (m === 'mix' && Math.random() < 0.5)

// ponytail: the whole log, rewritten each time. The store holds 4 MiB: tens of thousands of messages.
async function storedLog($: EngineInterface): Promise<Entry[]> {
  const value = await $.store.get(LOG)
  return Array.isArray(value) ? (value as Entry[]) : []
}

async function learner($: EngineInterface): Promise<Learner> {
  const log = await storedLog($)
  return { level: levelOf(log) ?? 'B1', recurring: recurring(log) }
}

// The person's own language: the one set in Claude Code, then the system's. '' is unknown.
// Each system has its own command, and the others' are not there: they answer nothing.
async function findLanguage($: EngineInterface): Promise<string> {
  const run = async (...command: string[]) => (await $.process.run(command, { timeoutMs: 2000 }).catch(() => null))?.stdout ?? ''
  const set = await $.settings.read({ key: 'language' }).catch(() => undefined)
  const mac = (await run('defaults', 'read', '-g', 'AppleLanguages')).match(/[A-Za-z]{2,3}(?:-[A-Za-z0-9]+)*/g) ?? []
  const windows = mac.length > 0 ? [] : (await run('reg', 'query', 'HKCU\\Control Panel\\International\\User Profile', '/v', 'Languages')).split('REG_MULTI_SZ')[1]?.trim().split('\\0') ?? []
  const linux = [...((await $.env.get('LANGUAGE')) ?? '').split(':'), await $.env.get('LC_ALL'), await $.env.get('LC_MESSAGES'), await $.env.get('LANG')]
  return ownLanguage([set, ...mac, ...windows, ...linux].map(l => (typeof l === 'string' ? l : '')))
}

// Once per language, and only what is missing: a request that fails is made again next session.
async function translate($: EngineInterface) {
  const language = await findLanguage($)
  let done = await read($, words)
  if (byHand(language) !== undefined || missing(done).length === 0) {
    return
  }
  $.ui.toast(`Translating the English lessons for you (${language}), once. It takes a minute.`)
  await Promise.all(
    missing(done).map(async batch => {
      const reply = await $.model.complete({ model: 'haiku', prompt: request(language, batch), maxTokens: 8000, timeoutMs: 120_000 })
      if (reply.isAnswered) {
        done = { ...done, ...readWords(reply.text, batch) }
        await $.store.set(WORDS + language, done)
        await update($, words, () => done)
      }
    }),
  )
}

const QUIET = 3 // messages between two lessons from the conversation: a hint, not a nuisance
const KEPT = 100

// Never waited for: the conversation goes on, and the lesson comes when it is ready.
async function listen($: EngineInterface, said: string, answer: string): Promise<boolean> {
  const past = await read($, talk)
  const { level } = await learner($)
  const prompt = requestTalk(await findLanguage($), level, said, answer, past.slice(-30).map(l => l.title))
  const reply = await $.model.complete({ model: 'haiku', prompt, maxTokens: 2000, timeoutMs: 60_000 })
  // Its level is the person's own, within those of the lessons.
  const heard = reply.isAnswered ? readTalk(reply.text, level === 'A1' ? 'A2' : level === 'C2' ? 'C1' : (level as Lesson['level'])) : null
  if (heard === null || past.some(l => l.id === heard.id)) {
    return false
  }
  // From the store: another session may have added some.
  const all = [...(await storedTalk($)).filter(l => l.id !== heard.id), heard].slice(-KEPT)
  await $.store.set(TALK, all)
  await update($, talk, () => all)
  await update($, waiting, () => heard.id)
  return true
}

async function storedTalk($: EngineInterface): Promise<Lesson[]> {
  const value = await $.store.get(TALK)
  return Array.isArray(value) ? (value as Lesson[]) : []
}

// The new lesson takes the band, open: it is a lesson first, a quiz another day.
async function answerCall($: EngineInterface) {
  const id = await read($, waiting)
  if (id === null) {
    return
  }
  await update($, waiting, () => null)
  await update($, isQuiz, () => false)
  await update($, typed, () => null)
  await update($, lesson, () => id)
  await update($, isOpen, () => true)
  await update($, seen, ids => [...ids, id])
}

// Swaps the terminal's picture without a redraw. A call starts the film of the moment over,
// so an answer is met at once; the run before it stops by itself.
let film = 0
let site = 'above-prompt'

async function play($: EngineInterface, run = ++film, step = 0): Promise<void> {
  const frames = FILMS[await moodOf($)]
  const at = Math.min(step, frames.length - 1)
  const frame = frames[at]
  if (run !== film || frame === undefined) {
    return
  }
  const [face, ms] = frame
  await $.ui.blit({ requestId: site, key: 'face', source: { png: FACES[face] } }).catch(() => {}) // not drawn just now
  const next = at < frames.length - 1 ? at + 1 : frames === FILMS.calm ? 0 : at
  $.clock.after(ms, () => void play($, run, next).catch(() => {}))
}

// The lesson in the band, explained in the person's language.
async function current($: EngineInterface): Promise<Lesson | undefined> {
  const id = await read($, lesson)
  const now = [...lessons, ...(await read($, talk))].find(l => l.id === id)
  return now && inWords(now, (await read($, words))[now.id])
}

async function moodOf($: EngineInterface): Promise<Mood> {
  const given = await read($, typed)
  const now = await current($)
  if (!given || now === undefined || !(await read($, isOpen))) {
    return 'calm'
  }
  return isRight(given, now) ? 'glad' : 'sad'
}

async function advance($: EngineInterface) {
  const next = pick(await learner($), await learned($), await read($, seen), Math.random, [...lessons, ...(await read($, talk))])
  const quiz = asQuiz(await read($, mode))
  await update($, isQuiz, () => quiz)
  await update($, typed, () => null)
  await update($, lesson, () => next?.id ?? null)
  if (next !== null) {
    await update($, seen, ids => [...ids.filter(id => id !== next.id), next.id])
  }
}

export const register: Register = (on, options) => {
  let isTerminal = false // the desktop app is not "interactive": there, the icon tells that someone is looking
  let said = ''
  let quiet = 0

  // What Claude is told: when to correct, and how, for this person.
  on('prompt.context', async ($, e, next) => {
    const { blocks, ...rest } = await next(e)
    const rules = await $.fs.read(`${$.plugin.root}/rules.md`)
    const text = instructions(rules, TAGS, await storedLog($), await findLanguage($))
    return { ...rest, blocks: [...blocks, { name: 'flow-english-teacher', text }] }
  })

  on('prompt.submit', async ($, e, next) => {
    if (e.command === undefined && !e.isMeta) {
      said = e.text
    }
    return next(e)
  })

  on('turn.complete', async ($, e, next) => {
    const done = await next(e)
    if (e.agentId !== undefined) {
      return done
    }
    const entry = readFooter(e.answer)
    if (entry !== null) {
      await $.store.set(LOG, [...(await storedLog($)), entry])
    }
    if (said === '') {
      return done
    }
    const [text, answer] = [said, e.answer]
    said = ''
    quiet -= 1
    if ((isTerminal || (await read($, hasIcon))) && options.topics !== false && e.reason === 'answer' && quiet < 0 && text.trim().split(/\s+/).length > 4 && (await read($, waiting)) === null) {
      void listen($, text, answer).then(isNew => { if (isNew) quiet = QUIET }).catch(() => {})
    }
    return done
  })

  on('session.start', async ($, e, next) => {
    const started = await next(e)
    isTerminal = e.isInteractive
    const heard = await storedTalk($)
    await update($, talk, () => heard)
    const kept = await $.store.get(MODE)
    await update($, mode, () => MODES.find(m => m === kept) ?? 'mix')
    const points = await storedScore($)
    await update($, score, () => points)
    const woken = (await $.store.get(MOVES)) !== false
    await update($, moves, () => woken)
    const language = await findLanguage($)
    const ready = byHand(language) ?? ((await $.store.get(WORDS + language)) as Record<string, Words> | null | undefined) ?? {}
    await update($, words, () => ready)
    await advance($)
    if (e.surface === 'terminal' && e.isInteractive) {
      void play($).catch(() => {})
    }
    if (e.isInteractive) {
      $.clock.after(1, () => void translate($).catch(() => {})) // the session does not wait for it
    }
    return started
  })

  // The desktop app frames whatever is above the prompt, across its whole width. So the
  // way in is a fox on the message box's left end, and the band stays empty until it is opened.
  on('ui.render', { component: 'BesidePrompt' }, async ($, e, next) => {
    const now = await current($)
    if (e.surface !== 'desktop' || now === undefined) {
      return next(e)
    }
    const { Box, Client } = $.ui.resolve(e)
    // Offsets count from the message box's right end. The app does not give its width, but
    // it is the pane's less a gutter on each side: the free columns, and one it keeps.
    const width = e.props.floatColumns - 2 * (e.props.maxColumns + 1)
    return (
      <Box width={0} height={0}>
        <Box position="absolute" anchor="above" bottom={0} left={2 - width} width={COLUMNS} height={ROWS}>
          <Client key="icon" module="./icon.tsx" width={COLUMNS} height={ROWS} props={{ isOpen: await read($, isUnfolded), streak: (await read($, score)).streak, moves: await read($, moves), isCalling: (await read($, waiting)) !== null }} />
        </Box>
      </Box>
    )
  })

  on('ui.message', { element: 'icon' }, async ($, e, next) => {
    if (e.data === 'toggle') {
      await update($, isUnfolded, open => !open)
      if (await read($, isUnfolded)) {
        await answerCall($)
      }
    } else {
      const still = (e.data as { isStill?: unknown } | null)?.isStill === true
      if (!(await read($, hasIcon))) {
        $.clock.after(1, () => void translate($).catch(() => {}))
      }
      await update($, hasIcon, () => true)
      await update($, isStill, () => still)
    }
    return next(e)
  })

  on('ui.render', { component: 'AbovePrompt' }, async ($, e, next) => {
    const now = await current($)
    if (e.props.hasSurvey || now === undefined) {
      return next(e)
    }

    const { Box, Button, Input, Text } = $.ui.resolve(e)
    const color = COLORS[now.kind]
    const { before, answer, hint, after } = cloze(now.example)
    const quiz = await read($, isQuiz)
    const shown = await read($, mode)
    const given = await read($, typed)
    const setOpen = (open: boolean) => update($, isOpen, () => open)
    const check = async (text: string) => {
      const said = text.trim()
      await update($, typed, () => said)
      await setOpen(true)
      if (said !== '') {
        // From the store: another session may have added answers.
        const points = addAnswer(await storedScore($), isRight(said, now))
        await $.store.set(SCORE, points)
        await update($, score, () => points)
        if (!isDesktop) {
          void play($).catch(() => {})
        }
      }
    }
    // The person just pressed a button in the band: hand the keys to the field.
    const focusField = () => $.ui.focus({ requestId: e.requestId, key: 'answer' }).catch(() => {})

    const pickMode = async () => {
      const to = MODES[(MODES.indexOf(shown) + 1) % MODES.length] ?? 'mix'
      await $.store.set(MODE, to)
      await update($, mode, () => to)
      if (to !== 'mix') {
        await update($, isQuiz, () => to === 'quiz') // the line follows at once
      }
    }

    const isDesktop = e.surface === 'desktop'
    const tint = TINTS[now.kind]
    // The round border is what rounds the fill. An SVG pill put the row out of line.
    const pill = (text: string, fill: string, size: 'caption' | 'body' = 'caption') => (
      <Box borderStyle="round" borderColor={`${fill}00`} backgroundColor={`${fill}55`} paddingX="sm" paddingY={0}>
        <Text size={size} weight="medium">{text}</Text>
      </Box>
    )
    const question = (
      <Text>
        {before}
        <Text color={color} bold>______</Text>
        <Text dimColor> ({hint})</Text>
        {after}
      </Text>
    )
    const isWoken = await read($, moves)
    const wake = async () => {
      await $.store.set(MOVES, !isWoken)
      await update($, moves, () => !isWoken)
    }
    // Only where the system asks for less motion: the fox moves there too, so the way to stop it is in sight.
    const fox = isDesktop && (await read($, isStill)) && (
      <Button key="fox" label={isWoken ? 'Calm the fox' : 'Wake the fox'} dimColor onPress={wake} />
    )
    const call = (await read($, waiting)) !== null && (
      <Button key="call" label="✦ From your chat" onPress={() => answerCall($)} />
    )
    const points = await read($, score)
    const marks = [grade(points), points.streak > 1 ? `${points.streak} in a row` : ''].filter(Boolean).join(' · ')

    if (isDesktop && !(await read($, isUnfolded))) {
      if (await read($, hasIcon)) {
        return next(e)
      }
      const unfold = async () => {
        await update($, isUnfolded, () => true)
        if (quiz) {
          await focusField()
        }
      }
      return (
        <Button key="unfold" plain label="Open the English teacher" onPress={unfold}>
          {pill(['English', grade(points)].filter(Boolean).join(' · '), tint)}
        </Button>
      )
    }

    const opened = await read($, isOpen)
    site = e.requestId
    const { Image } = $.ui.resolve(e)
    const first = FILMS[await moodOf($)][0]?.[0] ?? 'open'
    const face = (
      <Box width={3} flexShrink={0}>
        <Image key="face" source={{ png: FACES[first] }} columns={2} rows={1} alt="●" />
      </Box>
    )
    if (!isDesktop && !opened) {
      return (
        <Box flexDirection={quiz ? 'column' : 'row'} columnGap={2} marginTop={1}>
          <Button key="open" plain onPress={() => setOpen(true)}>
            {/* In a Box, or the terminal inverts the whole sentence under the pointer. */}
            <Box>
              {face}
              {quiz ? question : (
                <Text>
                  <Text color={color} bold>{now.title}</Text>
                  <Text dimColor>  {now.kind}</Text>
                </Text>
              )}
            </Box>
          </Button>
          {/* A quiz's field has its own row, under the sentence and past the fox. */}
          <Box gap="sm" flexWrap="wrap" marginLeft={quiz ? 4 : 0}>
            {quiz && <Input key="answer" placeholder="→ type your answer" submitLabel="check" onSubmit={check} />}
            <Button key="mode" label={shown} dimColor onPress={pickMode} />
            <Text dimColor>{grade(points)}</Text>
            {call}
          </Box>
        </Box>
      )
    }

    const fold = async () => {
      await setOpen(false)
      await update($, isUnfolded, () => false)
    }
    const close = async () => {
      if (quiz) {
        await advance($) // its answer was on screen: asking it again would be a free point
      }
      await fold()
    }
    const gotIt = async () => {
      const ids = await learned($)
      await $.store.set(LEARNED, [...new Set([...ids, now.id])])
      await advance($)
      await fold()
    }
    const another = async () => {
      await advance($)
      if (await read($, isQuiz)) {
        await setOpen(false) // or its answer would show
        await focusField()
      }
    }
    const right = given !== null && isRight(given, now)
    const isOther = given !== null && right && !isExact(given, now)
    // On the sentence's own row: a short band scrolls, and would hide a row above.
    const verdict = !quiz || !given ? null : right ? (
      <Text color="success" bold>{isOther ? `✓ “${given}” works too. ` : '✓ Correct! '}</Text>
    ) : (
      <Text color="error">✗ {given} </Text>
    )

    if (isDesktop) {
      // One large sentence, and everything happens in it: the field is the gap, and the
      // correction takes its place. The fox stands on the frame, so its remark goes on top.
      const asking = quiz && !opened
      const [says, fill] = !quiz
        ? [LESSON, tint]
        : !given
          ? [SHOWN, tint]
          : right
            ? [APPROVED, RIGHT]
            : [CHANGES, WRONG]
      const sentence = asking ? (
        <Box gap="sm" alignItems="center" flexWrap="wrap">
          {before !== '' && <Text size="title" weight="medium">{before.trim()}</Text>}
          <Box width={Math.max(hint.length, answer.length) + 6}>
            <Input key="answer" placeholder={hint} onSubmit={check} />
          </Box>
          <Text size="title" weight="medium">{after.trim()}</Text>
        </Box>
      ) : (
        <Text size="title" weight="medium">
          {before}
          {given && !right && <Text color={WRONG} strikethrough>{given}</Text>}
          {given && !right && ' '}
          <Text color={quiz ? RIGHT : tint} weight="semibold">{answer}</Text>
          {after}
        </Text>
      )
      // The last ten answers, oldest first; the empty ones are still to come.
      // Drawn, not Boxes: a Box this small only has sharp corners.
      const squares = Array.from({ length: 10 }, (_, i) => {
        const fill = points.last[i] === undefined ? '#88888840' : points.last[i] ? RIGHT : WRONG
        return `<rect x="${i * 15}" width="11" height="11" rx="3.5" fill="${fill}"/>`
      }).join('')
      const { Svg } = $.ui.resolve(e)
      const know = async () => {
        const ids = await learned($)
        await $.store.set(LEARNED, [...new Set([...ids, now.id])])
        await another()
      }
      return (
        <Box flexDirection="column" gap="sm" padding="sm">
          {!asking && <Box>{pill(remark(says, now.id), fill, 'body')}</Box>}
          {sentence}
          {isOther && <Text size="caption" dimColor>“{given}” works too.</Text>}
          {!asking && (
            <Text>
              <Text weight="semibold">{now.title}</Text>
              <Text size="caption" dimColor>  {now.kind}, {now.level}</Text>
            </Text>
          )}
          {!asking && <Text>{now.meaning}</Text>}
          {!asking && <Text size="footnote" dimColor>{now.tip}</Text>}
          <Box gap="sm" alignItems="center" flexWrap="wrap" justifyContent="space-between">
            <Box gap="sm" alignItems="center">
              <Svg
                source={`<svg xmlns="http://www.w3.org/2000/svg" width="146" height="11" viewBox="0 0 146 11">${squares}</svg>`}
                alt={`Your last answers: ${points.last.map(ok => (ok ? 'right' : 'wrong')).join(', ') || 'none yet'}`}
                width={146}
                height={11}
              />
              <Text size="caption" dimColor>{marks}</Text>
              {asking && <Text size="caption" dimColor>Write in the gap, then press Enter</Text>}
            </Box>
            {asking ? (
              <Box gap="sm" alignItems="center">
                <Button key="open" label="Show me" dimColor onPress={() => setOpen(true)} />
                <Button key="mode" label={shown} dimColor onPress={pickMode} />
                {fox}
                {call}
                <Button key="fold" label="Hide" dimColor onPress={fold} />
              </Box>
            ) : (
              <Box gap="sm" alignItems="center">
                <Button key="got-it" label="I know this one" hotkey="g" dimColor onPress={know} />
                <Button key="mode" label={shown} hotkey="m" dimColor onPress={pickMode} />
                {fox}
                {call}
                <Button key="close" label="Hide" hotkey="c" dimColor onPress={close} />
                <Button key="next" label="Next" hotkey="n" variant="primary" onPress={another} />
              </Box>
            )}
          </Box>
        </Box>
      )
    }

    // Room above, unless the window is so short that it would hide a row of the lesson.
    return (
      <Box flexDirection="column" marginTop={e.props.maxRows > 7 ? 1 : 0}>
        <Box>
          {face}
          <Text>
            <Text color={color} bold>{now.title}</Text>
            <Text dimColor>  {now.kind} · {now.level}{verdict && ` · ${marks}`}</Text>
          </Text>
        </Box>
        <Text>{now.meaning}</Text>
        <Text>
          {verdict}
          “{before}
          <Text color={color} bold>{answer}</Text>
          {after}”
        </Text>
        <Text dimColor>{now.tip}</Text>
        <Box gap="sm">
          <Button key="got-it" label="Got it" hotkey="g" variant="primary" onPress={gotIt} />
          <Button key="next" label="Next" hotkey="n" onPress={another} />
          <Button key="close" label="Close" hotkey="c" role="dismiss" onPress={close} />
          <Button key="mode" label={shown} hotkey="m" dimColor onPress={pickMode} />
          {call}
        </Box>
      </Box>
    )
  })
}
