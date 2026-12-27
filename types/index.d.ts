export type LessonId = string
export type Shown = 'mix' | 'lesson' | 'quiz'

declare module 'claude-code' {
  interface PluginState {
    'flow-english-teacher': {
      lesson: LessonId | null // in the band
      isQuiz: boolean // this one shows as a sentence to complete
      isOpen: boolean
      typed: string | null // the answer given to the quiz, null when none was
      mode: Shown // what the person picked, kept in $.store
      seen: LessonId[] // shown this session, so Next does not come back to them
    }
  }
}
