import { motion } from 'framer-motion'
import { profile } from '../data/profile'
import { GameButton, Scramble } from '../ui/primitives'
import { goTo } from '../lib/zones'

const ease = [0.2, 0.8, 0.2, 1]

export default function Hero({ repos, lenis }) {
  const live = repos.filter((r) => r.homepage).length
  return (
    <section
      id="start"
      data-section
      className="relative flex min-h-[100svh] flex-col justify-end px-5 pt-28 pb-16 sm:px-10 lg:px-24 lg:pb-24"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.8 }}
        className="mb-6 inline-flex w-fit items-center gap-3 border border-lime/40 bg-lime/10 px-3 py-2 font-pixel text-[0.55rem] text-lime sm:text-[0.62rem]"
      >
        <span className="h-2 w-2 animate-pulse bg-lime shadow-[0_0_10px_#b6ff3b]" />
        PLAYER 1 READY
      </motion.div>

      <h1 className="font-display leading-[0.86] font-black tracking-tight">
        {['SRIDHANT', 'DALAI'].map((word, w) => (
          <span key={word} className="block overflow-hidden">
            <motion.span
              initial={{ y: '110%', rotateX: -80 }}
              animate={{ y: '0%', rotateX: 0 }}
              transition={{ delay: 0.6 + w * 0.15, duration: 1.1, ease }}
              className={`glitch inline-block text-[clamp(3.4rem,15vw,12rem)] ${w ? 'text-transparent [-webkit-text-stroke:2px_#22e6ff] neon-cyan' : 'chrome-text'}`}
              data-text={word}
              style={{ transformOrigin: 'bottom' }}
            >
              {word}
            </motion.span>
          </span>
        ))}
      </h1>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.3 }}
        className="legible mt-5 flex flex-wrap items-center gap-x-5 gap-y-2"
      >
        <Scramble
          text={`< ${profile.tagline} />`}
          className="font-mono text-lg text-pink neon-pink sm:text-2xl"
          delay={1300}
        />
        <span className="font-mono text-sm text-ink/90 sm:text-base">
          web · blockchain · data science
        </span>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.6, duration: 0.8, ease }}
        className="mt-9 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between"
      >
        <div className="flex flex-wrap gap-3">
          <GameButton onClick={() => goTo('player', lenis)}>▶ START QUEST</GameButton>
          <GameButton variant="ghost" onClick={() => goTo('quests', lenis)}>
            ☰ QUEST LOG
          </GameButton>
        </div>
        <dl className="grid grid-cols-3 gap-2 sm:gap-3">
          {[
            ['QUESTS', repos.length],
            ['LIVE WORLDS', live],
            ['HQ', 'MUMBAI'],
          ].map(([k, v]) => (
            <div key={k} className="panel px-4 py-3 [--notch:10px] sm:px-5">
              <dt className="font-pixel text-[0.58rem] text-dim sm:text-[0.58rem]">{k}</dt>
              <dd className="mt-2 font-display text-lg font-bold text-ink sm:text-2xl">{v}</dd>
            </div>
          ))}
        </dl>
      </motion.div>

      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.2 }}
        onClick={() => goTo('player', lenis)}
        className="legible absolute bottom-5 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 font-pixel text-[0.58rem] text-ink/80 sm:flex"
      >
        SCROLL TO FLY
        <span className="float-y block h-8 w-5 rounded-full border border-dim/60 p-1">
          <span className="block h-2 w-full rounded-full bg-cyan" />
        </span>
      </motion.button>
    </section>
  )
}
