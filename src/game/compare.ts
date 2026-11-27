import type { WordToken } from './types'

export interface WordComparison {
  readonly tokens: WordToken[]
  /** Word-level edit distance: 0 means identical. */
  readonly distance: number
  /** How many words line up exactly. */
  readonly matches: number
}

/** Aligns the player's words with the expected words (word-level edit distance). */
export function compareWords(actual: readonly string[], expected: readonly string[]): WordComparison {
  const n = actual.length
  const m = expected.length

  // d[i][j] = edits needed to turn the first i actual words into the first j expected words.
  const d: number[][] = []
  for (let i = 0; i <= n; i++) {
    d.push([])
    for (let j = 0; j <= m; j++) {
      if (i === 0 || j === 0) d[i].push(i + j)
      else {
        const same = actual[i - 1] === expected[j - 1] ? 0 : 1
        d[i].push(Math.min(d[i - 1][j - 1] + same, d[i - 1][j] + 1, d[i][j - 1] + 1))
      }
    }
  }

  // Walk back from the end to label each word.
  const tokens: WordToken[] = []
  let matches = 0
  let i = n
  let j = m
  while (i > 0 || j > 0) {
    if (i > 0 && j > 0 && actual[i - 1] === expected[j - 1] && d[i][j] === d[i - 1][j - 1]) {
      tokens.push({ word: actual[i - 1], status: 'match' })
      matches++
      i--
      j--
    } else if (j > 0 && d[i][j] === d[i][j - 1] + 1) {
      // On ties, mark the gap here so earlier words pair up (e.g. "she have dog" → "have" is wrong).
      tokens.push({ word: '', status: 'missing' })
      j--
    } else if (i > 0 && j > 0 && d[i][j] === d[i - 1][j - 1] + 1) {
      tokens.push({ word: actual[i - 1], status: 'wrong' })
      i--
      j--
    } else {
      tokens.push({ word: actual[i - 1], status: 'extra' })
      i--
    }
  }

  return { tokens: tokens.reverse(), distance: d[n][m], matches }
}
