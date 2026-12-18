import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Edges, Float, Sparkles, useGLTF } from '@react-three/drei'
import * as THREE from 'three'
import { store, useSignal } from '../lib/store'
import { repoState } from '../hooks/useGithubRepos'
import { langColors, socials } from '../data/profile'
import { ANCHORS, KEYFRAMES } from './keyframes'
import { atmoFrag, planetFrag, planetVert, portalFrag, uvVert } from './shaders'

const tmp = new THREE.Vector3()
const tmp2 = new THREE.Vector3()

/* ── Phoenix companion: follows the camera like a game sidekick ───────── */
export function Phoenix() {
  const { scene } = useGLTF('/models/phoenix.glb')
  const group = useRef()

  const { model, rig } = useMemo(() => {
    scene.scale.setScalar(1)
    scene.position.set(0, 0, 0)
    scene.updateMatrixWorld(true)
    const box = new THREE.Box3().setFromObject(scene)
    const size = box.getSize(new THREE.Vector3())
    const center = box.getCenter(new THREE.Vector3())
    const s = 4.4 / Math.max(size.x, size.y, size.z)
    scene.scale.setScalar(s)
    scene.position.copy(center).multiplyScalar(-s)
    const rig = { left: [], right: [], tail: [], hair: [] }
    scene.traverse((o) => {
      if (o.isMesh) {
        o.frustumCulled = false
        if (o.material && 'emissiveIntensity' in o.material) o.material.emissiveIntensity = 0.9
      }
      if (o.isBone) {
        const n = o.name
        const entry = { bone: o, rest: o.quaternion.clone(), depth: Number((n.match(/_(\d+)_\d+$/) || [])[1] || 0) }
        if (/Left_Wing_[0-2]_/.test(n)) rig.left.push(entry)
        else if (/Right_Wing_[0-2]_/.test(n)) rig.right.push(entry)
        else if (/Tail_/.test(n)) rig.tail.push(entry)
        else if (/Hair_/.test(n)) rig.hair.push(entry)
      }
    })
    return { model: scene, rig }
  }, [scene])

  const q = useMemo(() => new THREE.Quaternion(), [])
  const axis = useMemo(() => new THREE.Vector3(), [])
  const prev = useRef(new THREE.Vector3(0, 4, -10))
  useFrame(({ clock, camera }, dt) => {
    const t = clock.elapsedTime
    // wing flap — procedural since the model ships without clips
    const flap = Math.sin(t * 5.2)
    const apply = (list, sign, amp, ax) => {
      list.forEach(({ bone, rest, depth }) => {
        axis.set(...ax)
        q.setFromAxisAngle(axis, sign * flap * amp * (1 - depth * 0.25))
        bone.quaternion.copy(rest).multiply(q)
      })
    }
    apply(rig.left, 1, 0.55, PHOENIX_AXIS)
    apply(rig.right, -1, 0.55, PHOENIX_AXIS)
    rig.tail.forEach(({ bone, rest }, i) => {
      q.setFromAxisAngle(axis.set(0, 1, 0), Math.sin(t * 2 - i * 0.5) * 0.12)
      bone.quaternion.copy(rest).multiply(q)
    })
    rig.hair.forEach(({ bone, rest }, i) => {
      q.setFromAxisAngle(axis.set(1, 0, 0), Math.sin(t * 3 - i * 0.3) * 0.08)
      bone.quaternion.copy(rest).multiply(q)
    })

    const wide = store.isMobile ? 2.6 : 7
    tmp.set(
      Math.sin(t * 0.38) * wide + camera.position.x,
      camera.position.y + 1.4 + Math.sin(t * 0.9) * 1.1 - flap * 0.15,
      camera.position.z - 15 + Math.sin(t * 0.27) * 4,
    )
    const g = group.current
    g.position.lerp(tmp, 1 - Math.exp(-dt * 1.6))
    tmp2.subVectors(g.position, prev.current)
    if (tmp2.lengthSq() > 1e-7) {
      tmp.copy(g.position).add(tmp2.normalize())
      const from = g.quaternion.clone()
      g.lookAt(tmp)
      const to = g.quaternion.clone()
      g.quaternion.copy(from).slerp(to, 1 - Math.exp(-dt * 3))
    }
    prev.current.copy(g.position)
  })

  return (
    <group ref={group} position={[0, 4, -10]}>
      <group rotation={PHOENIX_ROT}>
        <primitive object={model} />
      </group>
      <pointLight color="#ff7a2b" intensity={30} distance={14} />
    </group>
  )
}
const PHOENIX_AXIS = [0, 0, 1]
const PHOENIX_ROT = [0, -Math.PI / 2, 0]
useGLTF.preload('/models/phoenix.glb')

