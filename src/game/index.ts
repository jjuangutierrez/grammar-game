// Pure grammar game logic: plain TypeScript only.
// Must not import `three`, `../scene/` or `../ui/`, and must not touch the DOM.
export { createGame } from './game'
export type { Game } from './game'
export { SENTENCES } from './sentences'
export type {
  AnswerKind,
  AnswerResult,
  GameState,
  Mood,
  Sentence,
  SentenceStatus,
  WordStatus,
  WordToken,
} from './types'
