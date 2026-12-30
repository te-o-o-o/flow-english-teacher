import { LEVELS } from './lessons'

// The learner's level and habits, from the footers Claude writes under their English.

// Levels and tags only, never the person's sentences: prompts can contain secrets.
export type Entry = { level: string; tags: string[] }

const PLACEMENT = 3 // messages before a first level is given
const WINDOW = 10 // messages between two level changes
const RECENT = 50 // messages in which recurring mistakes are counted

// The footer must close the message, so an example quoted mid-answer is not counted.
const FOOTER = /(?:^|\n)\**📝 EN · ([ABC][12])\**[ \t]*((?:\n+- [^\n]*)*)\s*$/

export function readFooter(message: string): Entry | null {
  const [, level, lines = ''] = FOOTER.exec(message.replaceAll('\r\n', '\n')) ?? []
  return level === undefined ? null : { level, tags: [...lines.matchAll(/\[([a-z0-9-]+)\][ \t]*$/gm)].map(([, tag = '']) => tag) }
}

const median = (log: Entry[]) => log.map(e => LEVELS.indexOf(e.level)).sort((a, b) => a - b)[Math.floor(log.length / 2)] ?? 0

// Moves one step at most per full window, so a single good or bad day does not change
// it. undefined until there is enough to go on.
export function levelOf(log: Entry[]): string | undefined {
  if (log.length < PLACEMENT) {
    return undefined
  }
  let current = median(log.slice(0, PLACEMENT))
  for (let i = PLACEMENT; i + WINDOW <= log.length; i += WINDOW) {
    current += Math.sign(median(log.slice(i, i + WINDOW)) - current)
  }
  return LEVELS[current]
}

// The mistakes made more than once, most frequent first.
export function recurring(log: Entry[]): string[] {
  const count = new Map<string, number>()
  for (const tag of log.slice(-RECENT).flatMap(e => e.tags)) {
    count.set(tag, (count.get(tag) ?? 0) + 1)
  }
  return [...count]
    .filter(([, n]) => n > 1)
    .sort(([a, n], [b, m]) => m - n || a.localeCompare(b))
    .slice(0, 5)
    .map(([tag]) => tag)
}

// What to explain mistakes in. English is skipped: someone who practises it may well have
// set everything to it. It ends up in a prompt: a name or a code, nothing longer.
export function ownLanguage(candidates: string[]): string {
  const names = candidates.map(c => c.split('.')[0]?.trim() ?? '') // fr_FR.UTF-8
  return names.find(c => /^\p{L}[\p{L}\p{M}\p{N} ()_-]{0,39}$/u.test(c) && !/^(c|posix|en([-_].*)?|english.*)$/i.test(c)) ?? ''
}

// rules.md, with what is known of the learner.
export function instructions(rules: string, tags: string[], log: Entry[], language: string): string {
  return `${rules.replace('{tags}', tags.join(', ')).trim()}

## Learner

Current level: ${levelOf(log) ?? 'not known yet, assume B1'}
Recurring mistakes: ${recurring(log).join(', ') || 'none yet'}
English messages so far: ${log.length}${language && `\nOwn language: ${language}`}`
}
