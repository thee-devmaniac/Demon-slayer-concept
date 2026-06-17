import { useRef, useEffect } from 'react'
import { motion, useInView } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

function RedMoon() {
  const moonRef = useRef(null)

  useEffect(() => {
    if (!moonRef.current) return
    gsap.to(moonRef.current, {
      filter: 'brightness(1.25) saturate(1.3)',
      duration: 3, repeat: -1, yoyo: true, ease: 'sine.inOut',
    })
  }, [])

  return (
    <div aria-hidden="true" style={{
      position: 'absolute', top: 'clamp(2rem, 8vh, 6rem)',
      left: '50%', transform: 'translateX(-50%)',
      zIndex: 1, pointerEvents: 'none',
    }}>
      <div
        ref={moonRef}
        style={{
          width: 'clamp(180px, 25vw, 320px)', height: 'clamp(180px, 25vw, 320px)',
          borderRadius: '50%',
          background: 'radial-gradient(circle at 35% 35%, #FF4B2B 0%, #C1121F 45%, #7A0C14 100%)',
          boxShadow: '0 0 100px rgba(193,18,31,0.6), 0 0 220px rgba(193,18,31,0.35), inset -30px -30px 60px rgba(0,0,0,0.4)',
        }}
      />
      <div style={{
        position: 'absolute', inset: '-40px',
        borderRadius: '50%', border: '1px solid rgba(193,18,31,0.2)',
      }}/>
    </div>
  )
}

function EmberRain({ count = 40 }) {
  return (
    <div aria-hidden="true" style={{
      position: 'absolute', inset: 0, overflow: 'hidden',
      zIndex: 2, pointerEvents: 'none',
    }}>
      {Array.from({ length: count }, (_, i) => {
        const left  = Math.random() * 100
        const dur   = 2.5 + Math.random() * 4
        const delay = Math.random() * 5
        const size  = 1 + Math.random() * 2.5
        return (
          <span key={i} style={{
            position: 'absolute', top: '-5%', left: `${left}%`,
            width: `${size}px`, height: `${size * 6}px`,
            background: 'linear-gradient(to bottom, transparent, #C1121F, transparent)',
            opacity: 0.5,
            animation: `final-fall ${dur}s ${delay}s infinite linear`,
          }}/>
        )
      })}
      <style>{`
        @keyframes final-fall {
          0%   { transform: translateY(-10vh); opacity: 0; }
          10%  { opacity: 0.6; }
          90%  { opacity: 0.3; }
          100% { transform: translateY(110vh); opacity: 0; }
        }
      `}</style>
    </div>
  )
}

function CollapsingGround() {
  const groundRef = useRef(null)

  useEffect(() => {
    if (!groundRef.current) return
    const cracks = groundRef.current.querySelectorAll('.crack-line')

    const st = ScrollTrigger.create({
      trigger: groundRef.current, start: 'top 70%',
      onEnter: () => {
        gsap.fromTo(cracks,
          { strokeDashoffset: 1000, opacity: 0 },
          { strokeDashoffset: 0, opacity: 0.5, duration: 2, stagger: 0.15, ease: 'power2.out' }
        )
      },
      once: true,
    })
    return () => st.kill()
  }, [])

  return (
    <svg
      ref={groundRef}
      aria-hidden="true"
      viewBox="0 0 1200 300"
      preserveAspectRatio="none"
      style={{
        position: 'absolute', bottom: 0, left: 0, right: 0,
        width: '100%', height: '300px', zIndex: 1, pointerEvents: 'none',
      }}
    >
      {[
        'M0,300 L200,150 L350,300',
        'M350,300 L450,100 L600,300',
        'M600,300 L750,180 L900,300',
        'M900,300 L1000,120 L1200,300',
        'M150,300 L280,220 L400,300',
        'M700,300 L820,200 L980,300',
      ].map((d, i) => (
        <path
          key={i} className="crack-line" d={d}
          fill="none" stroke="var(--crimson)" strokeWidth="1.5"
          strokeDasharray="1000" strokeDashoffset="1000" opacity="0"
        />
      ))}
    </svg>
  )
}

