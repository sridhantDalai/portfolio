import { soundOn } from './store'

/* Fully synthesized 8-bit sound — no audio files. */
let ctx
let master
let pad

function ensure() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext
    if (!AC) return null
    ctx = new AC()
    master = ctx.createGain()
    master.gain.value = 0.18
    master.connect(ctx.destination)
  }
  if (ctx.state === 'suspended') ctx.resume()
  return ctx
}

function tone({ freq = 440, to, type = 'square', dur = 0.08, vol = 0.5, delay = 0 }) {
  if (!soundOn.get() || !ensure()) return
  const t = ctx.currentTime + delay
  const o = ctx.createOscillator()
  const g = ctx.createGain()
  o.type = type
  o.frequency.setValueAtTime(freq, t)
  if (to) o.frequency.exponentialRampToValueAtTime(to, t + dur)
  g.gain.setValueAtTime(vol, t)
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur)
  o.connect(g).connect(master)
  o.start(t)
  o.stop(t + dur + 0.02)
}

export const sfx = {
  hover: () => tone({ freq: 880, to: 1320, dur: 0.04, vol: 0.15 }),
  click: () => {
    tone({ freq: 520, to: 1040, dur: 0.07, vol: 0.35 })
    tone({ freq: 1040, dur: 0.06, vol: 0.2, delay: 0.06 })
  },
  start: () =>
    [523, 659, 784, 1046].forEach((f, i) =>
      tone({ freq: f, dur: 0.12, vol: 0.35, delay: i * 0.09 }),
    ),
  unlock: () =>
    [784, 988, 1175, 1568].forEach((f, i) =>
      tone({ freq: f, type: 'triangle', dur: 0.14, vol: 0.4, delay: i * 0.07 }),
    ),
  denied: () => {
    tone({ freq: 220, to: 110, type: 'sawtooth', dur: 0.18, vol: 0.35 })
    tone({ freq: 180, to: 90, type: 'sawtooth', dur: 0.2, vol: 0.3, delay: 0.16 })
  },
  warp: () => tone({ freq: 120, to: 1800, type: 'sawtooth', dur: 0.6, vol: 0.2 }),
}

function startPad() {
  if (!ensure() || pad) return
  const g = ctx.createGain()
  g.gain.value = 0
  g.gain.linearRampToValueAtTime(0.12, ctx.currentTime + 2)
  const filter = ctx.createBiquadFilter()
  filter.type = 'lowpass'
  filter.frequency.value = 600
  const oscs = [55, 82.4, 110, 164.8].map((f, i) => {
    const o = ctx.createOscillator()
    o.type = i % 2 ? 'sawtooth' : 'triangle'
    o.frequency.value = f
    o.detune.value = (i - 1.5) * 6
    o.connect(filter)
    o.start()
    return o
  })
  const lfo = ctx.createOscillator()
  const lfoGain = ctx.createGain()
  lfo.frequency.value = 0.07
  lfoGain.gain.value = 350
  lfo.connect(lfoGain).connect(filter.frequency)
  lfo.start()
  filter.connect(g).connect(master)
  pad = { g, oscs, lfo }
}

function stopPad() {
  if (!pad) return
  const p = pad
  pad = null
  p.g.gain.linearRampToValueAtTime(0, ctx.currentTime + 0.6)
  setTimeout(() => {
    p.oscs.forEach((o) => o.stop())
    p.lfo.stop()
  }, 700)
}

export function setSound(on) {
  soundOn.set(on)
  if (on) startPad()
  else stopPad()
}
