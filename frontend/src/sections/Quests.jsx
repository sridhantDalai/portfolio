import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { langColors } from '../data/profile'
import { store } from '../lib/store'
import { sfx } from '../lib/sfx'
import { LevelTag, SectionTitle, Tilt } from '../ui/primitives'

const FILTERS = [
  { id: 'all', label: 'ALL', test: () => true },
  { id: 'live', label: 'PLAYABLE', test: (r) => !!r.homepage },
  { id: 'ai', label: 'AI · DATA', test: (r) => ['Python', 'Jupyter Notebook'].includes(r.language) },
  { id: 'web', label: 'WEB', test: (r) => ['JavaScript', 'TypeScript'].includes(r.language) },
]

function rng(seed) {
  let h = 2166136261
  for (const c of seed) h = Math.imul(h ^ c.charCodeAt(0), 16777619)
  return () => {
    h = Math.imul(h ^ (h >>> 15), 2246822507)
    h = Math.imul(h ^ (h >>> 13), 3266489909)
    return ((h ^= h >>> 16) >>> 0) / 4294967296
  }
}

/* Procedural cover art — every repo gets its own generated star system. */
function QuestGlyph({ repo }) {
  const [a, b] = langColors(repo.language)
  const art = useMemo(() => {
    const r = rng(repo.id)
    const stars = Array.from({ length: 26 }, () => [r() * 320, r() * 150, r() * 1.4 + 0.3])
    const links = Array.from({ length: 5 }, () => [((r() * stars.length) | 0), ((r() * stars.length) | 0)])
    const px = 90 + r() * 140
    const py = 55 + r() * 35
    const pr = 22 + r() * 16
    const orbits = 1 + ((r() * 3) | 0)
    const tilt = -25 + r() * 50
    const shape = (r() * 3) | 0
    return { stars, links, px, py, pr, orbits, tilt, shape }
  }, [repo.id])
  const gid = `g-${repo.id.replace(/\W/g, '')}`
  return (
    <svg viewBox="0 0 320 150" preserveAspectRatio="xMidYMid slice" className="block h-36 w-full" aria-hidden>
      <defs>
        <radialGradient id={`${gid}-p`} cx="35%" cy="30%">
          <stop offset="0%" stopColor="#fff" stopOpacity="0.9" />
          <stop offset="30%" stopColor={a} />
          <stop offset="100%" stopColor={b} stopOpacity="0.9" />
        </radialGradient>
        <linearGradient id={`${gid}-bg`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0b0420" />
          <stop offset="100%" stopColor={b} stopOpacity="0.25" />
        </linearGradient>
        <filter id={`${gid}-glow`}>
          <feGaussianBlur stdDeviation="6" />
        </filter>
      </defs>
      <rect width="320" height="150" fill={`url(#${gid}-bg)`} />
      {/* perspective grid floor */}
      <g stroke={a} strokeOpacity="0.25" strokeWidth="0.6">
        {Array.from({ length: 9 }, (_, i) => (
          <line key={`v${i}`} x1={160} y1={110} x2={-160 + i * 80} y2={150} />
        ))}
        {[114, 120, 128, 138, 150].map((y) => (
          <line key={y} x1="0" x2="320" y1={y} y2={y} />
        ))}
      </g>
      {art.links.map(([i, j], k) => (
        <line key={k} x1={art.stars[i][0]} y1={art.stars[i][1]} x2={art.stars[j][0]} y2={art.stars[j][1]} stroke="#fff" strokeOpacity="0.12" />
      ))}
      {art.stars.map(([x, y, s], i) => (
        <circle key={i} cx={x} cy={y} r={s} fill="#fff" opacity={0.3 + (i % 5) * 0.14}>
          {i % 4 === 0 && <animate attributeName="opacity" values="0.2;1;0.2" dur={`${2 + (i % 3)}s`} repeatCount="indefinite" />}
        </circle>
      ))}
      <circle cx={art.px} cy={art.py} r={art.pr * 1.4} fill={a} opacity="0.35" filter={`url(#${gid}-glow)`} />
      <g transform={`rotate(${art.tilt} ${art.px} ${art.py})`}>
        {Array.from({ length: art.orbits }, (_, i) => (
          <ellipse
            key={i}
            cx={art.px}
            cy={art.py}
            rx={art.pr * (1.8 + i * 0.55)}
            ry={art.pr * (0.45 + i * 0.12)}
            fill="none"
            stroke={i % 2 ? a : b}
            strokeOpacity="0.7"
            strokeDasharray={i === 1 ? '3 5' : undefined}
          />
        ))}
      </g>
      {art.shape === 0 && <circle cx={art.px} cy={art.py} r={art.pr} fill={`url(#${gid}-p)`} />}
      {art.shape === 1 && (
        <polygon
          points={`${art.px},${art.py - art.pr * 1.2} ${art.px + art.pr},${art.py} ${art.px},${art.py + art.pr * 1.2} ${art.px - art.pr},${art.py}`}
          fill={`url(#${gid}-p)`}
        >
          <animateTransform attributeName="transform" type="rotate" from={`0 ${art.px} ${art.py}`} to={`360 ${art.px} ${art.py}`} dur="14s" repeatCount="indefinite" />
        </polygon>
      )}
      {art.shape === 2 && (
        <g>
          <circle cx={art.px} cy={art.py} r={art.pr} fill={`url(#${gid}-p)`} />
          <circle r="4" fill="#fff">
            <animateMotion dur="5s" repeatCount="indefinite" path={`M ${art.px - art.pr * 1.9} ${art.py} a ${art.pr * 1.9} ${art.pr * 0.6} 0 1 0 ${art.pr * 3.8} 0 a ${art.pr * 1.9} ${art.pr * 0.6} 0 1 0 ${-art.pr * 3.8} 0`} />
          </circle>
        </g>
      )}
    </svg>
  )
}

function ago(d) {
  if (!d) return 'team raid'
  const days = Math.max(0, Math.round((Date.now() - d.getTime()) / 864e5))
  if (days < 1) return 'today'
  if (days < 30) return `${days}d ago`
  if (days < 365) return `${Math.round(days / 30)}mo ago`
  return `${Math.round(days / 365)}y ago`
}

function QuestCard({ repo, i }) {
  const [a] = langColors(repo.language)
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 60, rotateX: -25 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
      exit={{ opacity: 0, scale: 0.9 }}
      viewport={{ once: true, margin: '-5%' }}
      transition={{ duration: 0.7, delay: (i % 3) * 0.08, ease: [0.2, 0.8, 0.2, 1] }}
      onPointerEnter={() => {
        store.hoverProject = repo.index
        sfx.hover()
      }}
      onPointerLeave={() => (store.hoverProject = -1)}
      className={`rarity-${repo.rarity}`}
    >
      <Tilt max={9} className="h-full">
        <div className="panel group flex h-full flex-col overflow-hidden [--c1:var(--rc)] [--notch:16px]">
          <div className="relative">
            <QuestGlyph repo={repo} />
            <div className="absolute top-3 left-3 bg-void/70 px-1.5 py-1 font-pixel text-[0.58rem] text-ink">
              QUEST #{String(repo.index + 1).padStart(2, '0')}
            </div>
            <div
              className="absolute top-3 right-3 px-2 py-1 font-pixel text-[0.58rem]"
              style={{ color: 'var(--rc)', background: 'color-mix(in srgb, var(--rc) 15%, transparent)', boxShadow: 'inset 0 0 0 1px var(--rc)' }}
            >
              {repo.rarity === 'RAID' ? 'GUILD RAID' : repo.rarity}
            </div>
          </div>
          <div className="flex flex-1 flex-col p-5">
            <h3 className="font-display text-xl font-bold tracking-wide transition-colors group-hover:text-[var(--rc)]">
              {repo.title}
            </h3>
            <p className="mt-2 line-clamp-3 flex-1 text-sm leading-relaxed text-ink/80">
              {repo.description || 'Classified quest — open the source to uncover the details.'}
            </p>
            <div className="mt-4 flex items-center justify-between font-mono text-[0.7rem] text-dim">
              <span className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full" style={{ background: a, boxShadow: `0 0 8px ${a}` }} />
                {repo.language || 'Mixed'}
              </span>
              <span>{repo.stars > 0 ? `★ ${repo.stars} · ` : ''}{ago(repo.pushed)}</span>
            </div>
            <div className="mt-5 flex gap-2">
              {repo.homepage && (
                <a
                  href={repo.homepage}
                  target="_blank"
                  rel="noreferrer"
                  onClick={sfx.click}
                  className="btn btn-primary shine flex-1 justify-center !px-3 !py-3 !text-[0.55rem]"
                >
                  ▶ PLAY
                </a>
              )}
              <a
                href={repo.url}
                target="_blank"
                rel="noreferrer"
                onClick={sfx.click}
                className="btn btn-ghost shine flex-1 justify-center !px-3 !py-3 !text-[0.55rem]"
              >
                {'</>'} SOURCE
              </a>
            </div>
          </div>
        </div>
      </Tilt>
    </motion.article>
  )
}

