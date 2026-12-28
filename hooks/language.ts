import { french } from './french'
import { lessons } from './lessons'
import type { Lesson } from './lessons'

// The learner's own language. Lessons up to B1 are explained in it, as rules.md does for
// corrections. English and French are written by hand; any other language is translated
// once by Claude, then kept.
export type Words = { title?: string; meaning: string; tip: string; hint?: string }

const basic = lessons.filter(l => l.level === 'A2' || l.level === 'B1')

// Reads the line printed by `flow-english-teacher` (summary, in main.go). '' is unknown.
export const parseLanguage = (text: string): string => /^Own language: (.+)$/m.exec(text)?.[1]?.trim() ?? ''

export const isFrench = (language: string): boolean => /^(fr([-_]|$)|french|français)/i.test(language)

// undefined: this language has to be translated. An unknown one stays in English.
export const byHand = (language: string): Record<string, Words> | undefined => (language === '' ? {} : isFrench(language) ? french : undefined)

export function inWords(lesson: Lesson, words: Words | undefined): Lesson {
  if (words === undefined) {
    return lesson
  }
  const { title = lesson.title, meaning, tip, hint } = words
  // A brace or a bar in a hint would break the {answer|hint} it goes in.
  const example = hint === undefined ? lesson.example : lesson.example.replace(/\|.+\}/, () => `|${hint.replace(/[{}|]/g, '/')}}`)
  return { ...lesson, title, meaning, tip, example }
}

const BATCH = 22 // lessons in one request: a reply cut short costs only its own

export function missing(done: Record<string, Words>): Lesson[][] {
  const left = basic.filter(l => done[l.id] === undefined)
  return Array.from({ length: Math.ceil(left.length / BATCH) }, (_, i) => left.slice(i * BATCH, (i + 1) * BATCH))
}

export function request(language: string, batch: Lesson[]): string {
  const source = batch.map(({ id, title, meaning, tip, example }) => ({ id, title, meaning, tip, hint: /\|(.+)\}/.exec(example)?.[1], example }))
  return `These are short lessons for developers who learn English. Their own language is: ${language}.
Translate "meaning", "tip" and "hint" into that language, short and natural, for a beginner.
- Keep in English every English word, form or sentence being taught or quoted, such as "have + participle" or "Not \\"I am agree\\"".
- "hint" helps to guess the part in braces in "example": give what it means in that language. When it is only a base form to conjugate, or forms to choose from ("fix", "is / are"), keep it as it is. Never give the answer itself.
- "title" and "example" are there for context: do not return them.
Answer with one JSON object only: {"<id>": {"meaning": "...", "tip": "...", "hint": "..."}}

${JSON.stringify(source)}`
}

// A model wrote it: keep only what has the right shape.
export function readWords(reply: string, batch: Lesson[]): Record<string, Words> {
  let all: Record<string, Partial<Record<keyof Words, unknown>> | null>
  try {
    all = JSON.parse(reply.slice(reply.indexOf('{'), reply.lastIndexOf('}') + 1))
  } catch {
    return {}
  }
  const text = (value: unknown) => (typeof value === 'string' && value.trim() !== '' && value.length < 400 ? value.trim() : undefined)
  const found: Record<string, Words> = {}
  for (const { id } of batch) {
    const meaning = text(all[id]?.meaning)
    const tip = text(all[id]?.tip)
    const hint = text(all[id]?.hint)
    if (meaning !== undefined && tip !== undefined) {
      found[id] = { meaning, tip, ...(hint !== undefined && { hint }) }
    }
  }
  return found
}
