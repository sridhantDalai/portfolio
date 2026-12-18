import { useMemo } from 'react'
import { motion } from 'framer-motion'
import { langColors, profile } from '../data/profile'
import { store } from '../lib/store'
import { sfx } from '../lib/sfx'
import { LevelTag, SectionTitle } from '../ui/primitives'

const ICONS = {
  JavaScript: 'JS',
  TypeScript: 'TS',
  Python: 'PY',
  'Jupyter Notebook': 'NB',
  HTML: '<>',
  CSS: '{}',
  Other: '??',
}

export default function Arsenal({ repos }) {
  const langs = useMemo(() => {
    const m = new Map()
    repos.forEach((r) => {
      const k = r.language || 'Other'
      m.set(k, (m.get(k) || 0) + 1)
    })
    return [...m.entries()].sort((x, y) => y[1] - x[1])
  }, [repos])
  const max = Math.max(...langs.map((l) => l[1]), 1)
  const slots = [...langs, ...Array(Math.max(0, 10 - langs.length)).fill(null)]

  return (
    <section id="arsenal" data-section className="relative flex min-h-[100svh] flex-col justify-center px-5 py-28 sm:px-10 lg:px-24">
      <LevelTag level={3} zone="ARSENAL" color="#b6ff3b" />
      <SectionTitle sub="Weapons of choice — crystallised from the languages across every quest. The orbiting crystals grow with usage.">
        INVENTORY
      </SectionTitle>

      <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
        <div className="panel p-5 sm:p-7 [--c1:#b6ff3b]">
          <div className="mb-4 flex justify-between font-pixel text-[0.58rem] text-dim">
            <span>BACKPACK</span>
            <span>{langs.length}/{slots.length} SLOTS</span>
          </div>
          <div className="grid grid-cols-3 gap-3 sm:grid-cols-5">
            {slots.map((slot, i) => {
              if (!slot)
                return (
                  <div key={`e${i}`} className="aspect-square border border-dashed border-white/10 bg-white/[0.02]" />
                )
              const [lang, count] = slot
              const [a] = langColors(lang === 'Other' ? null : lang)
              return (
                <motion.button
                  key={lang}
                  type="button"
                  initial={{ opacity: 0, scale: 0.4, rotate: -20 }}
                  whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.07, type: 'spring', stiffness: 220, damping: 14 }}
                  whileHover={{ y: -6, scale: 1.06 }}
                  onPointerEnter={() => {
                    store.hoverLang = i
                    sfx.hover()
                  }}
                  onPointerLeave={() => (store.hoverLang = -1)}
                  className="group relative flex aspect-square flex-col items-center justify-center border bg-void/50 text-center"
                  style={{ borderColor: `${a}88`, boxShadow: `inset 0 0 24px ${a}22` }}
                >
                  <span className="font-display text-2xl font-black sm:text-3xl" style={{ color: a, textShadow: `0 0 16px ${a}` }}>
                    {ICONS[lang] || lang.slice(0, 2).toUpperCase()}
                  </span>
                  <span className="absolute right-1.5 bottom-1 font-pixel text-[0.58rem] text-ink">×{count}</span>
                  <span className="pointer-events-none absolute -top-9 left-1/2 z-10 -translate-x-1/2 whitespace-nowrap bg-void px-2 py-1 font-pixel text-[0.58rem] opacity-0 shadow-[0_0_0_1px_#22e6ff] transition-opacity group-hover:opacity-100">
                    {lang}
                  </span>
                </motion.button>
              )
            })}
          </div>
        </div>

        <div className="panel p-5 sm:p-7">
          <div className="mb-5 font-pixel text-[0.58rem] text-dim">MASTERY · BY QUESTS</div>
          <ul className="space-y-4">
            {langs.map(([lang, count], i) => {
              const [a, b] = langColors(lang === 'Other' ? null : lang)
              return (
                <li key={lang}>
                  <div className="mb-1.5 flex justify-between text-sm">
                    <span className="font-semibold">{lang}</span>
                    <span className="font-mono text-dim">{count} quest{count > 1 ? 's' : ''}</span>
                  </div>
                  <div className="xp-bar h-2.5 overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${(count / max) * 100}%` }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.2 + i * 0.1, duration: 1.1, ease: [0.2, 0.8, 0.2, 1] }}
                      className="h-full"
                      style={{ background: `linear-gradient(90deg, ${a}, ${b})`, boxShadow: `0 0 12px ${a}` }}
                    />
                  </div>
                </li>
              )
            })}
          </ul>
          <div className="mt-7 border-t border-white/10 pt-5">
            <div className="mb-3 font-pixel text-[0.58rem] text-dim">EQUIPPED PERKS</div>
            <div className="flex flex-wrap gap-2">
              {profile.interests.map((p) => (
                <span key={p.name} className="border px-3 py-1.5 text-xs font-semibold" style={{ borderColor: p.color, color: p.color }}>
                  {p.icon} {p.name}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
