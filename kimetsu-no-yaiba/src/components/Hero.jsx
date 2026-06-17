import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { motion } from 'framer-motion'
import HeroScene from './HeroScene'
import { assets } from '../assets/assets'

gsap.registerPlugin(ScrollTrigger)

/* ── Ember particle (pure CSS, no canvas) ─────────────────────── */
function Embers({ count = 28 }) {
  return (
    <div aria-hidden="true" style={{ position: 'absolute', inset: 0, overflow: 'hidden', zIndex: 3, pointerEvents: 'none' }}>
      {Array.from({ length: count }, (_, i) => {
        const left   = Math.random() * 100
        const delay  = Math.random() * 8
        const dur    = 6 + Math.random() * 8
        const size   = 2 + Math.random() * 3
        const driftX = (Math.random() - 0.5) * 120
        return (
          <span key={i} style={{
            position:   'absolute',
            bottom:     '-10px',
            left:       `${left}%`,
            width:      `${size}px`,
            height:     `${size}px`,
            borderRadius: '50%',
            background: i % 3 === 0 ? '#C1121F' : i % 3 === 1 ? '#D4A017' : '#FF4B2B',
            '--drift-x': `${driftX}px`,
            animation:  `ember-drift ${dur}s ${delay}s infinite linear`,
            boxShadow:  `0 0 ${size * 2}px currentColor`,
          }}/>
        )
      })}
    </div>
  )
}

/* ── Scanline overlay ─────────────────────────────────────────── */
function Scanline() {
  return (
    <div aria-hidden="true" style={{
      position:       'absolute',
      inset:          0,
      zIndex:         4,
      pointerEvents:  'none',
      overflow:       'hidden',
    }}>
      <div style={{
        position:   'absolute',
        left:       0,
        right:      0,
        height:     '2px',
        background: 'linear-gradient(90deg, transparent, rgba(193,18,31,0.15), transparent)',
        animation:  'scanline 8s linear infinite',
        top:        0,
      }}/>
    </div>
  )
}

