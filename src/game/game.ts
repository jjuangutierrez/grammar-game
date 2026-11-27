import { checkAnswer } from './check'
import type { AnswerResult, GameState, Mood, Sentence, SentenceStatus } from './types'

const MAX_ENERGY = 3

export interface Game {
  getState(): GameState
  /** Checks an attempt. Wrong answers keep the same sentence so the player can retry. */
  submitAnswer(text: string): AnswerResult
  /** Gives up on the current sentence (only after at least one wrong attempt). */
  reveal(): void
  /** Moves on, but only after a correct answer or a reveal. */
  next(): void
}

export function createGame(sentences: readonly Sentence[]): Game {
  if (sentences.length === 0) throw new Error('createGame needs at least one sentence')

  let index = 0
  let status: SentenceStatus = 'answering'
  let attempts = 0
  let mood: Mood = 'idle'
  let streak = 0
  let energy = MAX_ENERGY
  let lastResult: AnswerResult | null = null

  return {
    getState() {
      return {
        sentence: sentences[index],
        status,
        attempts,
        mood,
        streak,
        energy,
        maxEnergy: MAX_ENERGY,
        lastResult,
      }
    },

    submitAnswer(text) {
      if (status !== 'answering' && lastResult) return lastResult

      const result = checkAnswer(sentences[index], text)
      if (result.kind === 'correct') {
        status = 'correct'
        streak += 1
        energy = Math.min(MAX_ENERGY, energy + 1)
        mood = 'happy'
      } else {
        attempts += 1
        streak = 0
        energy = Math.max(0, energy - 1)
        mood = 'sad'
      }
      lastResult = result
      return result
    },

    reveal() {
      if (status !== 'answering' || attempts === 0) return
      status = 'revealed'
      streak = 0
    },

    next() {
      if (status === 'answering') return
      index = (index + 1) % sentences.length
      status = 'answering'
      attempts = 0
      mood = 'idle'
      lastResult = null
    },
  }
}