/* ── Project planets: one procedural world per GitHub repo ───────────── */
function Planet({ repo, index, position }) {
  const ref = useRef()
  const [a, b] = langColors(repo.language)
  const radius = { LEGENDARY: 1.7, EPIC: 1.45, RAID: 1.5, RARE: 1.2, COMMON: 1 }[repo.rarity]
  const uniforms = useMemo(
    () => ({
      uA: { value: new THREE.Color(a) },
      uB: { value: new THREE.Color(b) },
      uTime: { value: 0 },
      uSeed: { value: index * 3.17 + 1.3 },
      uHover: { value: 0 },
    }),
    [a, b, index],
  )
  const atmo = useMemo(
    () => ({ uColor: { value: new THREE.Color(b) }, uHover: uniforms.uHover }),
    [b, uniforms],
  )
  const ring = useRef()
  useFrame(({ clock }, dt) => {
    uniforms.uTime.value = clock.elapsedTime
    const hot = store.hoverProject === index ? 1 : 0
    uniforms.uHover.value += (hot - uniforms.uHover.value) * (1 - Math.exp(-dt * 6))
    const s = 1 + uniforms.uHover.value * 0.35
    ref.current.scale.setScalar(s)
    ref.current.rotation.y += dt * (0.15 + uniforms.uHover.value * 0.8)
    if (ring.current) ring.current.rotation.z += dt * 0.2
  })
  const hasRing = repo.rarity === 'LEGENDARY' || repo.rarity === 'EPIC'
  return (
    <Float speed={1.2} floatIntensity={1.4} rotationIntensity={0.3}>
      <group position={position}>
        <group ref={ref}>
          <mesh>
            <sphereGeometry args={[radius, 48, 48]} />
            <shaderMaterial vertexShader={planetVert} fragmentShader={planetFrag} uniforms={uniforms} />
          </mesh>
          <mesh scale={1.22}>
            <sphereGeometry args={[radius, 32, 32]} />
            <shaderMaterial
              vertexShader={planetVert}
              fragmentShader={atmoFrag}
              uniforms={atmo}
              side={THREE.BackSide}
              transparent
              depthWrite={false}
              blending={THREE.AdditiveBlending}
            />
          </mesh>
          {hasRing && (
            <group rotation={[1.2, 0.3, 0]}>
              <mesh ref={ring}>
                <ringGeometry args={[radius * 1.45, radius * 2.15, 96]} />
                <meshBasicMaterial
                  color={b}
                  transparent
                  opacity={0.45}
                  side={THREE.DoubleSide}
                  blending={THREE.AdditiveBlending}
                  depthWrite={false}
                />
              </mesh>
            </group>
          )}
          {repo.rarity === 'RAID' &&
            [0, 1, 2].map((m) => (
              <Moon key={m} r={radius * (1.9 + m * 0.5)} speed={0.6 - m * 0.15} color={a} />
            ))}
        </group>
      </group>
    </Float>
  )
}

function Moon({ r, speed, color }) {
  const ref = useRef()
  useFrame(({ clock }) => {
    const t = clock.elapsedTime * speed
    ref.current.position.set(Math.cos(t) * r, Math.sin(t * 1.3) * 0.6, Math.sin(t) * r)
  })
  return (
    <mesh ref={ref}>
      <icosahedronGeometry args={[0.22, 1]} />
      <meshBasicMaterial color={color} toneMapped={false} />
    </mesh>
  )
}

