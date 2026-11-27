import { compareWords, type WordComparison } from './compare'
import { normalizeWords } from './normalize'
import type { AnswerKind, AnswerResult, Sentence } from './types'

/** Below this share of matching words, an answer counts as unrelated. */
const MIN_OVERLAP = 1 / 3

export function checkAnswer(sentence: Sentence, input: string): AnswerResult {
  const words = normalizeWords(input)

  // Find the accepted answer closest to what the player typed.
  let best: { answer: string; comparison: WordComparison; length: number } | null = null
  for (const answer of sentence.acceptedAnswers) {
    const expectedWords = normalizeWords(answer)
    const comparison = compareWords(words, expectedWords)
    if (!best || comparison.distance < best.comparison.distance) {
      best = { answer, comparison, length: expectedWords.length }
    }
  }
  if (!best) throw new Error(`Sentence "${sentence.spanish}" has no accepted answers`)

  const { comparison } = best
  let kind: AnswerKind = 'close'
  if (comparison.distance === 0) kind = 'correct'
  else if (comparison.matches / best.length < MIN_OVERLAP) kind = 'unrelated'

  const mainWords = sentence.acceptedAnswers[0].split(/\s+/)
  return {
    kind,
    input,
    words: comparison.tokens,
    expected: best.answer,
    hint: { wordCount: mainWords.length, firstWord: mainWords[0].replace(/[^\p{L}']/gu, '') },
    tip: sentence.grammarTip,
  }
}
