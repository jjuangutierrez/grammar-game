// HTML/CSS overlays (DOM). May import *types* from `../game/`.
// Must not import `three` or `../scene/`. Receives callbacks from main.ts for user input.
export { createOverlay } from './overlay'
export type { Overlay, OverlayCallbacks } from './overlay'
