import './style.css'
import { createGame, SENTENCES } from './game'
import { createPetScene } from './scene'
import { createOverlay } from './ui'

const app = document.querySelector<HTMLDivElement>('#app')
if (!app) throw new Error('Missing #app element in index.html')

const game = createGame(SENTENCES)
const pet = createPetScene(app)
const overlay = createOverlay(app, {
  onSubmit(text) {
    game.submitAnswer(text)
    pet.setMood(game.getState().mood)
    overlay.render(game.getState())
  },
  onReveal() {
    game.reveal()
    overlay.render(game.getState())
  },
  onNext() {
    game.next()
    pet.setMood(game.getState().mood)
    overlay.render(game.getState())
  },
})

overlay.render(game.getState())
