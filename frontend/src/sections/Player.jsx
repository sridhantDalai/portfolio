import { motion } from 'framer-motion'
import { profile } from '../data/profile'
import { Counter, LevelTag, Scramble, SectionTitle, Tilt } from '../ui/primitives'

const rise = {
  hidden: { opacity: 0, y: 50 },
  show: (i = 0) => ({ opacity: 1, y: 0, transition: { delay: i * 0.12, duration: 0.8, ease: [0.2, 0.8, 0.2, 1] } }),
}

export default function Player({ repos }) {
  const langs = new Set(repos.map((r) => r.language).filter(Boolean)).size
  const live = repos.filter((r) => r.homepage).length
  return (
    <section id="player" data-section className="relative min-h-[100svh] px-5 py-28 sm:px-10 lg:px-24">
      <LevelTag level={1} zone="PLAYER PROFILE" />
      <SectionTitle sub="Character sheet of the one building this world.">CHOOSE YOUR DEV</SectionTitle>

      <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,380px)_1fr] lg:gap-10">
        {/* character card */}
        <motion.div variants={rise} initial="hidden" whileInView="show" viewport={{ once: true }}>
          <Tilt max={14}>
            <div className="panel scanlines overflow-hidden p-5 [--c1:#b6ff3b]">
              <div className="flex items-center justify-between font-pixel text-[0.58rem] text-lime">
                <span>P1 · SELECTED</span>
                <span className="blink">●REC</span>
              </div>
              <div className="relative mx-auto mt-4 aspect-square w-full max-w-[300px]">
                <div className="absolute inset-0 rounded-full bg-[conic-gradient(from_0deg,#22e6ff,#ff2bd6,#ffd23d,#b6ff3b,#22e6ff)] opacity-70 blur-2xl animate-[spin_8s_linear_infinite]" />
                <div className="absolute inset-[6%] rounded-full border border-cyan/50" />
                <div className="absolute inset-[2%] rounded-full border border-dashed border-pink/40 animate-[spin_20s_linear_infinite]" />
                <img
                  src="/img/avatar-pixel.png"
                  alt="Pixel-art portrait of Sridhant Dalai"
                  loading="lazy"
                  className="relative z-10 h-full w-full object-contain [image-rendering:pixelated] drop-shadow-[0_0_25px_rgba(34,230,255,.5)]"
                  style={{ maskImage: 'linear-gradient(to bottom, #000 80%, transparent)' }}
                />
                <div className="absolute inset-x-0 bottom-[8%] z-20 mx-auto h-4 w-3/4 rounded-[50%] bg-cyan/40 blur-md" />
              </div>
              <div className="mt-4 text-center">
                <div className="font-display text-2xl font-black tracking-wide">{profile.name.toUpperCase()}</div>
                <div className="mt-1 font-pixel text-[0.55rem] text-pink">CLASS: FULL-STACK VIBE CODER</div>
              </div>
              <dl className="mt-5 grid grid-cols-2 gap-2">
                {profile.traits.map((t, i) => (
                  <div
                    key={t.k}
                    className={`border border-white/10 bg-white/[0.03] px-3 py-2 ${i === profile.traits.length - 1 && profile.traits.length % 2 ? 'col-span-2' : ''}`}
                  >
                    <dt className="font-pixel text-[0.58rem] text-dim">{t.k}</dt>
                    <dd className="mt-1 text-sm font-semibold">{t.v}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </Tilt>
        </motion.div>

        {/* lore + stats */}
        <div className="space-y-6">
          <motion.div custom={1} variants={rise} initial="hidden" whileInView="show" viewport={{ once: true }} className="panel p-6 sm:p-8">
            <div className="mb-4 font-pixel text-[0.55rem] text-cyan">// LORE.TXT</div>
            <p className="text-base leading-relaxed text-ink/90 sm:text-lg">{profile.bio}</p>
          </motion.div>

          <motion.div custom={2} variants={rise} initial="hidden" whileInView="show" viewport={{ once: true }} className="grid grid-cols-3 gap-3">
            {[
              ['QUESTS', repos.length, '#22e6ff'],
              ['LIVE WORLDS', live, '#ff2bd6'],
              ['LANGUAGES', langs, '#b6ff3b'],
            ].map(([k, v, c]) => (
              <div key={k} className="panel px-4 py-5 [--notch:12px]" style={{ '--c1': c }}>
                <div className="font-pixel text-[0.58rem] text-dim">{k}</div>
                <div className="mt-2 font-display text-3xl font-black sm:text-4xl" style={{ color: c, textShadow: `0 0 20px ${c}88` }}>
                  <Counter to={v} />
                </div>
              </div>
            ))}
          </motion.div>

          <motion.div custom={3} variants={rise} initial="hidden" whileInView="show" viewport={{ once: true }} className="panel p-6 sm:p-8">
            <div className="mb-5 font-pixel text-[0.55rem] text-pink">// SPECIALIZATIONS</div>
            <div className="grid gap-3 sm:grid-cols-3">
              {profile.interests.map((it, i) => (
                <div key={it.name} className="group relative overflow-hidden border border-white/10 p-4 transition-colors hover:border-white/30" data-hot>
                  <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/10 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
                  <div className="text-3xl" style={{ color: it.color, textShadow: `0 0 18px ${it.color}` }}>{it.icon}</div>
                  <Scramble text={it.name} className="mt-3 block font-display text-base font-bold" delay={i * 150} />
                  <div className="mt-3 h-1 w-full bg-white/10">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: '100%' }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.3 + i * 0.2, duration: 1.2, ease: 'easeOut' }}
                      className="h-full"
                      style={{ background: it.color, boxShadow: `0 0 10px ${it.color}` }}
                    />
                  </div>
                  <div className="mt-2 font-pixel text-[0.58rem] text-dim">SKILL UNLOCKED</div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