export default function Hero() {
  const sectionRef = useRef(null)
  const bgARef     = useRef(null)
  const bgBRef     = useRef(null)
  const eyebrowRef = useRef(null)
  const line1Ref   = useRef(null)
  const line2Ref   = useRef(null)
  const subRef     = useRef(null)
  const descRef    = useRef(null)
  const ctasRef    = useRef(null)
  const statsRef   = useRef(null)
  const hintRef    = useRef(null)

  /* ── Entrance sequence ──────────────────────────────────────── */
  useEffect(() => {
    const tl = gsap.timeline({ delay: 0.2 })

    tl.fromTo(bgARef.current,
      { scale: 1.08 },
      { scale: 1, duration: 2.2, ease: 'power2.out' }
    )
    .fromTo(eyebrowRef.current,
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out' },
      0.6
    )
    .fromTo(line1Ref.current,
      { opacity: 0, y: 40, skewX: -3 },
      { opacity: 1, y: 0, skewX: 0, duration: 0.9, ease: 'power3.out' },
      0.85
    )
    .fromTo(line2Ref.current,
      { opacity: 0, y: 40, skewX: -3 },
      { opacity: 1, y: 0, skewX: 0, duration: 0.9, ease: 'power3.out' },
      1.0
    )
    .fromTo(subRef.current,
      { opacity: 0, y: 15 },
      { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out' },
      1.3
    )
    .fromTo(descRef.current,
      { opacity: 0, y: 15 },
      { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out' },
      1.45
    )
    .fromTo(ctasRef.current?.children ?? [],
      { opacity: 0, y: 20, scale: 0.95 },
      { opacity: 1, y: 0, scale: 1, duration: 0.5, stagger: 0.12, ease: 'back.out(1.4)' },
      1.6
    )
    .fromTo(statsRef.current?.children ?? [],
      { opacity: 0, y: 10 },
      { opacity: 1, y: 0, duration: 0.5, stagger: 0.1, ease: 'power2.out' },
      1.85
    )
    .fromTo(hintRef.current,
      { opacity: 0 },
      { opacity: 1, duration: 0.8, ease: 'power2.out' },
      2.2
    )
  }, [])

  /* ── Scroll crossfade between bg images ─────────────────────── */
  useEffect(() => {
    const st = ScrollTrigger.create({
      trigger: sectionRef.current,
      start: 'top top',
      end: 'bottom top',
      scrub: true,
      onUpdate: (self) => {
        const p = self.progress
        gsap.set(bgBRef.current, { opacity: Math.min(1, p * 2.5) })
        gsap.set(bgARef.current, {
          opacity: p > 0.35 ? Math.max(0, 1 - (p - 0.35) * 3.5) : 1,
        })
        const scale = 1 + p * 0.07
        gsap.set([bgARef.current, bgBRef.current], { scale })
      },
    })
    return () => st.kill()
  }, [])

  const scrollToNext = () => {
    document.querySelector('#marquee')?.scrollIntoView({ behavior: 'smooth' })
  }

  const scrollToStory = () => {
    document.querySelector('#story')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section
      ref={sectionRef}
      id="hero"
      style={{
        position:   'relative',
        height:     '200vh',
        minHeight:  '200vh',
      }}
    >
      <div style={{
        position: 'sticky',
        top:      0,
        height:   '100vh',
        overflow: 'hidden',
      }}>

        {/* Layer 1: Background A */}
        <div
          ref={bgARef}
          aria-hidden="true"
          style={{
            position:           'absolute',
            inset:              0,
            backgroundImage:    `url(${assets.InfinityCastleBg})`,
            backgroundSize:     'cover',
            backgroundPosition: 'center',
            transformOrigin:    'center center',
            zIndex:             0,
          }}
        />

        {/* Layer 2: Background B */}
        <div
          ref={bgBRef}
          aria-hidden="true"
          style={{
            position:           'absolute',
            inset:              0,
            backgroundImage:    `url(${assets.MountainDusk})`,
            backgroundSize:     'cover',
            backgroundPosition: 'center top',
            transformOrigin:    'center center',
            opacity:            0,
            zIndex:             1,
          }}
        />

        {/* Layer 3: Seigaiha pattern */}
        <div className="seigaiha-overlay" aria-hidden="true" style={{ zIndex: 2 }} />

        {/* Layer 4: Gradient */}
        <div aria-hidden="true" style={{
          position:   'absolute',
          inset:      0,
          background: 'linear-gradient(to bottom, rgba(10,10,15,0.35) 0%, rgba(10,10,15,0.55) 40%, rgba(10,10,15,0.88) 75%, var(--ink) 100%)',
          zIndex:     3,
        }}/>

        {/* Layer 5: Side vignettes */}
        <div aria-hidden="true" style={{
          position:   'absolute',
          inset:      0,
          background: 'linear-gradient(to right, rgba(10,10,15,0.6) 0%, transparent 25%, transparent 75%, rgba(10,10,15,0.6) 100%)',
          zIndex:     3,
        }}/>

        {/* Layer 6: R3F scene */}
        <HeroScene />

        {/* Layer 7: Embers + Scanline */}
        <Embers count={30} />
        <Scanline />

        {/* Layer 8: Content */}
        <div style={{
          position:       'absolute',
          inset:          0,
          zIndex:         10,
          display:        'flex',
          flexDirection:  'column',
          justifyContent: 'center',
          padding:        'clamp(2rem, 6vw, 5rem)',
          paddingTop:     '100px',
          maxWidth:       '900px',
        }}>

          <div ref={eyebrowRef} className="eyebrow" style={{ marginBottom: '1.5rem', opacity: 0 }}>
            Taishō Era · Demon Slayer Corps
          </div>

          <h1
            ref={line1Ref}
            className="text-outline"
            style={{
              fontSize:      'clamp(3.5rem, 9vw, 8.5rem)',
              lineHeight:    1,
              marginBottom:  '0.1em',
              opacity:       0,
              fontFamily:    'var(--font-display)',
              letterSpacing: '0.04em',
            }}
          >
            KIMETSU
          </h1>

          <h1
            ref={line2Ref}
            className="text-glow-crimson"
            style={{
              fontSize:      'clamp(3.5rem, 9vw, 8.5rem)',
              lineHeight:    1,
              marginBottom:  '0.6em',
              opacity:       0,
              fontFamily:    'var(--font-display)',
              letterSpacing: '0.04em',
              color:         'var(--crimson)',
            }}
          >
            NO YAIBA
          </h1>

          <p
            ref={subRef}
            style={{
              fontFamily:    'var(--font-mono)',
              fontSize:      'clamp(0.75rem, 1.5vw, 0.9rem)',
              letterSpacing: '0.28em',
              textTransform: 'uppercase',
              color:         'var(--parchment-dim)',
              marginBottom:  '1.2rem',
              opacity:       0,
            }}
          >
            鬼滅の刃 — Demon Slayer
          </p>

          <p
            ref={descRef}
            style={{
              fontFamily:   'var(--font-body)',
              fontSize:     'clamp(1rem, 1.8vw, 1.15rem)',
              color:        'var(--parchment-dim)',
              maxWidth:     '520px',
              lineHeight:   1.7,
              marginBottom: '2rem',
              opacity:      0,
            }}
          >
            A boy whose family is taken by demons. A sister who becomes one.
            A vow to protect humanity — and reclaim what was lost.
          </p>

          <div ref={ctasRef} style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', marginBottom: '3rem' }}>
            <button
              onClick={scrollToStory}
              data-cursor
              style={{
                fontFamily:    'var(--font-mono)',
                fontSize:      '0.72rem',
                letterSpacing: '0.2em',
                textTransform: 'uppercase',
                background:    'var(--crimson)',
                color:         'var(--parchment)',
                border:        'none',
                padding:       '0.85rem 2rem',
                borderRadius:  '2px',
                cursor:        'none',
                transition:    'background 0.25s, box-shadow 0.25s, transform 0.2s',
                opacity:       0,
              }}
              onMouseEnter={e => {
                e.currentTarget.style.background = 'var(--crimson-bright)'
                e.currentTarget.style.boxShadow  = '0 0 30px var(--glow-crimson)'
                e.currentTarget.style.transform  = 'translateY(-2px)'
              }}
              onMouseLeave={e => {
                e.currentTarget.style.background = 'var(--crimson)'
                e.currentTarget.style.boxShadow  = 'none'
                e.currentTarget.style.transform  = 'translateY(0)'
              }}
            >
              Begin the Journey
            </button>

            <button
              onClick={() => document.querySelector('#breathingstyles')?.scrollIntoView({ behavior: 'smooth' })}
              data-cursor
              style={{
                fontFamily:    'var(--font-mono)',
                fontSize:      '0.72rem',
                letterSpacing: '0.2em',
                textTransform: 'uppercase',
                background:    'transparent',
                color:         'var(--parchment)',
                border:        '1px solid rgba(237,229,208,0.25)',
                padding:       '0.85rem 2rem',
                borderRadius:  '2px',
                cursor:        'none',
                transition:    'border-color 0.25s, color 0.25s, transform 0.2s',
                opacity:       0,
              }}
              onMouseEnter={e => {
                e.currentTarget.style.borderColor = 'var(--parchment)'
                e.currentTarget.style.transform   = 'translateY(-2px)'
              }}
              onMouseLeave={e => {
                e.currentTarget.style.borderColor = 'rgba(237,229,208,0.25)'
                e.currentTarget.style.transform   = 'translateY(0)'
              }}
            >
              Breathing Styles
            </button>
          </div>

          <div
            ref={statsRef}
            style={{ display: 'flex', gap: 'clamp(1.5rem, 4vw, 3rem)', flexWrap: 'wrap' }}
          >
            {[
              { value: '9',    label: 'Hashira' },
              { value: '12',   label: 'Demon Moons' },
              { value: '200+', label: 'Years of Evil' },
              { value: '6',    label: 'Breathing Styles' },
            ].map(({ value, label }) => (
              <div key={label} style={{ opacity: 0 }}>
                <div style={{
                  fontFamily:   'var(--font-display)',
                  fontSize:     'clamp(1.6rem, 3.5vw, 2.4rem)',
                  color:        'var(--parchment)',
                  lineHeight:   1,
                  marginBottom: '0.2em',
                }}>
                  {value}
                </div>
                <div style={{
                  fontFamily:    'var(--font-mono)',
                  fontSize:      '0.62rem',
                  letterSpacing: '0.2em',
                  textTransform: 'uppercase',
                  color:         'var(--fog)',
                }}>
                  {label}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Scroll hint */}
        <div
          ref={hintRef}
          onClick={scrollToNext}
          data-cursor
          aria-label="Scroll down"
          style={{
            position:      'absolute',
            bottom:        '2.5rem',
            left:          '50%',
            transform:     'translateX(-50%)',
            zIndex:        10,
            display:       'flex',
            flexDirection: 'column',
            alignItems:    'center',
            gap:           '0.5rem',
            cursor:        'none',
            opacity:       0,
          }}
        >
          <span style={{
            fontFamily:    'var(--font-mono)',
            fontSize:      '0.58rem',
            letterSpacing: '0.3em',
            textTransform: 'uppercase',
            color:         'var(--fog)',
          }}>
            Scroll
          </span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
            style={{ color: 'var(--crimson)' }}
          >
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
              <path d="M4 7l6 6 6-6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </motion.div>
        </div>

        {/* Japanese calligraphy decoration */}
        <div aria-hidden="true" style={{
          position:      'absolute',
          top:           'clamp(5rem, 12vh, 8rem)',
          right:         'clamp(1.5rem, 4vw, 3.5rem)',
          zIndex:        10,
          writingMode:   'vertical-rl',
          fontFamily:    'var(--font-display)',
          fontSize:      'clamp(0.7rem, 1.2vw, 0.85rem)',
          letterSpacing: '0.3em',
          color:         'var(--stone)',
          opacity:       0.5,
          lineHeight:    1,
        }}>
          滅・鬼・刀・炎
        </div>

      </div>
    </section>
  )
}