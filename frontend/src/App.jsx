import { useEffect, useState } from 'react'
import Lenis from 'lenis'
import World from './three/World'
import BootScreen from './ui/BootScreen'
import HUD, { Cursor } from './ui/HUD'
import { ZONES } from './lib/zones'
import Hero from './sections/Hero'
import Player from './sections/Player'
import Quests from './sections/Quests'
import Arsenal from './sections/Arsenal'
import { Credits, Party, Vault } from './sections/Endgame'
import { useGithubRepos } from './hooks/useGithubRepos'
import { activeSection, godMode, scrollProgress, store, unlock, useSignal } from './lib/store'
import { sfx } from './lib/sfx'

const ACHIEVEMENTS = {
  1: ['Met the Developer', 'Opened the player profile'],
  2: ['Quest Seeker', 'Found the quest log'],
  3: ['Loot Inspector', 'Checked the inventory'],
  4: ['Vault Hunter', 'Reached the locked zone'],
  5: ['Portal Master', 'Reached multiplayer'],
  6: ['Speedrunner', 'Finished the whole game'],
}

/* Darkens the 3D world behind text-heavy levels; lighter where the scene is the star. */
const SCRIM = [0.15, 0.62, 0.66, 0.55, 0.4, 0.35, 0.55]
function Scrim() {
  const section = useSignal(activeSection)
  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-[5] transition-opacity duration-700"
      style={{
        opacity: SCRIM[section] ?? 0.5,
        background:
          'radial-gradient(ellipse 120% 90% at 50% 45%, rgba(5,1,15,0.55) 0%, rgba(5,1,15,0.85) 70%, rgba(5,1,15,0.95) 100%)',
      }}
    />
  )
}

const KONAMI = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a']

/* Maps page scroll onto a fractional section index the camera follows. */
function useScrollJourney(enabled) {
  useEffect(() => {
    if (!enabled) return
    let anchors = []
    const measure = () => {
      const vh = window.innerHeight
      const max = Math.max(document.documentElement.scrollHeight - vh, 1)
      const els = [...document.querySelectorAll('[data-section]')]
      anchors = els.map((el) => {
        const top = el.getBoundingClientRect().top + window.scrollY
        const h = el.offsetHeight
        // camera arrives once the section fills the screen (or is centred if short)
        return Math.min(Math.max(top + Math.min(h - vh, vh * 0.35) * 0.5, 0), max)
      })
      anchors[0] = 0
      anchors[anchors.length - 1] = max
      for (let i = 1; i < anchors.length; i++) anchors[i] = Math.max(anchors[i], anchors[i - 1] + 1)
      update()
    }
    const update = () => {
      const y = window.scrollY
      let f = 0
      for (let i = 0; i < anchors.length - 1; i++) {
        if (y >= anchors[i]) f = i + Math.min((y - anchors[i]) / (anchors[i + 1] - anchors[i]), 1)
      }
      store.f = f
      const max = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1)
      store.progress = y / max
      scrollProgress.set(Math.round(store.progress * 100) / 100)
      const sec = Math.min(Math.round(f), ZONES.length - 1)
      activeSection.set(sec)
      if (ACHIEVEMENTS[sec]) {
        const [t, s] = ACHIEVEMENTS[sec]
        unlock(`zone-${sec}`, t, s)
      }
    }
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(document.body)
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', measure)
    return () => {
      ro.disconnect()
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', measure)
    }
  }, [enabled])
}

export default function App() {
  const [phase, setPhase] = useState('boot')
  const [lenis, setLenis] = useState(null)
  const { repos, status } = useGithubRepos()
  const playing = phase === 'play'

  // lock scroll until the player presses start
  useEffect(() => {
    document.body.classList.toggle('locked', !playing)
    if (!playing) window.scrollTo(0, 0)
  }, [playing])

  useEffect(() => {
    if (!playing) return
    const l = new Lenis({ duration: 1.25, smoothWheel: true, wheelMultiplier: 0.9, touchMultiplier: 1.4 })
    let raf
    const loop = (t) => {
      l.raf(t)
      store.vel += (l.velocity - store.vel) * 0.12
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)
    // eslint-disable-next-line react-hooks/set-state-in-effect -- lenis instance is created once per play session
    setLenis(l)
    return () => {
      cancelAnimationFrame(raf)
      l.destroy()
    }
  }, [playing])

  useScrollJourney(playing)

  // pointer parallax + konami code
  useEffect(() => {
    const move = (e) => {
      store.pointer.x = (e.clientX / window.innerWidth) * 2 - 1
      store.pointer.y = -((e.clientY / window.innerHeight) * 2 - 1)
    }
    let seq = []
    const key = (e) => {
      seq = [...seq, e.key.length === 1 ? e.key.toLowerCase() : e.key].slice(-KONAMI.length)
      if (seq.join() === KONAMI.join()) {
        const on = !godMode.get()
        godMode.set(on)
        sfx.unlock()
        unlock(`god-${on}`, on ? 'GOD MODE ENABLED' : 'God mode off', on ? 'The world shifts its colours…' : 'Back to normal')
        seq = []
      }
    }
    window.addEventListener('pointermove', move, { passive: true })
    window.addEventListener('keydown', key)
    return () => {
      window.removeEventListener('pointermove', move)
      window.removeEventListener('keydown', key)
    }
  }, [])

  return (
    <>
      <World />
      {playing && <Scrim />}
      {phase === 'boot' && <BootScreen onStart={() => setPhase('play')} />}
      {playing && (
        <>
          <HUD lenis={lenis} />
          <Cursor />
        </>
      )}
      <main className={`relative z-10 transition-opacity duration-700 ${playing ? 'opacity-100' : 'pointer-events-none opacity-0'}`}>
        {playing && (
          <>
            <Hero repos={repos} lenis={lenis} />
            <Player repos={repos} />
            <Quests repos={repos} status={status} />
            <Arsenal repos={repos} />
            <Vault />
            <Party />
            <Credits lenis={lenis} />
          </>
        )}
      </main>
    </>
  )
}
