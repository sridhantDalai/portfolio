import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { profile, socials } from '../data/profile'
import { store, unlock } from '../lib/store'
import { sfx } from '../lib/sfx'
import { GameButton, LevelTag, Scramble, SectionTitle } from '../ui/primitives'
import { goTo } from '../lib/zones'

const DENIALS = [
  'ACCESS DENIED — the gallery is still being curated.',
  'STILL LOCKED. The explorer is out exploring.',
  'Nice try. Come back after the next adventure.',
  'You really want in, huh? Respect.',
]

export function Vault() {
  const [tries, setTries] = useState(0)
  const knock = () => {
    store.vaultHit = performance.now()
    sfx.denied()
    const n = tries + 1
    setTries(n)
    if (n === 4) {
      sfx.unlock()
      unlock('vault', 'Persistent Explorer', 'Knocked on the vault 4 times')
    }
  }
  return (
    <section id="vault" data-section className="relative flex min-h-[100svh] flex-col justify-between px-5 pt-28 pb-14 sm:px-10 lg:px-24">
      <div className="text-center">
        <div className="flex justify-center">
          <LevelTag level={4} zone="THE VAULT" color="#ffd23d" />
        </div>
        <SectionTitle>GALLERY</SectionTitle>
      </div>
      <div className="min-h-[26vh]" />
      <div className="mx-auto w-full max-w-xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.95 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="panel scanlines p-6 sm:p-8 [--c1:#ffd23d]"
        >
          <motion.div
            key={tries}
            animate={tries ? { x: [0, -12, 12, -8, 8, 0] } : {}}
            transition={{ duration: 0.45 }}
            className="mx-auto mb-5 grid h-16 w-16 place-items-center border-2 border-amber text-3xl text-amber shadow-[0_0_30px_#ffd23d66]"
          >
            🔒
          </motion.div>
          <div className="font-pixel text-xs text-amber sm:text-sm">ZONE LOCKED</div>
          <p className="mt-4 text-base text-ink/90 sm:text-lg">{profile.gallery}</p>
          <p className="mt-2 font-mono text-sm text-dim">Not available right now — the photos are still out on the road.</p>
          <div className="mt-6 min-h-[1.5rem] font-mono text-xs text-pink">
            <AnimatePresence mode="wait">
              {tries > 0 && (
                <motion.span key={tries} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
                  {DENIALS[(tries - 1) % DENIALS.length]}
                </motion.span>
              )}
            </AnimatePresence>
          </div>
          <div className="mt-5">
            <GameButton variant="ghost" onClick={knock} className="!text-amber !shadow-[inset_0_0_0_1px_#ffd23d]">
              ⚿ TRY TO OPEN {tries > 0 && `(${tries})`}
            </GameButton>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export function Party() {
  return (
    <section id="party" data-section className="relative flex min-h-[100svh] flex-col justify-between px-5 pt-28 pb-14 sm:px-10 lg:px-24">
      <div className="text-center">
        <div className="flex justify-center">
          <LevelTag level={5} zone="MULTIPLAYER" color="#22e6ff" />
        </div>
        <SectionTitle>JOIN MY PARTY</SectionTitle>
        <p className="legible mx-auto -mt-4 max-w-lg text-ink/90">
          Four portals, one player on the other side. Step through any of them — collabs, ideas, or just a hello.
        </p>
      </div>

      <div className="min-h-[24vh]" />

      <div className="mx-auto grid w-full max-w-5xl grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        {socials.map((s, i) => (
          <motion.a
            key={s.name}
            href={s.link}
            target={s.link.startsWith('mailto') ? undefined : '_blank'}
            rel="noreferrer"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1, duration: 0.7, ease: [0.2, 0.8, 0.2, 1] }}
            whileHover={{ y: -8 }}
            onPointerEnter={() => {
              store.hoverPortal = i
              sfx.hover()
            }}
            onPointerLeave={() => (store.hoverPortal = -1)}
            onClick={() => {
              sfx.warp()
              unlock('party', 'Party Up!', `Entered the ${s.name} portal`)
            }}
            className="panel group block p-4 sm:p-5"
            style={{ '--c1': s.color, '--c2': s.color }}
          >
            <div className="flex items-center justify-between">
              <span
                className="grid h-11 w-11 place-items-center font-display text-sm font-black transition-transform duration-300 group-hover:rotate-[360deg]"
                style={{ color: s.color, boxShadow: `inset 0 0 0 1px ${s.color}, 0 0 20px ${s.color}55` }}
              >
                {s.glyph}
              </span>
              <span className="font-pixel text-[0.58rem] text-dim transition-colors group-hover:text-ink">ENTER ▶</span>
            </div>
            <div className="mt-4 font-display text-lg font-bold">{s.name}</div>
            <div className="mt-1 truncate font-mono text-[0.7rem] text-dim">{s.handle}</div>
          </motion.a>
        ))}
      </div>
    </section>
  )
}

export function Credits({ lenis }) {
  const roll = [
    ['DESIGN · CODE · LORE', profile.name],
    ['ENGINE', 'React · Three.js · R3F'],
    ['QUEST DATA', 'GitHub API, live'],
    ['SOUNDTRACK', 'Synthesized in your browser'],
    ['COMPANION', 'The Phoenix'],
    ['STARRING', 'You, Player 2'],
  ]
  return (
    <section id="credits" data-section className="relative flex min-h-[100svh] flex-col items-center justify-center px-5 py-28 text-center">
      <div className="panel flex w-full max-w-xl flex-col items-center px-6 py-12 sm:px-10">
      <Scramble text="THANKS FOR PLAYING" as="h2" className="font-display text-[clamp(1.8rem,5.5vw,3.4rem)] leading-none font-black chrome-text" />
      <div className="mt-12 space-y-6">
        {roll.map(([k, v], i) => (
          <motion.div
            key={k}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 + i * 0.12 }}
          >
            <div className="font-pixel text-[0.58rem] text-[#ff8be8]">{k}</div>
            <div className="mt-2 font-display text-lg font-bold sm:text-xl">{v}</div>
          </motion.div>
        ))}
      </div>
      <div className="mt-14 flex flex-col items-center gap-5">
        <div className="blink font-pixel text-xs text-amber" style={{ textShadow: '0 0 14px #ffd23d' }}>
          CONTINUE?
        </div>
        <GameButton onClick={() => goTo('start', lenis)}>↺ BACK TO SPAWN</GameButton>
      </div>
      </div>
      <p className="legible absolute bottom-6 font-mono text-[0.72rem] text-dim">
        © {new Date().getFullYear()} Sridhant Dalai · crafted in 3D
      </p>
    </section>
  )
}
