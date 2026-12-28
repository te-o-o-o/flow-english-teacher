export type LessonId = string
export type Score = { last: boolean[]; streak: number } // the last 10 quiz answers, and right ones in a row
export type Words = { title?: string; meaning: string; tip: string; hint?: string }
export type Talk = {
  id: LessonId
  kind: 'tense' | 'irregular verb' | 'phrasal verb' | 'construction' | 'expression'
  level: 'A2' | 'B1' | 'B2' | 'C1'
  title: string
  meaning: string
  example: string
  tip: string
  tag?: string
  also?: string[]
}
export type Shown = 'mix' | 'lesson' | 'quiz'

declare module 'claude-code' {
  interface PluginState {
    'flow-english-teacher': {
      lesson: LessonId | null // in the band
      isQuiz: boolean // this one shows as a sentence to complete
      isOpen: boolean
      isUnfolded: boolean // the desktop app starts folded, behind an icon
      hasIcon: boolean // false until the icon says it shows: a pill stands in
      isStill: boolean // the system asks for less motion, says the icon
      moves: boolean // the fox moves all the same, unless calmed; kept in $.store
      score: Score // kept in $.store
      typed: string | null // the answer given to the quiz, null when none was
      mode: Shown // what the person picked, kept in $.store
      words: Record<LessonId, Words> // explanations in the learner's language; English where missing
      talk: Talk[] // lessons drawn from the conversations, kept in $.store
      waiting: LessonId | null // the last of them, until it is opened: the fox calls
      seen: LessonId[] // shown this session, so Next does not come back to them
    }
  }
}
