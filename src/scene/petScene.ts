import * as THREE from 'three'
import type { Mood } from '../game'

export interface PetScene {
  /** Plays a short reaction for 'happy' / 'sad'; 'idle' returns the pet to rest. */
  setMood(mood: Mood): void
}

const BASE_COLOR = new THREE.Color(0x4f9dff)
const HAPPY_COLOR = new THREE.Color(0x5ee08a)
const SAD_COLOR = new THREE.Color(0xff7a45)
const REACTION_SECONDS = 0.8

export function createPetScene(container: HTMLElement): PetScene {
  const scene = new THREE.Scene()
  scene.background = new THREE.Color(0x202530)

  const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 100)
  camera.position.set(0, 1.2, 4)
  camera.lookAt(0, 0, 0)

  const renderer = new THREE.WebGLRenderer({ antialias: true })
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
  renderer.setSize(window.innerWidth, window.innerHeight)
  container.appendChild(renderer.domElement)

  scene.add(new THREE.AmbientLight(0xffffff, 0.4))
  const sun = new THREE.DirectionalLight(0xffffff, 2)
  sun.position.set(3, 5, 2)
  scene.add(sun)

  const material = new THREE.MeshStandardMaterial({ color: BASE_COLOR })
  const pet = new THREE.Mesh(new THREE.BoxGeometry(1, 1, 1), material)
  scene.add(pet)

  window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight
    camera.updateProjectionMatrix()
    renderer.setSize(window.innerWidth, window.innerHeight)
  })

  // Current reaction: which mood, and how many seconds it has been playing.
  let reaction: { mood: Mood; elapsed: number } | null = null

  const timer = new THREE.Timer()
  renderer.setAnimationLoop((time) => {
    timer.update(time)
    const dt = timer.getDelta()
    const t = timer.getElapsed()

    // Idle: slow turn and a gentle bob.
    pet.rotation.y += 0.4 * dt
    pet.position.set(0, Math.sin(t * 2) * 0.05, 0)
    pet.rotation.z = 0
    material.color.copy(BASE_COLOR)

    if (reaction) {
      reaction.elapsed += dt
      const p = Math.min(reaction.elapsed / REACTION_SECONDS, 1) // 0 → 1
      const fade = 1 - p

      if (reaction.mood === 'happy') {
        pet.position.y += Math.abs(Math.sin(p * Math.PI * 2)) * 0.5 * fade // two hops
        material.color.lerp(HAPPY_COLOR, fade)
      } else if (reaction.mood === 'sad') {
        pet.position.x = Math.sin(p * Math.PI * 6) * 0.15 * fade // shake
        pet.rotation.z = Math.sin(p * Math.PI * 6) * 0.25 * fade // tilt
        material.color.lerp(SAD_COLOR, fade)
      }

      if (p >= 1) reaction = null
    }

    renderer.render(scene, camera)
  })

  return {
    setMood(mood) {
      reaction = mood === 'idle' ? null : { mood, elapsed: 0 }
    },
  }
}
