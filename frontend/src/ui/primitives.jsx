import { useEffect, useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { sfx } from '../lib/sfx'

const GLYPHS = '!<>-_\\/[]{}—=+*^?#ABCDEF0123456789'

/* Decodes text like a hacker terminal when it scrolls into view. */
export function Scramble({ text, className, as: Tag = 'span', delay = 0, speed = 28 }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-10% 0px' })
  const [out, setOut] = useState(text.replace(/\S/g, ' '))
  useEffect(() => {
    if (!inView) return
    let frame = 0
    let timer = setTimeout(function tick() {
      const reveal = frame / 2.2
      setOut(
        text
          .split('')
          .map((ch, i) =>
            ch === ' ' ? ' ' : i < reveal ? ch : GLYPHS[(Math.random() * GLYPHS.length) | 0],
          )
          .join(''),
      )
      frame++
      if (reveal < text.length) timer = setTimeout(tick, speed)
    }, delay)
    return () => {
      clearTimeout(timer)
    }
  }, [inView, text, delay, speed])
  return (
    <Tag ref={ref} className={className} aria-label={text}>
      {out}
    </Tag>
  )
}

/* Pointer-reactive 3D tilt with moving glare. */
export function Tilt({ children, className = '', max = 10, style, ...rest }) {
  const ref = useRef(null)
  const onMove = (e) => {
    const el = ref.current
    if (!el || e.pointerType === 'touch') return
    const r = el.getBoundingClientRect()
    const x = (e.clientX - r.left) / r.width
    const y = (e.clientY - r.top) / r.height
    el.style.setProperty('--rx', `${(0.5 - y) * max}deg`)
    el.style.setProperty('--ry', `${(x - 0.5) * max}deg`)
    el.style.setProperty('--gx', `${x * 100}%`)
    el.style.setProperty('--gy', `${y * 100}%`)
  }
  const onLeave = () => {
    const el = ref.current
    el?.style.setProperty('--rx', '0deg')
    el?.style.setProperty('--ry', '0deg')
  }
  return (
    <div style={{ perspective: 1000, ...style }} className={className} {...rest}>
      <div
        ref={ref}
        onPointerMove={onMove}
        onPointerLeave={onLeave}
        className="relative h-full transition-transform duration-200 ease-out will-change-transform"
        style={{
          transform: 'rotateX(var(--rx,0deg)) rotateY(var(--ry,0deg))',
          transformStyle: 'preserve-3d',
        }}
      >
        {children}
        <div
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 [div:hover>&]:opacity-100"
          style={{
            background:
              'radial-gradient(circle at var(--gx,50%) var(--gy,50%), rgba(255,255,255,.16), transparent 45%)',
          }}
        />
      </div>
    </div>
  )
}

export function LevelTag({ level, zone, color = 'var(--color-cyan)' }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -30 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, ease: [0.2, 0.8, 0.2, 1] }}
      className="legible mb-5 flex items-center gap-3 font-pixel text-[0.62rem] tracking-widest sm:text-[0.72rem]"
      style={{ color }}
    >
      <span className="inline-block h-2 w-2 animate-pulse" style={{ background: color, boxShadow: `0 0 12px ${color}` }} />
      <span>LEVEL {String(level).padStart(2, '0')}</span>
      <span className="h-px w-10 sm:w-16" style={{ background: color }} />
      <span className="text-ink">{zone}</span>
    </motion.div>
  )
}

export function SectionTitle({ children, sub }) {
  return (
    <div className="mb-10">
      <motion.h2
        initial={{ opacity: 0, y: 40, filter: 'blur(12px)' }}
        whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
        viewport={{ once: true, margin: '-10%' }}
        transition={{ duration: 0.9, ease: [0.2, 0.8, 0.2, 1] }}
        className="font-display text-[clamp(2.2rem,7vw,5.5rem)] leading-[0.95] font-black tracking-tight"
      >
        <span className="chrome-text glitch" data-text={children}>
          {children}
        </span>
      </motion.h2>
      {sub && (
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.25, duration: 0.7 }}
          className="legible mt-4 max-w-xl text-base text-ink/90 sm:text-lg"
        >
          {sub}
        </motion.p>
      )}
    </div>
  )
}

export function GameButton({ href, onClick, variant = 'primary', children, className = '', ...rest }) {
  const Tag = href ? 'a' : 'button'
  return (
    <Tag
      href={href}
      onClick={(e) => {
        sfx.click()
        onClick?.(e)
      }}
      onPointerEnter={sfx.hover}
      className={`btn shine btn-${variant} ${className}`}
      {...(href && /^https?:|^mailto:/.test(href) ? { target: href.startsWith('mailto') ? undefined : '_blank', rel: 'noreferrer' } : {})}
      {...rest}
    >
      {children}
    </Tag>
  )
}

/* Count up animation for stats. */
export function Counter({ to, duration = 1.4, className }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })
  const [n, setN] = useState(0)
  useEffect(() => {
    if (!inView) return
    let raf
    const t0 = performance.now()
    const step = (t) => {
      const p = Math.min((t - t0) / (duration * 1000), 1)
      setN(Math.round(to * (1 - Math.pow(1 - p, 3))))
      if (p < 1) raf = requestAnimationFrame(step)
    }
    raf = requestAnimationFrame(step)
    return () => cancelAnimationFrame(raf)
  }, [inView, to, duration])
  return (
    <span ref={ref} className={className}>
      {n}
    </span>
  )
}