const COMBATANTS = [
  { side: 'corps', label: '鬼殺隊',   en: 'Demon Slayer Corps', color: '#4A9FBF' },
  { side: 'demon', label: '十二鬼月', en: 'Twelve Kizuki',      color: '#C1121F' },
]

function VersusBlock() {
  const ref    = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.4 })

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      style={{
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        gap: 'clamp(1.5rem, 4vw, 3rem)', marginTop: 'clamp(2.5rem, 5vh, 4rem)',
        flexWrap: 'wrap',
      }}
    >
      {COMBATANTS.map((c, i) => (
        <div key={c.side} style={{ display: 'flex', alignItems: 'center', gap: 'clamp(1.5rem, 4vw, 3rem)' }}>
          <div style={{ textAlign: 'center' }}>
            <div style={{
              fontFamily: 'var(--font-display)', fontSize: 'clamp(1.5rem, 3vw, 2.2rem)',
              color: c.color, letterSpacing: '0.15em',
              textShadow: `0 0 20px ${c.color}66`, marginBottom: '0.3rem',
            }}>
              {c.label}
            </div>
            <div style={{
              fontFamily: 'var(--font-mono)', fontSize: '0.6rem',
              letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--fog)',
            }}>
              {c.en}
            </div>
          </div>

          {i === 0 && (
            <div style={{
              fontFamily: 'var(--font-display)', fontSize: 'clamp(1.5rem, 3vw, 2.5rem)',
              color: 'var(--parchment)', opacity: 0.3, fontStyle: 'italic',
            }}>
              VS
            </div>
          )}
        </div>
      ))}
    </motion.div>
  )
}

const BATTLE_STATS = [
  { value: '9',  label: 'Hashira Standing'  },
  { value: '12', label: 'Demon Moons Faced' },
  { value: '1',  label: 'Demon King'        },
  { value: '∞',  label: 'Resolve'           },
]

