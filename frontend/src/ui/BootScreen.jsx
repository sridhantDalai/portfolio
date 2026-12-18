import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { useProgress } from '@react-three/drei'
import { setSound, sfx } from '../lib/sfx'

const LINES = [
  'SRIDHANT-OS v2.6 // BIOS CHECK ............ OK',
  'MOUNTING /world/synthwave-grid ........... OK',
  'SUMMONING phoenix companion .............. OK',
  'SYNCING quest log with github.com ........ OK',
  'CALIBRATING neon sun ..................... OK',
  'ALL SYSTEMS NOMINAL. PLAYER 1 DETECTED.',
]

export default function BootScreen({ onStart }) {
  const { progress, active } = useProgress()
  const [lines, setLines] = useState(0)
  const [shown, setShown] = useState(0)
  const [leaving, setLeaving] = useState(false)

  useEffect(() => {
    if (lines >= LINES.length) return
    const t = setTimeout(() => setLines((l) => l + 1), 260 + Math.random() * 200)
    return () => clearTimeout(t)
  }, [lines])

  // smooth displayed progress; also completes if nothing needed loading
  useEffect(() => {
    const target = active ? progress : 100
    const id = setInterval(() => {
      setShown((s) => (s >= target ? s : Math.min(target, s + 2.5)))
    }, 30)
    return () => clearInterval(id)
  }, [progress, active])

  const ready = shown >= 100 && lines >= LINES.length

  const start = (withSound) => {
    if (!ready || leaving) return
    setSound(withSound)
    sfx.start()
    setTimeout(sfx.warp, 250)
    setLeaving(true)
    setTimeout(onStart, 900)
  }

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Enter' || e.key === ' ') start(true)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })

  return (
    <AnimatePresence>
      {!leaving ? (
        <motion.div
          key="boot"
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-void/90 px-6 backdrop-blur-sm scanlines"
        >
          <div className="w-full max-w-2xl">
            <div className="mb-8 min-h-[11rem] font-mono text-[0.68rem] leading-6 text-cyan/80 sm:text-xs">
              {LINES.slice(0, lines).map((l, i) => (
                <motion.div key={i} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }}>
                  <span className="text-pink">&gt;</span> {l}
                </motion.div>
              ))}
              {lines < LINES.length && <span className="blink">█</span>}
            </div>

            <motion.h1
              initial={{ opacity: 0, scale: 0.8, filter: 'blur(20px)' }}
              animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
              transition={{ duration: 1.2, ease: [0.2, 0.8, 0.2, 1] }}
              className="text-center font-display text-[clamp(2.6rem,11vw,6.5rem)] font-black leading-none tracking-tight"
            >
              <span className="chrome-text glitch" data-text="SRIDHANT">
                SRIDHANT
              </span>
            </motion.h1>
            <p className="mt-3 text-center font-pixel text-[0.6rem] tracking-[0.35em] text-pink neon-pink sm:text-xs">
              THE PORTFOLIO · A GAME
            </p>

            <div className="mx-auto mt-10 max-w-md">
              <div className="mb-2 flex justify-between font-pixel text-[0.55rem] text-dim">
                <span>LOADING WORLD</span>
                <span>{Math.floor(shown)}%</span>
              </div>
              <div className="h-3 w-full overflow-hidden border border-cyan/40 p-[2px]">
                <div
                  className="h-full bg-gradient-to-r from-cyan via-pink to-amber transition-[width] duration-100"
                  style={{ width: `${shown}%`, boxShadow: '0 0 18px #ff2bd6' }}
                />
              </div>
            </div>

            <div className="mt-10 flex min-h-[7rem] flex-col items-center gap-5">
              {ready && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex flex-col items-center gap-5"
                >
                  <button
                    onClick={() => start(true)}
                    className="blink font-pixel text-sm text-amber sm:text-base"
                    style={{ textShadow: '0 0 16px #ffd23d' }}
                  >
                    ▶ PRESS START
                  </button>
                  <button
                    onClick={() => start(false)}
                    className="font-pixel text-[0.55rem] text-dim underline-offset-4 hover:text-ink hover:underline"
                  >
                    start muted
                  </button>
                </motion.div>
              )}
            </div>
          </div>
          <p className="absolute bottom-5 font-mono text-[0.65rem] text-dim/60">
            best with sound · scroll to travel · ↑↑↓↓←→←→BA
          </p>
        </motion.div>
      ) : (
        <motion.div
          key="flash"
          initial={{ opacity: 1 }}
          animate={{ opacity: 0 }}
          transition={{ duration: 0.9 }}
          className="pointer-events-none fixed inset-0 z-[100] bg-white mix-blend-screen"
        />
      )}
    </AnimatePresence>
  )
}
