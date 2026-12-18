import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Sparkles, Stars } from '@react-three/drei'
import * as THREE from 'three'
import { store } from '../lib/store'
import {
  glowFrag,
  skyFrag,
  skyVert,
  sunFrag,
  terrainFrag,
  terrainVert,
  uvVert,
} from './shaders'

const HORIZON = new THREE.Color('#2a0748')

export function Sky() {
  const ref = useRef()
  const uniforms = useMemo(
    () => ({
      uHorizon: { value: HORIZON },
      uMid: { value: new THREE.Color('#14042e') },
      uTop: { value: new THREE.Color('#030109') },
    }),
    [],
  )
  useFrame(({ camera }) => ref.current.position.copy(camera.position))
  return (
    <mesh ref={ref} renderOrder={-10}>
      <sphereGeometry args={[600, 32, 16]} />
      <shaderMaterial
        vertexShader={skyVert}
        fragmentShader={skyFrag}
        uniforms={uniforms}
        side={THREE.BackSide}
        depthWrite={false}
      />
    </mesh>
  )
}

export function Terrain() {
  const mat = useRef()
  const geo = useMemo(() => {
    const segZ = store.isMobile ? 220 : 340
    const g = new THREE.PlaneGeometry(180, 360, store.isMobile ? 110 : 170, segZ)
    g.rotateX(-Math.PI / 2)
    return g
  }, [])
  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uCamZ: { value: 0 },
      uLow: { value: new THREE.Color('#1fd6ff') },
      uHigh: { value: new THREE.Color('#ff2bd6') },
      uHorizon: { value: HORIZON },
    }),
    [],
  )
  useFrame(({ clock, camera }) => {
    uniforms.uTime.value = clock.elapsedTime
    uniforms.uCamZ.value = camera.position.z
  })
  return (
    <mesh geometry={geo} position={[0, 0, -130]} frustumCulled={false}>
      <shaderMaterial
        ref={mat}
        vertexShader={terrainVert}
        fragmentShader={terrainFrag}
        uniforms={uniforms}
      />
    </mesh>
  )
}

export function Sun() {
  const group = useRef()
  const uniforms = useMemo(() => ({ uTime: { value: 0 } }), [])
  const glow = useMemo(
    () => ({ uColor: { value: new THREE.Color('#ff3d8b') }, uStrength: { value: 0.9 } }),
    [],
  )
  useFrame(({ clock, camera }) => {
    uniforms.uTime.value = clock.elapsedTime
    group.current.position.set(camera.position.x * 0.6, 24, camera.position.z - 240)
  })
  return (
    <group ref={group}>
      <mesh scale={150} position={[0, 0, -2]}>
        <planeGeometry />
        <shaderMaterial
          vertexShader={uvVert}
          fragmentShader={glowFrag}
          uniforms={glow}
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </mesh>
      <mesh scale={72}>
        <planeGeometry />
        <shaderMaterial vertexShader={uvVert} fragmentShader={sunFrag} uniforms={uniforms} />
      </mesh>
    </group>
  )
}

export function SpaceDust() {
  const ref = useRef()
  useFrame(({ camera }) => {
    ref.current.position.set(0, 0, camera.position.z)
  })
  return (
    <group ref={ref}>
      <Stars radius={260} depth={60} count={store.isMobile ? 2000 : 4500} factor={6} fade speed={0.6} />
      <Sparkles
        count={store.isMobile ? 50 : 120}
        scale={[40, 16, 50]}
        position={[0, 6, -20]}
        size={3}
        speed={0.35}
        color="#9ef6ff"
        opacity={0.8}
      />
    </group>
  )
}

/* Hyperspace streaks that stretch with scroll velocity. */
export function WarpLines() {
  const N = store.isMobile ? 140 : 320
  const ref = useRef()
  const { geo, data } = useMemo(() => {
    const data = new Float32Array(N * 3)
    for (let i = 0; i < N; i++) {
      const a = Math.random() * Math.PI * 2
      const r = 6 + Math.random() * 28
      data[i * 3] = Math.cos(a) * r
      data[i * 3 + 1] = Math.sin(a) * r * 0.55 + 6
      data[i * 3 + 2] = -Math.random() * 140
    }
    const geo = new THREE.BufferGeometry()
    geo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(N * 6), 3))
    return { geo, data }
  }, [N])
  const mat = useRef()
  useFrame(({ camera }, dt) => {
    const speed = Math.min(Math.abs(store.vel), 60)
    const pos = geo.attributes.position.array
    const step = (4 + speed * 2.2) * dt * 10
    const len = 0.4 + speed * 0.35
    for (let i = 0; i < N; i++) {
      let z = data[i * 3 + 2] + step
      if (z > 8) z -= 148
      data[i * 3 + 2] = z
      const x = data[i * 3]
      const y = data[i * 3 + 1]
      pos[i * 6] = x
      pos[i * 6 + 1] = y
      pos[i * 6 + 2] = z
      pos[i * 6 + 3] = x
      pos[i * 6 + 4] = y
      pos[i * 6 + 5] = z - len
    }
    geo.attributes.position.needsUpdate = true
    ref.current.position.set(camera.position.x, 0, camera.position.z)
    mat.current.opacity = 0.12 + Math.min(speed / 30, 1) * 0.7
  })
  return (
    <lineSegments ref={ref} geometry={geo} frustumCulled={false}>
      <lineBasicMaterial
        ref={mat}
        color="#7ff3ff"
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </lineSegments>
  )
}
