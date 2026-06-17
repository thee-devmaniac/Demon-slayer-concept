import { useRef, useMemo, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { motion, useInView } from 'framer-motion'

function Staircase({ position, rotation, color, speed, phase }) {
  const groupRef = useRef()
  const steps    = 8

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime()
    groupRef.current.position.y = position[1] + Math.sin(t * speed + phase) * 0.4
    groupRef.current.rotation.y = rotation[1] + t * speed * 0.15
    groupRef.current.rotation.x = rotation[0] + Math.sin(t * speed * 0.5 + phase) * 0.05
    groupRef.current.children.forEach((child, i) => {
      if (child.material) {
        child.material.opacity = 0.35 + Math.sin(t * 0.4 + i * 0.3 + phase) * 0.15
      }
    })
  })

  return (
    <group ref={groupRef} position={position} rotation={rotation}>
      {Array.from({ length: steps }, (_, i) => (
        <mesh key={i} position={[i * 0.35 - (steps * 0.35) / 2, i * 0.18, 0]}>
          <boxGeometry args={[0.32, 0.06, 0.9]} />
          <meshBasicMaterial color={color} transparent opacity={0.4} wireframe={i % 3 === 0} />
        </mesh>
      ))}
    </group>
  )
}

function CorridorRing({ radius, tubeRadius, color, speed, phase, tilt }) {
  const meshRef = useRef()
  useFrame(({ clock }) => {
    const t = clock.getElapsedTime()
    meshRef.current.rotation.x = tilt + t * speed
    meshRef.current.rotation.z = t * speed * 0.4 + phase
    meshRef.current.material.opacity = 0.12 + Math.sin(t * 0.6 + phase) * 0.06
  })
  return (
    <mesh ref={meshRef}>
      <torusGeometry args={[radius, tubeRadius, 6, 60]} />
      <meshBasicMaterial color={color} transparent opacity={0.15} />
    </mesh>
  )
}

function CastleShards({ count = 60 }) {
  const meshRef = useRef()
  const dummy   = useMemo(() => new THREE.Object3D(), [])

  const shards = useMemo(() => Array.from({ length: count }, () => ({
    position:   [(Math.random() - 0.5) * 22, (Math.random() - 0.5) * 14, (Math.random() - 0.5) * 10 - 2],
    rotSpeed:   [(Math.random() - 0.5) * 0.008, (Math.random() - 0.5) * 0.012, (Math.random() - 0.5) * 0.006],
    floatSpeed: 0.003 + Math.random() * 0.005,
    floatPhase: Math.random() * Math.PI * 2,
    scale:      0.06 + Math.random() * 0.14,
  })), [count])

  const rotations = useMemo(() => shards.map(() => [
    Math.random() * Math.PI * 2,
    Math.random() * Math.PI * 2,
    Math.random() * Math.PI * 2,
  ]), [shards])

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime()
    shards.forEach((s, i) => {
      rotations[i][0] += s.rotSpeed[0]
      rotations[i][1] += s.rotSpeed[1]
      rotations[i][2] += s.rotSpeed[2]
      const y = s.position[1] + Math.sin(t * s.floatSpeed * 60 + s.floatPhase) * 0.35
      dummy.position.set(s.position[0], y, s.position[2])
      dummy.rotation.set(...rotations[i])
      dummy.scale.setScalar(s.scale)
      dummy.updateMatrix()
      meshRef.current.setMatrixAt(i, dummy.matrix)
    })
    meshRef.current.instanceMatrix.needsUpdate = true
  })

  return (
    <instancedMesh ref={meshRef} args={[null, null, count]}>
      <octahedronGeometry args={[1, 0]} />
      <meshBasicMaterial color="#C1121F" transparent opacity={0.35} />
    </instancedMesh>
  )
}

function MirrorFloor() {
  const meshRef = useRef()
  useFrame(({ clock }) => {
    const t = clock.getElapsedTime()
    meshRef.current.material.opacity = 0.06 + Math.sin(t * 0.3) * 0.02
  })
  return (
    <mesh ref={meshRef} rotation={[-Math.PI / 2, 0, 0]} position={[0, -3.5, 0]}>
      <planeGeometry args={[30, 30, 20, 20]} />
      <meshBasicMaterial color="#C1121F" transparent opacity={0.07} wireframe />
    </mesh>
  )
}

