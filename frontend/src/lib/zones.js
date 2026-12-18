import { sfx } from './sfx'

export const ZONES = [
  { id: 'start', name: 'SPAWN POINT' },
  { id: 'player', name: 'PLAYER PROFILE' },
  { id: 'quests', name: 'QUEST LOG' },
  { id: 'arsenal', name: 'ARSENAL' },
  { id: 'vault', name: 'THE VAULT' },
  { id: 'party', name: 'MULTIPLAYER' },
  { id: 'credits', name: 'CREDITS' },
]

export function goTo(id, lenis) {
  const el = document.getElementById(id)
  if (!el) return
  sfx.warp()
  if (lenis) lenis.scrollTo(el, { duration: 2.2, easing: (t) => 1 - Math.pow(1 - t, 4) })
  else el.scrollIntoView({ behavior: 'smooth' })
}
