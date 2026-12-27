import { expect, mock, test } from 'claude-code/testing'

import { NO_SCORE, addAnswer, cloze, grade, isRight, lessons, parseLearner, pick } from '../hooks/lessons'

const BAND = {
  plugin: 'flow-english-teacher',
  component: 'AbovePrompt',
  props: {
    hasSurvey: false,
    isCollapsed: false,
    isWorking: false,
    maxRows: 12,
    bodyColumns: 100,
    scroll: { offset: 0, bodyRows: 12 },
    view: {},
  },
} as const

const B1 = 'Current level: B1\nRecurring mistakes: articles, gerund-infinitive\nEnglish messages so far: 12\n'

test('the button goes round mix, lesson and quiz, and a quiz hides its answer', async ($, on) => {
  mock.store(on)
  on('process.run', () => ({ value: { exitCode: 0, stdout: B1, stderr: '', isStdoutTruncated: false, isStderrTruncated: false } }))
  on('session.start', (_, e) => ({ cwd: e.cwd }))
  await $.session.start({ cwd: '/', surface: 'terminal', isInteractive: true })

  for (const surface of ['terminal', 'desktop'] as const) {
    const ui = await $.ui.mount({ ...BAND, surface })
    const mode = async () => (await ui.find({ key: 'mode' }))?.text
    const line = async () => (await ui.find({ key: 'open' }))?.text ?? ''
    expect(await mode()).toMatch(/mix/)

    await ui.press({ key: 'mode' })
    expect(await mode()).toMatch(/lesson/)
    const first = await line()
    expect(lessons.some(l => first.includes(l.title))).toBe(true)
    await ui.press({ key: 'open' })
    await ui.press({ key: 'next' })
    expect(await ui.find({ key: 'got-it' })).toBeDefined() // a lesson opens at once
    await ui.press({ key: 'got-it' })
    expect(await ui.find({ key: 'got-it' })).toBeUndefined()
    expect((await line()) === first).toBe(false)

    await ui.press({ key: 'mode' })
    expect(await mode()).toMatch(/quiz/)
    expect(await line()).toMatch(/______/)
    await ui.input({ key: 'answer', text: 'nonsense' })
    expect(await ui.find({ type: 'Text', text: /✗ nonsense/ })).toBeDefined()
    await ui.press({ key: 'next' })
    const asked = await line() // folded again, the answer hidden
    const right = lessons.map(l => cloze(l.example)).find(c => asked.includes(`${c.before}______ (${c.hint})${c.after}`))
    await ui.input({ key: 'answer', text: ` ${right?.answer.toUpperCase()} ` })
    expect(await ui.find({ type: 'Text', text: /Correct/ })).toBeDefined()
    await ui.press({ key: 'next' })
    await ui.press({ key: 'open' }) // giving up shows the lesson, with no verdict
    expect(await ui.find({ key: 'got-it' })).toBeDefined()
    expect(await ui.find({ type: 'Text', text: /✗|Correct/ })).toBeUndefined()
    await ui.press({ key: 'close' })

    await ui.press({ key: 'mode' }) // back to mix for the next surface
    await ui.unmount()
  }
})

test('without the binary, a lesson still shows', async ($, on) => {
  mock.store(on)
  on('process.run', () => { throw new Error('ENOENT') })
  on('session.start', (_, e) => ({ cwd: e.cwd }))
  await $.session.start({ cwd: '/', surface: 'terminal', isInteractive: true })
  const ui = await $.ui.mount({ ...BAND, surface: 'terminal' })
  expect(await ui.find({ key: 'open' })).toBeDefined()
  await ui.unmount()
})

test('repeated mistakes come first, then the level, and learned lessons never return', () => {
  const learner = parseLearner(B1)
  expect(learner.level).toBe('B1')
  const tags = new Set<string | undefined>()
  const seen: string[] = []
  const due = lessons.filter(l => l.tag === 'articles' || l.tag === 'gerund-infinitive').length
  for (let i = 0; i < due; i++) {
    const l = pick(learner, [], seen)
    tags.add(l?.tag)
    seen.push(l?.id ?? '')
  }
  expect([...tags].sort().join()).toBe('articles,gerund-infinitive')
  expect(pick(learner, [], seen)?.level).toBe('B1')

  expect(parseLearner('Current level: not known yet, assume B1').level).toBe('B1')
  const all = lessons.map(l => l.id)
  expect(pick(learner, all, [])).toBe(null)
  expect(pick(learner, all.slice(1), all)?.id).toBe(all[0]) // all seen: start over
})

test('every lesson has its own id, and a sentence to complete', () => {
  for (const l of lessons) {
    const c = cloze(l.example)
    expect(c.answer.length * c.hint.length > 0).toBe(true)
    expect(/[{|}]/.test(c.before + c.answer + c.hint + c.after)).toBe(false)
  }
  expect(new Set(lessons.map(l => l.id)).size).toBe(lessons.length)
})

test('contractions, case and punctuation are forgiven, another word is not', () => {
  expect(isRight('do not agree', "don't agree")).toBe(true)
  expect(isRight('I will take', "I'll take")).toBe(true)
  expect(isRight('we are launching', "We're launching")).toBe(true)
  expect(isRight(' Figure  out. ', 'figure out')).toBe(true)
  expect(isRight('play devil’s advocate', "play devil's advocate")).toBe(true)
  expect(isRight('figured out', 'figure out')).toBe(false)
})

test('the grade covers the last 10 answers, the streak stops at a mistake', () => {
  let score = NO_SCORE
  expect(grade(score)).toBe('')
  for (const right of [false, false, ...Array(9).fill(true)]) score = addAnswer(score, right)
  expect(grade(score)).toBe('9/10')
  expect(score.streak).toBe(9)
  expect(addAnswer(score, false).streak).toBe(0)
})
