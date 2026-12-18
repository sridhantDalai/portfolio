import { Suspense, useMemo, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { AdaptiveDpr } from '@react-three/drei'
import {
  Bloom,
  ChromaticAberration,
  EffectComposer,
  Noise,
  Vignette,
} from '@react-three/postprocessing'
import * as THREE from 'three'
import { store, useSignal, godMode } from '../lib/store'
import { KEYFRAMES } from './keyframes'
import { Sky, SpaceDust, Sun, Terrain, WarpLines } from './Environment'
import { Crystals, Phoenix, Planets, Portals, Vault } from './Actors'

const smooth = (t) => t * t * (3 - 2 * t)
const P = new THREE.Vector3()
const L = new THREE.Vector3()

function CameraRig() {
  const look = useRef(new THREE.Vector3(0, 4.5, -40))
  const baseFov = store.isMobile ? 72 : 58
  useFrame(({ camera, clock }, dt) => {
    const max = KEYFRAMES.length - 1
    const f = Math.min(Math.max(store.f, 0), max)
    const i = Math.min(Math.floor(f), max - 1)
    const t = smooth(Math.min(f - i, 1))
    const a = KEYFRAMES[i]
    const b = KEYFRAMES[i + 1]
    P.lerpVectors(a.p, b.p, t)
    L.lerpVectors(a.l, b.l, t)
    const time = clock.elapsedTime
    P.x += store.pointer.x * 1.1 + Math.sin(time * 0.3) * 0.25
    P.y += store.pointer.y * 0.6 + Math.sin(time * 0.5) * 0.12
    const k = 1 - Math.exp(-dt * (store.reducedMotion ? 10 : 3.2))
    camera.position.lerp(P, k)
    look.current.lerp(L, k)
    camera.lookAt(look.current)
    const vel = THREE.MathUtils.clamp(store.vel, -60, 60)
    camera.rotateZ(-vel * 0.0025)
    const targetFov = baseFov + Math.min(Math.abs(vel) * 0.25, 14)
    camera.fov += (targetFov - camera.fov) * (1 - Math.exp(-dt * 4))
    camera.updateProjectionMatrix()
  })
  return null
}

function Effects() {
  const ca = useRef()
  const offset = useMemo(() => new THREE.Vector2(0.0005, 0.0005), [])
  useFrame(() => {
    if (!ca.current) return
    const v = Math.min(Math.abs(store.vel) / 40, 1)
    ca.current.offset.set(0.0005 + v * 0.004, 0.0005 + v * 0.002)
  })
  if (store.isMobile) {
    return (
      <EffectComposer multisampling={0}>
        <Bloom mipmapBlur intensity={1} luminanceThreshold={0.3} luminanceSmoothing={0.2} />
        <Vignette darkness={0.6} offset={0.25} />
      </EffectComposer>
    )
  }
  return (
    <EffectComposer multisampling={0}>
      <Bloom mipmapBlur intensity={1.15} luminanceThreshold={0.28} luminanceSmoothing={0.25} radius={0.8} />
      <ChromaticAberration ref={ca} offset={offset} radialModulation modulationOffset={0.25} />
      <Noise opacity={0.04} premultiply />
      <Vignette darkness={0.62} offset={0.22} />
    </EffectComposer>
  )
}

export default function World() {
  const god = useSignal(godMode)
  return (
    <div
      className="fixed inset-0 -z-0 pointer-events-none transition-[filter] duration-1000"
      style={{ filter: god ? 'hue-rotate(140deg) saturate(1.4)' : 'none' }}
      aria-hidden
    >
      <Canvas
        dpr={[1, store.isMobile ? 1.4 : 1.75]}
        gl={{ antialias: false, powerPreference: 'high-performance', stencil: false }}
        camera={{ fov: store.isMobile ? 72 : 58, near: 0.1, far: 900, position: [0, 2.4, 12] }}
      >
        <color attach="background" args={['#05010f']} />
        <ambientLight intensity={0.35} />
        <directionalLight position={[5, 10, 5]} intensity={1.2} color="#ffd0f0" />
        <Sky />
        <Sun />
        <Terrain />
        <SpaceDust />
        <WarpLines />
        <Planets />
        <Crystals />
        <Vault />
        <Portals />
        <Suspense fallback={null}>
          <Phoenix />
        </Suspense>
        <CameraRig />
        <Effects />
        <AdaptiveDpr />
      </Canvas>
    </div>
  )
}
