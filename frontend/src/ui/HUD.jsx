import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { activeSection, scrollProgress, soundOn, toasts, useSignal } from '../lib/store'
import { setSound, sfx } from '../lib/sfx'
import { ZONES, goTo } from '../lib/zones'

export default function HUD({ lenis }) {
  const section = useSignal(activeSection)
  const progress = useSignal(scrollProgress)
  const sound = useSignal(soundOn)
  const [menu, setMenu] = useState(false)

  return (
    <>
      <div aria-hidden className="hud-fade pointer-events-none fixed inset-x-0 top-0 z-40 h-24 sm:h-28" />
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.4, duration: 0.8, ease: [0.2, 0.8, 0.2, 1] }}
        className="fixed inset-x-0 top-0 z-50 flex items-start justify-between gap-3 p-3 sm:p-5"
      >
        <button
          onClick={() => goTo('start', lenis)}
          onPointerEnter={sfx.hover}
          className="panel flex items-center gap-3 py-2 pr-4 pl-2 [--notch:10px]"
        >
          <div className="relative h-10 w-10 shrink-0 overflow-hidden bg-gradient-to-br from-cyan/40 to-pink/40 sm:h-11 sm:w-11">
            <img src="/img/avatar-pixel.png" alt="" className="h-full w-full object-cover object-top [image-rendering:pixelated]" />
          </div>
          <div className="text-left">
            <div className="flex items-center gap-2 font-pixel text-[0.55rem] text-ink sm:text-[0.62rem]">
              <span className="text-pink">P1</span> SRIDHANT
              <span className="hidden text-lime sm:inline">LV.{section + 1}</span>
            </div>
            <div className="mt-1.5 flex items-center gap-2">
              <div className="xp-bar relative h-2 w-24 overflow-hidden sm:w-40">
                <div
                  className="absolute inset-y-0 left-0 bg-gradient-to-r from-lime via-cyan to-pink"
                  style={{ width: `${Math.max(progress * 100, 2)}%`, boxShadow: '0 0 10px #22e6ff' }}
                />
              </div>
              <span className="font-mono text-[0.6rem] text-dim">{Math.round(progress * 100)}xp</span>
            </div>
          </div>
        </button>

        <div className="flex items-center gap-2">
          <div className="panel hidden px-4 py-3 font-pixel text-[0.55rem] text-cyan md:block [--notch:10px]">
            ZONE ▸ <span className="text-ink">{ZONES[section]?.name}</span>
          </div>
          <button
            aria-label={sound ? 'Mute sound' : 'Enable sound'}
            onClick={() => {
              setSound(!sound)
              setTimeout(sfx.click, 30)
            }}
            onPointerEnter={sfx.hover}
            className="panel grid h-11 w-11 place-items-center [--notch:10px]"
          >
            <SoundBars on={sound} />
          </button>
          <button
            aria-label="Open level select"
            onClick={() => {
              sfx.click()
              setMenu(true)
            }}
            onPointerEnter={sfx.hover}
            className="panel grid h-11 w-11 place-items-center [--notch:10px]"
          >
            <span className="grid grid-cols-2 gap-1">
              {[0, 1, 2, 3].map((i) => (
                <span key={i} className="h-1.5 w-1.5 bg-cyan" />
              ))}
            </span>
          </button>
        </div>
      </motion.header>

      {/* minimap rail */}
      <nav className="fixed top-1/2 left-3 z-40 hidden -translate-y-1/2 flex-col gap-4 xl:flex" aria-label="Zones">
        {ZONES.map((z, i) => (
          <button
            key={z.id}
            onClick={() => goTo(z.id, lenis)}
            onPointerEnter={sfx.hover}
            className="group flex items-center gap-3"
          >
            <span
              className={`block h-3 w-3 rotate-45 border transition-all duration-300 ${
                section === i
                  ? 'scale-125 border-pink bg-pink shadow-[0_0_14px_#ff2bd6]'
                  : i < section
                    ? 'border-cyan bg-cyan/40'
                    : 'border-dim/60'
              }`}
            />
            <span
              className={`font-pixel text-[0.58rem] whitespace-nowrap transition-all duration-300 ${
                'pointer-events-none bg-void/95 px-2 py-1 text-ink opacity-0 shadow-[0_0_0_1px_#22e6ff55] group-hover:opacity-100 group-focus-visible:opacity-100'
              }`}
            >
              {z.name}
            </span>
          </button>
        ))}
      </nav>

      <AnimatePresence>
        {menu && <LevelSelect lenis={lenis} current={section} onClose={() => setMenu(false)} />}
      </AnimatePresence>
      <Toasts />
    </>
  )
}

function SoundBars({ on }) {
  return (
    <span className="flex h-4 items-end gap-[3px]">
      {[0, 1, 2, 3].map((i) => (
        <span
          key={i}
          className="w-[3px] bg-cyan"
          style={{
            height: on ? undefined : 3,
            animation: on ? `eq 0.${6 + i}s ease-in-out ${i * 0.1}s infinite alternate` : 'none',
          }}
        />
      ))}
      <style>{`@keyframes eq{from{height:3px}to{height:16px}}`}</style>
    </span>
  )
}

