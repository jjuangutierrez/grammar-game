export type Mood = 'idle' | 'happy' | 'sad'

export interface Sentence {
  readonly spanish: string
  /** The first answer is the "main" one, used for hints. */
  readonly acceptedAnswers: readonly string[]
  readonly grammarTip: string
}

/** 'missing' marks a word the player left out (its text is not included, to avoid spoilers). */
export type WordStatus = 'match' | 'wrong' | 'extra' | 'missing'

export interface WordToken {
  readonly word: string
  readonly status: WordStatus
}

/** 'close' = some real overlap with an answer; 'unrelated' = little or none (e.g. "asdf"). */
export type AnswerKind = 'correct' | 'close' | 'unrelated'

export interface AnswerResult {
  readonly kind: AnswerKind
  /** Exactly what the player typed. */
  readonly input: string
  /** Word-by-word comparison (normalized words) against the closest accepted answer. */
  readonly words: readonly WordToken[]
  /** The closest accepted answer, as written in sentences.ts. */
  readonly expected: string
  /** Spoiler-free hint based on the main answer. */
  readonly hint: { readonly wordCount: number; readonly firstWord: string }
  readonly tip: string
}

/** 'answering' allows retries; 'correct' and 'revealed' wait for next(). */
export type SentenceStatus = 'answering' | 'correct' | 'revealed'

export interface GameState {
  readonly sentence: Sentence
  readonly status: SentenceStatus
  /** Wrong attempts on the current sentence. */
  readonly attempts: number
  readonly mood: Mood
  readonly streak: number
  readonly energy: number
  readonly maxEnergy: number
  /** Latest attempt on the current sentence, or null before the first one. */
  readonly lastResult: AnswerResult | null
}