function Portal({ position, rotation, color, scale = 1 }) {
  const ringRef  = useRef()
  const innerRef = useRef()
  useFrame(({ clock }) => {
    const t = clock.getElapsedTime()
    ringRef.current.rotation.z  = t * 0.2
    innerRef.current.rotation.z = -t * 0.35
    innerRef.current.material.opacity = 0.08 + Math.sin(t * 0.5) * 0.04
  })
  return (
    <group position={position} rotation={rotation} scale={scale}>
      <mesh ref={ringRef}>
        <torusGeometry args={[1.2, 0.04, 8, 48]} />
        <meshBasicMaterial color={color} transparent opacity={0.5} />
      </mesh>
      <mesh ref={innerRef}>
        <circleGeometry args={[1.15, 32]} />
        <meshBasicMaterial color={color} transparent opacity={0.1} side={THREE.DoubleSide} />
      </mesh>
    </group>
  )
}

function CastleCamera({ scrollProgress }) {
  useFrame(({ clock, camera }) => {
    const t = clock.getElapsedTime()
    camera.position.x = Math.sin(t * 0.06) * 1.2
    camera.position.y = Math.cos(t * 0.04) * 0.8 + scrollProgress * -2
    camera.position.z = 7 + scrollProgress * 3
    camera.rotation.z = Math.sin(t * 0.05) * 0.04
    camera.lookAt(0, 0, 0)
  })
  return null
}

function CastleScene({ scrollProgress }) {
  const STAIRCASES = useMemo(() => [
    { position: [-4.5,  1.0, -2], rotation: [0.2,  0.5, 0.1], color: '#C1121F', speed: 0.007, phase: 0   },
    { position: [ 4.0, -0.5, -3], rotation: [0.1, -0.4, 0.2], color: '#D4A017', speed: 0.005, phase: 1.2 },
    { position: [-2.0, -2.0, -1], rotation: [0.3,  1.2, 0.0], color: '#4A9FBF', speed: 0.009, phase: 2.4 },
    { position: [ 2.5,  2.5, -4], rotation: [0.0, -0.8, 0.3], color: '#9B7FD4', speed: 0.006, phase: 3.6 },
    { position: [-5.5, -1.5, -2], rotation: [0.15, 0.9, 0.1], color: '#C1121F', speed: 0.008, phase: 4.8 },
    { position: [ 5.5,  0.5, -3], rotation: [0.25,-1.1, 0.2], color: '#D4A017', speed: 0.004, phase: 0.6 },
  ], [])

  return (
    <>
      <ambientLight color="#100F18" intensity={0.4} />
      <pointLight position={[0,  3, 2]}  color="#C1121F" intensity={1.5} />
      <pointLight position={[-4, 0, 1]}  color="#4A9FBF" intensity={0.8} />
      <pointLight position={[4, -2, 1]}  color="#D4A017" intensity={0.6} />
      <CastleCamera scrollProgress={scrollProgress} />
      <CastleShards count={55} />
      <MirrorFloor />
      <CorridorRing radius={4.5} tubeRadius={0.02}  color="#C1121F" speed={0.004} phase={0}   tilt={0.3}  />
      <CorridorRing radius={3.2} tubeRadius={0.02}  color="#4A9FBF" speed={0.006} phase={1.0} tilt={0.8}  />
      <CorridorRing radius={5.8} tubeRadius={0.015} color="#D4A017" speed={0.003} phase={2.0} tilt={-0.5} />
      <CorridorRing radius={2.4} tubeRadius={0.025} color="#9B7FD4" speed={0.008} phase={0.5} tilt={1.2}  />
      <Portal position={[-3.5, 1.5, -4]} rotation={[0.2,  0.4, 0]}   color="#C1121F" scale={1.2} />
      <Portal position={[ 3.8,-0.8, -5]} rotation={[0.1, -0.3, 0.1]} color="#D4A017" scale={0.9} />
      <Portal position={[ 0.0, 3.0, -6]} rotation={[0.3,  0.0, 0.2]} color="#4A9FBF" scale={1.5} />
      {STAIRCASES.map((s, i) => <Staircase key={i} {...s} />)}
    </>
  )
}

const CASTLE_FACTS = [
  { label: '無限城',   en: 'Infinite Rooms',       desc: "A castle with no fixed layout — rooms rearrange themselves by Nakime's biwa." },
  { label: '不可能',   en: 'Impossible Geometry',  desc: 'Staircases that lead into themselves. Corridors that fold back through space.' },
  { label: '迷宮',     en: 'The Labyrinth',        desc: 'Twelve Kizuki dwell within its walls. No demon slayer has ever left intact.' },
  { label: '最終決戦', en: 'Final Confrontation',  desc: 'The last battlefield. Every Hashira. Every Demon Moon. One night of absolute war.' },
]