export default function Quests({ repos, status }) {
  const [filter, setFilter] = useState('all')
  const list = repos.filter(FILTERS.find((f) => f.id === filter).test)
  return (
    <section id="quests" data-section className="relative min-h-[100svh] px-5 py-28 sm:px-10 lg:px-24">
      <LevelTag level={2} zone="QUEST LOG" color="#ff2bd6" />
      <SectionTitle sub="Every world I've built, pulled live from GitHub. Hover a quest to light up its planet out there in the void.">
        QUEST LOG
      </SectionTitle>

      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap gap-2" role="tablist">
          {FILTERS.map((f) => (
            <button
              key={f.id}
              role="tab"
              aria-selected={filter === f.id}
              onPointerEnter={sfx.hover}
              onClick={() => {
                sfx.click()
                setFilter(f.id)
              }}
              className={`px-4 py-2.5 font-pixel text-[0.55rem] transition-all ${
                filter === f.id
                  ? 'bg-pink text-white shadow-[0_0_20px_#ff2bd6]'
                  : 'border border-white/15 bg-void/40 text-dim backdrop-blur hover:border-cyan hover:text-cyan'
              }`}
            >
              {f.label} <span className="opacity-60">{repos.filter(f.test).length}</span>
            </button>
          ))}
        </div>
        <div className="flex items-center gap-2 font-pixel text-[0.58rem]">
          <span
            className={`h-2 w-2 ${status === 'offline' ? 'bg-amber' : 'animate-pulse bg-lime shadow-[0_0_8px_#b6ff3b]'}`}
          />
          <span className={status === 'offline' ? 'text-amber' : 'text-lime'}>
            {status === 'loading' ? 'SYNCING GITHUB…' : status === 'live' ? 'LIVE · GITHUB SYNC' : 'OFFLINE SAVE FILE'}
          </span>
        </div>
      </div>

      <motion.div layout className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {list.map((r, i) => (
            <QuestCard key={r.id} repo={r} i={i} />
          ))}
        </AnimatePresence>
      </motion.div>

      <div className="mt-10 text-center">
        <a
          href="https://github.com/sridhantDalai?tab=repositories"
          target="_blank"
          rel="noreferrer"
          className="btn btn-ghost shine"
          onClick={sfx.click}
          onPointerEnter={sfx.hover}
        >
          VIEW ALL ON GITHUB ↗
        </a>
      </div>
    </section>
  )
}