function LevelSelect({ lenis, current, onClose }) {
  const first = useRef(null)
  useEffect(() => {
    first.current?.focus()
    const k = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', k)
    return () => window.removeEventListener('keydown', k)
  }, [onClose])
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[60] flex items-center justify-center bg-void/80 p-5 backdrop-blur-xl scanlines"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Level select"
    >
      <motion.div
        initial={{ scale: 0.9, y: 30 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.95, opacity: 0 }}
        className="panel w-full max-w-lg p-6 sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-6 flex items-center justify-between font-pixel text-xs text-cyan">
          <span>LEVEL SELECT</span>
          <button onClick={onClose} className="text-dim hover:text-pink" aria-label="Close">
            ✕
          </button>
        </div>
        <ul className="space-y-2">
          {ZONES.map((z, i) => (
            <li key={z.id}>
              <button
                ref={i === 0 ? first : undefined}
                onPointerEnter={sfx.hover}
                onClick={() => {
                  onClose()
                  setTimeout(() => goTo(z.id, lenis), 150)
                }}
                className={`group flex w-full items-center justify-between px-4 py-3 text-left transition-colors ${
                  current === i ? 'bg-pink/20 text-ink' : 'text-dim hover:bg-cyan/10 hover:text-ink'
                }`}
              >
                <span className="flex items-center gap-4">
                  <span className="font-pixel text-[0.6rem] text-pink">{String(i + 1).padStart(2, '0')}</span>
                  <span className="font-display text-lg font-bold tracking-wide">{z.name}</span>
                </span>
                <span className="font-pixel text-[0.55rem] opacity-0 transition-opacity group-hover:opacity-100">
                  {i < current ? 'CLEARED' : i === current ? 'HERE' : 'GO ▶'}
                </span>
              </button>
            </li>
          ))}
        </ul>
      </motion.div>
    </motion.div>
  )
}

function Toasts() {
  const list = useSignal(toasts)
  return (
    <div className="pointer-events-none fixed right-3 bottom-3 z-[70] flex flex-col items-end gap-3 sm:right-5 sm:bottom-5">
      <AnimatePresence>
        {list.map((t) => (
          <motion.div
            key={t.id}
            initial={{ x: 140, opacity: 0, scale: 0.8 }}
            animate={{ x: 0, opacity: 1, scale: 1 }}
            exit={{ x: 140, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 260, damping: 22 }}
            className="panel flex items-center gap-4 py-3 pr-5 pl-3 [--c1:#ffd23d] [--notch:12px]"
          >
            <div className="grid h-11 w-11 place-items-center bg-amber/20 text-2xl">🏆</div>
            <div>
              <div className="font-pixel text-[0.58rem] text-amber">ACHIEVEMENT UNLOCKED</div>
              <div className="mt-1 font-display text-sm font-bold">{t.title}</div>
              {t.sub && <div className="text-xs text-dim">{t.sub}</div>}
            </div>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  )
}

export function Cursor() {
  const dot = useRef(null)
  const ring = useRef(null)
  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches) return
    document.body.classList.add('has-cursor')
    let x = innerWidth / 2
    let y = innerHeight / 2
    let rx = x
    let ry = y
    let hot = false
    let raf
    const move = (e) => {
      x = e.clientX
      y = e.clientY
      hot = !!e.target.closest?.('a,button,[data-hot]')
    }
    const loop = () => {
      rx += (x - rx) * 0.2
      ry += (y - ry) * 0.2
      if (dot.current) dot.current.style.transform = `translate3d(${x}px,${y}px,0)`
      if (ring.current) {
        ring.current.style.transform = `translate3d(${rx}px,${ry}px,0) rotate(${hot ? 45 : 0}deg) scale(${hot ? 1.6 : 1})`
        ring.current.style.borderColor = hot ? '#ff2bd6' : '#22e6ff'
      }
      raf = requestAnimationFrame(loop)
    }
    window.addEventListener('pointermove', move)
    raf = requestAnimationFrame(loop)
    return () => {
      document.body.classList.remove('has-cursor')
      window.removeEventListener('pointermove', move)
      cancelAnimationFrame(raf)
    }
  }, [])
  return (
    <div className="pointer-events-none fixed inset-0 z-[200] hidden [@media(pointer:fine)]:block" aria-hidden>
      <div ref={dot} className="absolute -top-[3px] -left-[3px] h-1.5 w-1.5 bg-pink shadow-[0_0_10px_#ff2bd6]" />
      <div
        ref={ring}
        className="absolute -top-4 -left-4 h-8 w-8 border-cyan transition-[border-color] duration-200"
        style={{ borderColor: '#22e6ff' }}
      >
        <span className="absolute top-0 left-0 h-2.5 w-2.5 border-t-2 border-l-2 [border-color:inherit]" />
        <span className="absolute top-0 right-0 h-2.5 w-2.5 border-t-2 border-r-2 [border-color:inherit]" />
        <span className="absolute bottom-0 left-0 h-2.5 w-2.5 border-b-2 border-l-2 [border-color:inherit]" />
        <span className="absolute right-0 bottom-0 h-2.5 w-2.5 border-r-2 border-b-2 [border-color:inherit]" />
      </div>
    </div>
  )
}
