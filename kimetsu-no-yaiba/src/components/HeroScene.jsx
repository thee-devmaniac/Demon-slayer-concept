import { useRef, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'

/* ── Floating particle field ─────────────────────────────────── */
function Particles({ count = 120 }) {
  const mesh = useRef()
  const dummy = useMemo(() => new THREE.Object3D(), [])

  const particles = useMemo(() => {
    return Array.from({ length: count }, () => ({
      position: [
        (Math.random() - 0.5) * 18,
        (Math.random() - 0.5) * 12,
        (Math.random() - 0.5) * 8,
      ],
      speed:  0.002 + Math.random() * 0.006,
      offset: Math.random() * Math.PI * 2,
      radius: 0.3 + Math.random() * 1.8,
    }))
  }, [count])

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime()
    particles.forEach((p, i) => {
      const x = p.position[0] + Math.sin(t * p.speed + p.offset) * 0.4
      const y = p.position[1] + Math.cos(t * p.speed * 0.7 + p.offset) * 0.3
      const z = p.position[2]
      dummy.position.set(x, y, z)
      dummy.scale.setScalar(p.radius * (0.85 + Math.sin(t * p.speed * 2 + p.offset) * 0.15))
      dummy.updateMatrix()
      mesh.current.setMatrixAt(i, dummy.matrix)
    })
    mesh.current.instanceMatrix.needsUpdate = true
  })

  return (
    <instancedMesh ref={mesh}>
      <octahedronGeometry args={[0.04, 0]} />
      <meshBasicMaterial color="#C1121F" transparent opacity={0.55} />
    </instancedMesh>
  )
}

/* ── Water breathing energy rings ────────────────────────────── */
function WaterRings() {
  const groupRef = useRef()

  const rings = useMemo(() => (
    Array.from({ length: 5 }, (_, i) => ({
      radius:    1.2 + i * 0.7,
      speed:     0.008 - i * 0.001,
      tiltX:     (Math.random() - 0.5) * 0.8,
      tiltZ:     (Math.random() - 0.5) * 0.6,
      phase:     (i / 5) * Math.PI * 2,
      xPos:      -3 + i * 0.3,
    }))
  ), [])

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime()
    groupRef.current.children.forEach((ring, i) => {
      const r = rings[i]
      ring.rotation.y = t * r.speed + r.phase
      ring.rotation.x = r.tiltX + Math.sin(t * 0.3 + r.phase) * 0.05
      ring.material.opacity = 0.12 + Math.sin(t * 0.5 + r.phase) * 0.06
    })
  })

  return (
    <group ref={groupRef} position={[-3, 0, -2]}>
      {rings.map((r, i) => (
        <mesh key={i} rotation={[r.tiltX, r.phase, r.tiltZ]}>
          <torusGeometry args={[r.radius, 0.015, 8, 80]} />
          <meshBasicMaterial color="#4A9FBF" transparent opacity={0.15} />
        </mesh>
      ))}
    </group>
  )
}

/* ── Nichirin sword shards (right cluster) ────────────────────── */
function SwordShards() {
  const groupRef = useRef()

  const shards = useMemo(() => (
    Array.from({ length: 8 }, (_, i) => ({
      position: [
        2.5 + (Math.random() - 0.5) * 3,
        (Math.random() - 0.5) * 4,
        (Math.random() - 0.5) * 2,
      ],
      rotation: [
        Math.random() * Math.PI,
        Math.random() * Math.PI,
        Math.random() * Math.PI,
      ],
      speed:  0.003 + Math.random() * 0.004,
      phase:  Math.random() * Math.PI * 2,
      color:  ['#C1121F','#D4A017','#4A9FBF'][i % 3],
    }))
  ), [])

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime()
    groupRef.current.children.forEach((shard, i) => {
      const s = shards[i]
      shard.position.y = s.position[1] + Math.sin(t * s.speed * 80 + s.phase) * 0.3
      shard.rotation.z = s.rotation[2] + t * s.speed * 20
    })
  })

  return (
    <group ref={groupRef}>
      {shards.map((s, i) => (
        <mesh key={i} position={s.position} rotation={s.rotation}>
          <tetrahedronGeometry args={[0.12 + Math.random() * 0.1, 0]} />
          <meshBasicMaterial color={s.color} transparent opacity={0.6} />
        </mesh>
      ))}
    </group>
  )
}

/* ── Camera drift ─────────────────────────────────────────────── */
function CameraDrift() {
  useFrame(({ clock, camera }) => {
    const t = clock.getElapsedTime()
    camera.position.x = Math.sin(t * 0.07) * 0.4
    camera.position.y = Math.cos(t * 0.05) * 0.25
  })
  return null
}

/* ── Ambient point lights ─────────────────────────────────────── */
function Lights() {
  const crimsonRef = useRef()
  const goldRef    = useRef()

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime()
    if (crimsonRef.current) crimsonRef.current.intensity = 1.2 + Math.sin(t * 0.8) * 0.4
    if (goldRef.current)    goldRef.current.intensity    = 0.8 + Math.sin(t * 0.6 + 1) * 0.3
  })

  return (
    <>
      <pointLight ref={crimsonRef} position={[-4, 2, 2]}  color="#C1121F" intensity={1.2} />
      <pointLight ref={goldRef}    position={[4,  -1, 1]}  color="#D4A017" intensity={0.8} />
      <pointLight                  position={[0,  3, -2]}  color="#4A9FBF" intensity={0.5} />
      <ambientLight color="#100F18" intensity={0.3} />
    </>
  )
}

/* ── Canvas export ────────────────────────────────────────────── */
export default function HeroScene() {
  return (
    <Canvas
      camera={{ position: [0, 0, 6], fov: 60 }}
      gl={{ alpha: true, antialias: true }}
      style={{
        position:       'absolute',
        inset:          0,
        zIndex:         2,
        pointerEvents:  'none',
      }}
    >
      <Lights />
      <CameraDrift />
      <Particles count={140} />
      <WaterRings />
      <SwordShards />
    </Canvas>
  )
}