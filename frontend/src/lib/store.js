import { useSyncExternalStore } from 'react'

/* Mutable per-frame state shared between the DOM and the WebGL world.
   Read inside useFrame — never triggers React renders. */
const mq = (q) => typeof window !== 'undefined' && window.matchMedia(q).matches

export const store = {
  f: 0, // fractional section index the camera is travelling through
  progress: 0, // 0..1 page scroll
  vel: 0, // smoothed scroll velocity
  pointer: { x: 0, y: 0 },
  hoverProject: -1,
  hoverPortal: -1,
  hoverLang: -1,
  vaultHit: 0,
  burst: 0,
  isMobile: mq('(max-width: 768px)'),
  reducedMotion: mq('(prefers-reduced-motion: reduce)'),
}

/* Tiny signals for the few values React UI cares about. */
export function createSignal(initial) {
  let value = initial
  const listeners = new Set()
  return {
    get: () => value,
    set: (next) => {
      const v = typeof next === 'function' ? next(value) : next
      if (Object.is(v, value)) return
      value = v
      listeners.forEach((l) => l())
    },
    subscribe: (l) => {
      listeners.add(l)
      return () => listeners.delete(l)
    },
  }
}

export function useSignal(signal) {
  return useSyncExternalStore(signal.subscribe, signal.get, signal.get)
}

export const activeSection = createSignal(0)
export const scrollProgress = createSignal(0)
export const toasts = createSignal([])
export const soundOn = createSignal(false)
export const godMode = createSignal(false)

let toastId = 0
const unlocked = new Set()
export function unlock(key, title, sub) {
  if (unlocked.has(key)) return
  unlocked.add(key)
  const id = ++toastId
  toasts.set((t) => [...t, { id, title, sub }])
  setTimeout(() => toasts.set((t) => t.filter((x) => x.id !== id)), 3800)
}