export function Planets() {
  const { repos } = useSignal(repoState)
  const list = repos.slice(0, store.isMobile ? 8 : 12)
  const zStart = KEYFRAMES[1].p.z - 16
  const zEnd = KEYFRAMES[3].p.z - 4
  return list.map((repo, i) => {
    const t = list.length > 1 ? i / (list.length - 1) : 0
    const side = i % 2 ? 1 : -1
    const spread = store.isMobile ? 4.2 : 7.5
    const position = [
      side * (spread + ((i * 37) % 5) * 0.6),
      2.4 + ((i * 53) % 7) * 0.55,
      zStart + (zEnd - zStart) * t,
    ]
    return <Planet key={repo.id} repo={repo} index={i} position={position} />
  })
}

/* ── Arsenal: a crystal for every language in the quest log ──────────── */
export function Crystals() {
  const { repos } = useSignal(repoState)
  const langs = useMemo(() => {
    const m = new Map()
    repos.forEach((r) => {
      const k = r.language || 'Other'
      m.set(k, (m.get(k) || 0) + 1)
    })
    return [...m.entries()].sort((x, y) => y[1] - x[1])
  }, [repos])
  const core = useRef()
  const rings = useRef()
  useFrame((_, dt) => {
    core.current.rotation.x += dt * 0.2
    core.current.rotation.y += dt * 0.3
    rings.current.rotation.z += dt * 0.15
    rings.current.rotation.y += dt * 0.1
  })
  return (
    <group position={ANCHORS.arsenal}>
      <mesh ref={core}>
        <icosahedronGeometry args={[1.6, 1]} />
        <meshBasicMaterial color="#b6ff3b" wireframe toneMapped={false} />
      </mesh>
      <group ref={rings}>
        {[2.6, 3.3].map((r, i) => (
          <mesh key={r} rotation={[Math.PI / 2 + i * 0.6, i * 0.4, 0]}>
            <torusGeometry args={[r, 0.025, 8, 128]} />
            <meshBasicMaterial color={i ? '#ff2bd6' : '#22e6ff'} toneMapped={false} />
          </mesh>
        ))}
      </group>
      {langs.map(([lang, count], i) => (
        <Crystal key={lang} index={i} total={langs.length} lang={lang} count={count} />
      ))}
      <Sparkles count={60} scale={[14, 8, 14]} size={4} speed={0.5} color="#b6ff3b" />
    </group>
  )
}

function Crystal({ index, total, lang, count }) {
  const ref = useRef()
  const [a] = langColors(lang === 'Other' ? null : lang)
  const size = Math.min(0.5 + count * 0.12, 1.5)
  useFrame(({ clock }, dt) => {
    const t = clock.elapsedTime * 0.25 + (index / total) * Math.PI * 2
    const r = store.isMobile ? 3.8 : 5.6
    ref.current.position.set(Math.cos(t) * r, Math.sin(t * 2) * 0.8, Math.sin(t) * r * 0.6)
    ref.current.rotation.y += dt
    const hot = store.hoverLang === index ? 1.5 : 1
    ref.current.scale.lerp(tmp.setScalar(hot), 1 - Math.exp(-dt * 8))
  })
  return (
    <group ref={ref}>
      <mesh scale={[size * 0.7, size * 1.3, size * 0.7]}>
        <octahedronGeometry args={[1, 0]} />
        <meshStandardMaterial
          color={a}
          emissive={a}
          emissiveIntensity={1.4}
          flatShading
          metalness={0.4}
          roughness={0.15}
        />
        <Edges color="#ffffff" threshold={1} />
      </mesh>
    </group>
  )
}