export default function FinalBattle() {
  const headRef  = useRef(null)
  const inView   = useInView(headRef, { once: true, amount: 0.4 })
  const titleRef = useRef(null)

  useEffect(() => {
    if (!titleRef.current) return
    const st = ScrollTrigger.create({
      trigger: titleRef.current, start: 'top 75%',
      onEnter: () => {
        gsap.fromTo(titleRef.current,
          { clipPath: 'inset(0 100% 0 0)', opacity: 0 },
          { clipPath: 'inset(0 0% 0 0)', opacity: 1, duration: 1.1, ease: 'power4.out' }
        )
      },
      once: true,
    })
    return () => st.kill()
  }, [])

  return (
    <section id="finalbattle" style={{
      position: 'relative', minHeight: '100vh',
      display: 'flex', flexDirection: 'column', justifyContent: 'center',
      padding: 'clamp(5rem, 10vw, 9rem) clamp(1.5rem, 5vw, 4rem)',
      background: 'linear-gradient(to bottom, var(--ink) 0%, #1a0608 50%, var(--ink) 100%)',
      overflow: 'hidden',
    }}>
      <RedMoon />
      <EmberRain count={45} />

      <div aria-hidden="true" style={{
        position: 'absolute', inset: 0,
        background: 'radial-gradient(ellipse at top, rgba(193,18,31,0.18) 0%, transparent 60%)',
        zIndex: 1, pointerEvents: 'none',
      }}/>

      <div aria-hidden="true" style={{
        position: 'absolute', inset: 0,
        background: 'repeating-linear-gradient(180deg, transparent 0px, rgba(193,18,31,0.02) 40px, transparent 80px)',
        zIndex: 1, pointerEvents: 'none',
      }}/>

      <CollapsingGround />

      <div style={{ position: 'relative', zIndex: 3, textAlign: 'center', maxWidth: '900px', margin: '0 auto' }}>
        <motion.div
          ref={headRef}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="eyebrow"
          style={{ justifyContent: 'center', marginBottom: '1.5rem' }}
        >
          The Final War Begins
        </motion.div>

        <h2
          ref={titleRef}
          style={{
            fontFamily: 'var(--font-display)', fontSize: 'clamp(3rem, 9vw, 7rem)',
            color: 'var(--crimson)', letterSpacing: '0.06em', lineHeight: 1.05,
            marginBottom: '0.3em',
            textShadow: '0 0 40px rgba(193,18,31,0.5), 0 0 100px rgba(193,18,31,0.3)',
            opacity: 0,
          }}
        >
          無限城の戦い
        </h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          style={{
            fontFamily: 'var(--font-mono)', fontSize: '0.78rem',
            letterSpacing: '0.32em', textTransform: 'uppercase',
            color: 'var(--parchment-dim)', marginBottom: '2rem',
          }}
        >
          The Battle of the Infinity Castle
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
          style={{
            fontFamily: 'var(--font-body)', fontSize: 'clamp(1.05rem, 1.8vw, 1.25rem)',
            color: 'var(--parchment-dim)', lineHeight: 1.85,
            maxWidth: '620px', margin: '0 auto',
          }}
        >
          Every Hashira. Every remaining Upper Moon. Two hundred years of grief,
          training, and sacrifice converge inside a fortress that should not exist —
          for one night that will decide whether the sun rises on a world free of demons,
          or one that finally, completely, belongs to <span style={{ color: 'var(--crimson)', fontStyle: 'italic' }}>Muzan Kibutsuji</span>.
        </motion.p>

        <VersusBlock />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          style={{
            display: 'flex', justifyContent: 'center',
            gap: 'clamp(1.5rem, 5vw, 4rem)', flexWrap: 'wrap',
            marginTop: 'clamp(3rem, 6vh, 5rem)', paddingTop: 'clamp(2rem, 4vh, 3rem)',
            borderTop: '1px solid rgba(193,18,31,0.15)',
          }}
        >
          {BATTLE_STATS.map(({ value, label }) => (
            <div key={label} style={{ textAlign: 'center' }}>
              <div style={{
                fontFamily: 'var(--font-display)', fontSize: 'clamp(2rem, 4vw, 3rem)',
                color: 'var(--crimson)', lineHeight: 1, marginBottom: '0.3em',
                textShadow: '0 0 20px rgba(193,18,31,0.5)',
              }}>
                {value}
              </div>
              <div style={{
                fontFamily: 'var(--font-mono)', fontSize: '0.6rem',
                letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--fog)',
              }}>
                {label}
              </div>
            </div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.6, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
          style={{ marginTop: 'clamp(2.5rem, 5vh, 4rem)' }}
        >
          <button
            onClick={() => document.querySelector('#timeline')?.scrollIntoView({ behavior: 'smooth' })}
            data-cursor
            style={{
              fontFamily: 'var(--font-mono)', fontSize: '0.72rem',
              letterSpacing: '0.22em', textTransform: 'uppercase',
              background: 'transparent', color: 'var(--crimson)',
              border: '1px solid var(--crimson)', padding: '0.95rem 2.4rem',
              borderRadius: '2px', cursor: 'none',
              transition: 'background 0.25s, color 0.25s, box-shadow 0.25s',
            }}
            onMouseEnter={e => {
              e.currentTarget.style.background = 'var(--crimson)'
              e.currentTarget.style.color      = 'var(--parchment)'
              e.currentTarget.style.boxShadow  = '0 0 40px var(--glow-crimson)'
            }}
            onMouseLeave={e => {
              e.currentTarget.style.background = 'transparent'
              e.currentTarget.style.color      = 'var(--crimson)'
              e.currentTarget.style.boxShadow  = 'none'
            }}
          >
            Watch the Saga Unfold
          </button>
        </motion.div>
      </div>

      <div aria-hidden="true" style={{
        position: 'absolute', bottom: 0, left: 0, right: 0, height: '200px',
        background: 'linear-gradient(to bottom, transparent, var(--ink))',
        zIndex: 4, pointerEvents: 'none',
      }}/>
    </section>
  )
}