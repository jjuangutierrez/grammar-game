import type { GameState } from '../game'
import { renderFeedback } from './feedback'
import './overlay.css'

export interface OverlayCallbacks {
  onSubmit(text: string): void
  onReveal(): void
  onNext(): void
}

export interface Overlay {
  render(state: GameState): void
}

const TEMPLATE = `
  <header class="top">
    <div class="hud">
      <span class="hearts"></span>
      <span class="streak"></span>
    </div>
    <p class="prompt" lang="es"></p>
  </header>
  <section class="panel">
    <div class="feedback" aria-live="polite" hidden></div>
    <form class="answer">
      <input type="text" placeholder="Type the English sentence…"
        autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Your answer" />
      <button type="submit">Check</button>
    </form>
    <div class="actions">
      <button type="button" class="reveal secondary" hidden>Reveal / Skip</button>
      <button type="button" class="next" hidden>Next</button>
    </div>
  </section>
`

function find<T extends Element>(root: Element, selector: string): T {
  const el = root.querySelector<T>(selector)
  if (!el) throw new Error(`Overlay is missing ${selector}`)
  return el
}

export function createOverlay(container: HTMLElement, callbacks: OverlayCallbacks): Overlay {
  const root = document.createElement('div')
  root.className = 'overlay'
  root.innerHTML = TEMPLATE
  container.appendChild(root)

  const hearts = find<HTMLElement>(root, '.hearts')
  const streak = find<HTMLElement>(root, '.streak')
  const prompt = find<HTMLElement>(root, '.prompt')
  const feedback = find<HTMLElement>(root, '.feedback')
  const form = find<HTMLFormElement>(root, '.answer')
  const input = find<HTMLInputElement>(root, '.answer input')
  const revealButton = find<HTMLButtonElement>(root, '.reveal')
  const nextButton = find<HTMLButtonElement>(root, '.next')

  // The <form> handles both the Check button and Enter inside the input.
  form.addEventListener('submit', (event) => {
    event.preventDefault()
    if (input.value.trim() === '') return
    callbacks.onSubmit(input.value)
  })
  revealButton.addEventListener('click', () => callbacks.onReveal())
  nextButton.addEventListener('click', () => callbacks.onNext())

  // Enter anywhere advances while "Next" is showing (a focused Next button handles itself).
  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Enter' || event.repeat || nextButton.hidden) return
    if (event.target === nextButton) return
    event.preventDefault()
    callbacks.onNext()
  })

  return {
    render(state) {
      hearts.textContent = '♥'.repeat(state.energy) + '♡'.repeat(state.maxEnergy - state.energy)
      hearts.setAttribute('aria-label', `Energy ${state.energy} of ${state.maxEnergy}`)
      streak.textContent = `Streak: ${state.streak}`
      prompt.textContent = state.sentence.spanish
      renderFeedback(feedback, state)

      const answering = state.status === 'answering'
      form.hidden = !answering
      revealButton.hidden = !(answering && state.attempts > 0)
      nextButton.hidden = answering

      if (!answering) {
        nextButton.focus()
        return
      }
      // New sentence: empty box. Retry: keep what they typed so they can edit it.
      if (state.lastResult === null) input.value = ''
      input.focus()
    },
  }
}