export default function InfinityCastle() {
  const [scrollProgress] = useState(0)
  const headRef = useRef(null)
  const inView  = useInView(headRef, { once: true, amount: 0.3 })

  return (
    <section id="infinitycastle" style={{
      position: 'relative', minHeight: '100vh',
      background: 'var(--ink)', overflow: 'hidden',
    }}>
      {/* 3D Canvas */}
      <Canvas
        camera={{ position: [0, 0, 7], fov: 65 }}
        gl={{ alpha: true, antialias: true }}
        style={{ position: 'absolute', inset: 0, zIndex: 1, pointerEvents: 'none' }}
      >
        <CastleScene scrollProgress={scrollProgress} />
      </Canvas>

      {/* Vignette */}
      <div aria-hidden="true" style={{
        position: 'absolute', inset: 0, zIndex: 2, pointerEvents: 'none',
        background: 'radial-gradient(ellipse at center, rgba(10,10,15,0.2) 0%, rgba(10,10,15,0.75) 100%)',
      }}/>

      {/* Scanlines */}
      <div aria-hidden="true" style={{
        position: 'absolute', inset: 0, zIndex: 2, pointerEvents: 'none',
        background: 'repeating-linear-gradient(0deg, rgba(10,10,15,0.04) 0px, rgba(10,10,15,0.04) 1px, transparent 1px, transparent 3px)',
      }}/>

      {/* Content */}
      <div style={{
        position: 'relative', zIndex: 3,
        padding: 'clamp(5rem, 10vw, 9rem) clamp(1.5rem, 5vw, 4rem)',
        minHeight: '100vh', display: 'flex',
        flexDirection: 'column', justifyContent: 'space-between',
      }}>
        <motion.div
          ref={headRef}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          style={{ textAlign: 'center' }}
        >
          <div className="eyebrow" style={{ justifyContent: 'center', marginBottom: '1rem' }}>
            Nakime's Domain
          </div>
          <h2 style={{
            fontFamily: 'var(--font-display)', fontSize: 'clamp(2.5rem, 7vw, 5.5rem)',
            color: 'var(--parchment)', letterSpacing: '0.06em',
            lineHeight: 1, marginBottom: '0.3em',
          }}>
            無限城
          </h2>
          <p style={{
            fontFamily: 'var(--font-mono)', fontSize: '0.72rem',
            letterSpacing: '0.3em', textTransform: 'uppercase',
            color: 'var(--fog)', marginBottom: '0.5rem',
          }}>
            The Infinity Castle
          </p>
          <p style={{
            fontFamily: 'var(--font-body)', fontSize: 'clamp(1rem, 1.6vw, 1.1rem)',
            color: 'var(--parchment-dim)', maxWidth: '480px',
            margin: '0 auto', lineHeight: 1.75,
          }}>
            A structure with no fixed form. A labyrinth built from impossible geometry,
            folded space, and the will of Muzan Kibutsuji.
          </p>
        </motion.div>

        {/* Fact cards */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: 'clamp(0.8rem, 1.5vw, 1.2rem)',
          marginTop: 'clamp(3rem, 8vh, 6rem)',
        }}>
          {CASTLE_FACTS.map((fact, i) => (
            <motion.div
              key={fact.label}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
              style={{
                background:     'rgba(10,10,15,0.75)',
                backdropFilter: 'blur(12px)',
                border:         '1px solid rgba(193,18,31,0.2)',
                borderRadius:   '3px',
                padding:        'clamp(1.2rem, 2.5vw, 1.8rem)',
                position:       'relative',
                overflow:       'hidden',
              }}
            >
              <div style={{
                position: 'absolute', top: 0, left: 0, right: 0, height: '1px',
                background: 'linear-gradient(90deg, var(--crimson), transparent)', opacity: 0.6,
              }}/>
              <div style={{
                fontFamily: 'var(--font-display)', fontSize: '2rem',
                color: 'var(--crimson)', lineHeight: 1,
                marginBottom: '0.3rem', opacity: 0.7,
              }}>
                {fact.label}
              </div>
              <div style={{
                fontFamily: 'var(--font-mono)', fontSize: '0.62rem',
                letterSpacing: '0.2em', textTransform: 'uppercase',
                color: 'var(--parchment)', marginBottom: '0.6rem',
              }}>
                {fact.en}
              </div>
              <p style={{
                fontFamily: 'var(--font-body)', fontSize: '0.9rem',
                color: 'var(--parchment-dim)', lineHeight: 1.7,
              }}>
                {fact.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>

      <div aria-hidden="true" style={{
        position: 'absolute', bottom: 0, left: 0, right: 0, height: '160px',
        background: 'linear-gradient(to bottom, transparent, var(--ink))',
        zIndex: 4, pointerEvents: 'none',
      }}/>
    </section>
  )
}