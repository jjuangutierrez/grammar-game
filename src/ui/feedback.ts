import type { AnswerResult, GameState, WordToken } from '../game'

/** Fills the feedback box for the current state. Uses textContent only (no HTML injection). */
export function renderFeedback(box: HTMLElement, state: GameState): void {
  box.replaceChildren()
  const result = state.lastResult
  box.hidden = result === null
  if (!result) return

  if (state.status === 'correct') {
    box.append(text('p', 'Correct!', 'verdict good'), sideBySide(result))
  } else if (state.status === 'revealed') {
    box.append(text('p', "Here's the answer", 'verdict'), sideBySide(result), text('p', result.tip, 'tip'))
  } else if (result.kind === 'unrelated') {
    const { wordCount, firstWord } = result.hint
    box.append(
      text('p', "That doesn't match the sentence yet.", 'verdict bad'),
      text('p', `Try translating it — hint: ${wordCount} words, starts with "${firstWord}".`),
    )
  } else {
    box.append(
      text('p', 'Almost! Fix the highlighted words and try again.', 'verdict bad'),
      text('p', 'You wrote:', 'label'),
      wordLine(result.words),
      text('p', result.tip, 'tip'),
    )
  }
}

function text(tag: 'p' | 'span', content: string, className = ''): HTMLElement {
  const el = document.createElement(tag)
  el.textContent = content
  if (className) el.className = className
  return el
}

/** Color-coded words; missing words show as a blank so the answer isn't spoiled. */
function wordLine(tokens: readonly WordToken[]): HTMLElement {
  const line = document.createElement('p')
  line.className = 'words'
  for (const token of tokens) {
    const label = token.status === 'missing' ? '___' : token.word
    const span = text('span', label, `word ${token.status}`)
    span.title = token.status
    line.append(span, ' ')
  }
  return line
}

function sideBySide(result: AnswerResult): HTMLElement {
  const grid = document.createElement('div')
  grid.className = 'compare'
  grid.append(column('Your answer', result.input), column('Expected answer', result.expected))
  return grid
}

function column(label: string, value: string): HTMLElement {
  const col = document.createElement('div')
  col.append(text('p', label, 'label'), text('p', value, 'value'))
  return col
}