/* ── Locked vault for the gallery zone ───────────────────────────────── */
export function Vault() {
  const chest = useRef()
  const lock = useRef()
  const lockMat = useRef()
  const runes = useRef()
  useFrame(({ clock }, dt) => {
    const t = clock.elapsedTime
    const since = (performance.now() - store.vaultHit) / 1000
    const shake = since < 0.6 ? (0.6 - since) * 0.35 : 0
    chest.current.position.x = Math.sin(t * 60) * shake
    chest.current.rotation.y = Math.sin(t * 0.4) * 0.35
    lock.current.rotation.z = Math.sin(t * 50) * shake * 0.8
    lockMat.current.color.set(since < 0.6 ? '#ff2b4a' : '#ff2bd6')
    runes.current.rotation.y += dt * 0.4
    runes.current.children.forEach((c, i) => (c.rotation.z += dt * (i ? -0.6 : 0.5)))
  })
  return (
    <group position={ANCHORS.vault}>
      <group ref={chest}>
        <mesh position={[0, 0.7, 0]}>
          <boxGeometry args={[3, 1.4, 2]} />
          <meshStandardMaterial color="#120a24" metalness={0.8} roughness={0.35} />
          <Edges color="#22e6ff" />
        </mesh>
        <mesh position={[0, 1.75, 0]}>
          <boxGeometry args={[3.1, 0.7, 2.1]} />
          <meshStandardMaterial color="#1b0f36" metalness={0.8} roughness={0.3} />
          <Edges color="#22e6ff" />
        </mesh>
        <group ref={lock} position={[0, 1.05, 1.08]}>
          <mesh position={[0, 0.42, 0]}>
            <torusGeometry args={[0.3, 0.07, 12, 32, Math.PI]} />
            <meshBasicMaterial color="#ffd23d" toneMapped={false} />
          </mesh>
          <mesh>
            <boxGeometry args={[0.8, 0.65, 0.2]} />
            <meshBasicMaterial ref={lockMat} color="#ff2bd6" toneMapped={false} />
          </mesh>
        </group>
      </group>
      <group ref={runes} position={[0, 1.2, 0]}>
        {[3, 3.8].map((r, i) => (
          <mesh key={r} rotation={[Math.PI / 2 + (i ? 0.35 : -0.2), 0, 0]}>
            <torusGeometry args={[r, 0.03, 6, 6 + i * 2]} />
            <meshBasicMaterial color={i ? '#ff2bd6' : '#ffd23d'} toneMapped={false} />
          </mesh>
        ))}
      </group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.35, 0]}>
        <ringGeometry args={[3.4, 3.6, 64]} />
        <meshBasicMaterial color="#22e6ff" toneMapped={false} />
      </mesh>
      <pointLight color="#ff2bd6" intensity={25} distance={12} position={[0, 4, 3]} />
      <Sparkles count={50} scale={[8, 5, 8]} position={[0, 2, 0]} size={3} color="#ffd23d" />
    </group>
  )
}

/* ── Multiplayer portals for each social link ────────────────────────── */
function Portal({ social, index, position, scale }) {
  const ring = useRef()
  const group = useRef()
  const uniforms = useMemo(
    () => ({
      uColor: { value: new THREE.Color(social.color) },
      uTime: { value: index * 2 },
      uHover: { value: 0 },
    }),
    [social.color, index],
  )
  useFrame((_, dt) => {
    const hot = store.hoverPortal === index ? 1 : 0
    uniforms.uHover.value += (hot - uniforms.uHover.value) * (1 - Math.exp(-dt * 6))
    uniforms.uTime.value += dt
    ring.current.rotation.z += dt * (0.4 + uniforms.uHover.value * 3)
    group.current.scale.setScalar(scale * (1 + uniforms.uHover.value * 0.2))
  })
  return (
    <group ref={group} position={position}>
      <mesh>
        <circleGeometry args={[1.7, 64]} />
        <shaderMaterial
          vertexShader={uvVert}
          fragmentShader={portalFrag}
          uniforms={uniforms}
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </mesh>
      <mesh ref={ring}>
        <torusGeometry args={[1.85, 0.09, 8, 6]} />
        <meshBasicMaterial color={social.color} toneMapped={false} />
      </mesh>
      <mesh>
        <torusGeometry args={[2.05, 0.02, 8, 96]} />
        <meshBasicMaterial color="#ffffff" toneMapped={false} />
      </mesh>
      <Sparkles count={24} scale={4.5} size={3} speed={0.8} color={social.color} />
    </group>
  )
}

export function Portals() {
  const mobile = store.isMobile
  const pos = mobile
    ? [[-2.3, 3, 0], [2.3, 3, 0], [-2.3, -1.2, 0], [2.3, -1.2, 0]]
    : [[-7.5, 0, 0], [-2.5, 0, 0], [2.5, 0, 0], [7.5, 0, 0]]
  return (
    <group position={ANCHORS.portals}>
      {socials.map((s, i) => (
        <Portal key={s.name} social={s} index={i} position={pos[i]} scale={mobile ? 0.95 : 1} />
      ))}
    </group>
  )
}
