import { useRef, useState, useEffect } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import gsap from 'gsap'

const STYLES = [
  {
    id:        'water',
    kanji:     '水',
    name:      'Water Breathing',
    jp:        '水の呼吸',
    forms:     '11 Forms',
    user:      'Tanjiro Kamado · Giyu Tomioka',
    desc:      'Fluid and adaptive, Water Breathing mimics the nature of water — gentle yet devastating, capable of cutting through anything when pressure accumulates. Its forms flow one into the next like a river finding its inevitable path.',
    color:     '#4A9FBF',
    glow:      'rgba(74,159,191,0.45)',
    dim:       'rgba(74,159,191,0.12)',
    particles: { shape: 'circle',   count: 24, speed: 1.2 },
    signature: 'Tenth Form: Constant Flux',
  },
  {
    id:        'flame',
    kanji:     '炎',
    name:      'Flame Breathing',
    jp:        '炎の呼吸',
    forms:     '9 Forms',
    user:      'Kyojuro Rengoku · Shinjuro Rengoku',
    desc:      'The most powerful of the core breathing styles. Flame Breathing burns with absolute conviction — each form an escalating inferno that consumes both the demon and the hesitation of the wielder. It does not relent.',
    color:     '#D4A017',
    glow:      'rgba(212,160,23,0.45)',
    dim:       'rgba(212,160,23,0.12)',
    particles: { shape: 'triangle', count: 20, speed: 1.8 },
    signature: 'Ninth Form: Rengoku',
  },
  {
    id:        'thunder',
    kanji:     '雷',
    name:      'Thunder Breathing',
    jp:        '雷の呼吸',
    forms:     '6 Forms',
    user:      'Zenitsu Agatsuma · Jigoro Kuwajima',
    desc:      'Pure explosive speed — Thunder Breathing compresses all power into a single instant. First Form: Thunderclap and Flash can only be truly mastered by those who surrender completely to the strike.',
    color:     '#E8C840',
    glow:      'rgba(232,200,64,0.45)',
    dim:       'rgba(232,200,64,0.12)',
    particles: { shape: 'line',     count: 16, speed: 3.2 },
    signature: 'First Form: Thunderclap and Flash',
  },
  {
    id:        'beast',
    kanji:     '獣',
    name:      'Beast Breathing',
    jp:        '獣の呼吸',
    forms:     '10 Fangs',
    user:      'Inosuke Hashibira',
    desc:      'Invented by Inosuke through raw instinct and survival in the mountains. Unpredictable, savage, and impossible to anticipate — Beast Breathing operates outside logic, making it uniquely dangerous to any opponent who relies on pattern recognition.',
    color:     '#8B5E3C',
    glow:      'rgba(139,94,60,0.45)',
    dim:       'rgba(139,94,60,0.12)',
    particles: { shape: 'claw',     count: 18, speed: 2.1 },
    signature: 'Seventh Fang: Spatial Awareness',
  },
  {
    id:        'mist',
    kanji:     '霞',
    name:      'Mist Breathing',
    jp:        '霞の呼吸',
    forms:     '7 Forms',
    user:      'Muichiro Tokito',
    desc:      'Deceptive and disorienting — Mist Breathing wraps every movement in ambiguity. The wielder seems to vanish mid-strike, their blade appearing from impossible angles. Against mist, clarity is a liability.',
    color:     '#B0C4D8',
    glow:      'rgba(176,196,216,0.4)',
    dim:       'rgba(176,196,216,0.1)',
    particles: { shape: 'circle',   count: 30, speed: 0.6 },
    signature: 'Seventh Form: Obscuring Clouds',
  },
  {
    id:        'sun',
    kanji:     '日',
    name:      'Sun Breathing',
    jp:        '日の呼吸',
    forms:     '13 Forms',
    user:      'Yoriichi Tsugikuni · Tanjiro Kamado',
    desc:      'The origin of all breathing styles. Hinokami Kagura — the Dance of the Fire God — is the only technique that can permanently destroy Muzan Kibutsuji. Its thirteen forms, performed in an unbroken circle, transcend human limitation.',
    color:     '#F5C842',
    glow:      'rgba(245,200,66,0.5)',
    dim:       'rgba(245,200,66,0.12)',
    particles: { shape: 'star',     count: 28, speed: 1.5 },
    signature: 'Thirteenth Form: The Sun Wheel',
  },
]

/* ── Animated particle canvas per card ───────────────────────── */
function ParticleCanvas({ style, active, color }) {
  const canvasRef = useRef(null)
  const animRef   = useRef(null)
  const ptcls     = useRef([])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    const W   = canvas.width  = canvas.offsetWidth
    const H   = canvas.height = canvas.offsetHeight

    ptcls.current = Array.from({ length: style.count }, () => ({
      x:     Math.random() * W,
      y:     Math.random() * H,
      vx:    (Math.random() - 0.5) * style.speed,
      vy:    (Math.random() - 0.5) * style.speed - 0.4,
      size:  1 + Math.random() * 2.5,
      alpha: Math.random(),
      life:  Math.random(),
    }))

    const draw = () => {
      ctx.clearRect(0, 0, W, H)
      ptcls.current.forEach(p => {
        p.life += 0.008 * style.speed
        if (p.life > 1) {
          p.life = 0
          p.x    = Math.random() * W
          p.y    = H + 5
          p.vx   = (Math.random() - 0.5) * style.speed
          p.vy   = -(0.5 + Math.random()) * style.speed
        }
        p.x    += p.vx
        p.y    += p.vy
        p.alpha = Math.sin(p.life * Math.PI) * (active ? 0.85 : 0.35)

        ctx.save()
        ctx.globalAlpha = p.alpha
        ctx.fillStyle   = color
        ctx.shadowColor = color
        ctx.shadowBlur  = active ? 6 : 2

        if (style.shape === 'circle') {
          ctx.beginPath()
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2)
          ctx.fill()
        } else if (style.shape === 'triangle' || style.shape === 'claw') {
          ctx.beginPath()
          ctx.moveTo(p.x, p.y - p.size * 1.5)
          ctx.lineTo(p.x + p.size, p.y + p.size)
          ctx.lineTo(p.x - p.size, p.y + p.size)
          ctx.closePath()
          ctx.fill()
        } else if (style.shape === 'line') {
          ctx.strokeStyle = color
          ctx.lineWidth   = p.size * 0.5
          ctx.beginPath()
          ctx.moveTo(p.x, p.y)
          ctx.lineTo(p.x + p.vx * 12, p.y + p.vy * 12)
          ctx.stroke()
        } else if (style.shape === 'star') {
          const s = p.size * 1.2
          ctx.beginPath()
          for (let i = 0; i < 5; i++) {
            const a  = (i * 4 * Math.PI) / 5 - Math.PI / 2
            const ai = ((i * 4 + 2) * Math.PI) / 5 - Math.PI / 2
            if (i === 0) ctx.moveTo(p.x + s * Math.cos(a), p.y + s * Math.sin(a))
            else          ctx.lineTo(p.x + s * Math.cos(a), p.y + s * Math.sin(a))
            ctx.lineTo(p.x + (s * 0.4) * Math.cos(ai), p.y + (s * 0.4) * Math.sin(ai))
          }
          ctx.closePath()
          ctx.fill()
        }
        ctx.restore()
      })
      animRef.current = requestAnimationFrame(draw)
    }

    draw()
    return () => cancelAnimationFrame(animRef.current)
  }, [active, color, style])

  return (
    <canvas
      ref={canvasRef}
      style={{
        position:      'absolute',
        inset:         0,
        width:         '100%',
        height:        '100%',
        pointerEvents: 'none',
        zIndex:        1,
        opacity:       active ? 1 : 0.4,
        transition:    'opacity 0.4s ease',
      }}
    />
  )
}

/* ── Single style card ───────────────────────────────────────── */
function StyleCard({ style, index, activeId, onSelect }) {
  const cardRef  = useRef(null)
  const isActive = activeId === style.id

  useEffect(() => {
    const card = cardRef.current
    if (!card) return

    const onMove = (e) => {
      const rect = card.getBoundingClientRect()
      const x    = ((e.clientX - rect.left) / rect.width  - 0.5) * 2
      const y    = ((e.clientY - rect.top)  / rect.height - 0.5) * 2
      gsap.to(card, {
        rotateY:              x * 10,
        rotateX:             -y * 7,
        duration:             0.4,
        ease:                 'power2.out',
        transformPerspective: 800,
      })
    }

    const onLeave = () => {
      gsap.to(card, {
        rotateY: 0, rotateX: 0,
        duration: 0.7, ease: 'elastic.out(1, 0.4)',
      })
    }

    card.addEventListener('mousemove', onMove)
    card.addEventListener('mouseleave', onLeave)
    return () => {
      card.removeEventListener('mousemove', onMove)
      card.removeEventListener('mouseleave', onLeave)
    }
  }, [])

  return (
    <motion.div
      ref={cardRef}
      onClick={() => onSelect(style.id)}
      data-cursor
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
      style={{
        position:       'relative',
        overflow:       'hidden',
        borderRadius:   '3px',
        cursor:         'none',
        border:         `1px solid ${isActive ? style.color : 'rgba(61,59,90,0.5)'}`,
        background:     isActive ? style.dim : 'var(--ink3)',
        boxShadow:      isActive ? `0 0 32px ${style.glow}, inset 0 0 32px ${style.dim}` : 'none',
        transition:     'border-color 0.35s, background 0.35s, box-shadow 0.35s',
        aspectRatio:    '3/4',
        display:        'flex',
        flexDirection:  'column',
        justifyContent: 'flex-end',
        padding:        '1.5rem',
        userSelect:     'none',
      }}
    >
      <ParticleCanvas style={style.particles} active={isActive} color={style.color} />

      {/* Ghost kanji */}
      <div aria-hidden="true" style={{
        position:      'absolute',
        top:           '50%',
        left:          '50%',
        transform:     'translate(-50%, -60%)',
        fontFamily:    'var(--font-display)',
        fontSize:      'clamp(5rem, 10vw, 8rem)',
        color:         style.color,
        opacity:       isActive ? 0.18 : 0.07,
        lineHeight:    1,
        pointerEvents: 'none',
        zIndex:        2,
        transition:    'opacity 0.4s ease',
        userSelect:    'none',
      }}>
        {style.kanji}
      </div>

      {/* Top accent line */}
      <div style={{
        position:        'absolute',
        top:             0,
        left:            0,
        right:           0,
        height:          '2px',
        background:      style.color,
        boxShadow:       `0 0 10px ${style.glow}`,
        transform:       `scaleX(${isActive ? 1 : 0})`,
        transformOrigin: 'left center',
        transition:      'transform 0.4s ease',
        zIndex:          3,
      }}/>

      {/* Card number */}
      <div aria-hidden="true" style={{
        position:      'absolute',
        top:           '1rem',
        right:         '1rem',
        fontFamily:    'var(--font-mono)',
        fontSize:      '0.6rem',
        letterSpacing: '0.2em',
        color:         style.color,
        opacity:       0.4,
        zIndex:        3,
      }}>
        {String(index + 1).padStart(2, '0')}
      </div>

      {/* Content */}
      <div style={{ position: 'relative', zIndex: 4 }}>
        <div style={{
          fontFamily:    'var(--font-mono)',
          fontSize:      '0.6rem',
          letterSpacing: '0.22em',
          textTransform: 'uppercase',
          color:         style.color,
          marginBottom:  '0.4rem',
          opacity:       0.8,
        }}>
          {style.forms}
        </div>
        <div style={{
          fontFamily:    'var(--font-display)',
          fontSize:      'clamp(1.1rem, 2vw, 1.4rem)',
          color:         'var(--parchment)',
          lineHeight:    1.15,
          letterSpacing: '0.04em',
          marginBottom:  '0.2rem',
        }}>
          {style.name}
        </div>
        <div style={{
          fontFamily:    'var(--font-display)',
          fontSize:      '0.85rem',
          color:         style.color,
          letterSpacing: '0.15em',
          opacity:       0.7,
        }}>
          {style.jp}
        </div>
      </div>
    </motion.div>
  )
}

/* ── Detail panel ────────────────────────────────────────────── */
function DetailPanel({ style }) {
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={style.id}
        initial={{ opacity: 0, x: 30 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{    opacity: 0, x: -20 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        style={{
          padding:        'clamp(2rem, 4vw, 3.5rem)',
          background:     style.dim,
          border:         `1px solid ${style.color}33`,
          borderRadius:   '3px',
          boxShadow:      `0 0 60px ${style.glow}`,
          height:         '100%',
          display:        'flex',
          flexDirection:  'column',
          justifyContent: 'center',
          gap:            '1.5rem',
        }}
      >
        <div style={{
          fontFamily:    'var(--font-display)',
          fontSize:      'clamp(4rem, 8vw, 7rem)',
          color:         style.color,
          lineHeight:    1,
          textShadow:    `0 0 40px ${style.glow}, 0 0 80px ${style.glow}`,
          letterSpacing: '0.05em',
        }}>
          {style.kanji}
          <span style={{ fontSize: '0.35em', opacity: 0.6, marginLeft: '0.4em', verticalAlign: 'middle' }}>
            の呼吸
          </span>
        </div>

        <div>
          <div className="eyebrow" style={{ marginBottom: '0.6rem', color: style.color }}>
            {style.forms}
          </div>
          <h3 style={{
            fontFamily:    'var(--font-display)',
            fontSize:      'clamp(1.5rem, 3vw, 2.2rem)',
            color:         'var(--parchment)',
            letterSpacing: '0.04em',
            marginBottom:  '0.3rem',
          }}>
            {style.name}
          </h3>
          <div style={{
            fontFamily:    'var(--font-mono)',
            fontSize:      '0.68rem',
            letterSpacing: '0.2em',
            color:         style.color,
            opacity:       0.75,
          }}>
            {style.user}
          </div>
        </div>

        <div style={{
          height:     '1px',
          background: `linear-gradient(90deg, ${style.color}, transparent)`,
          opacity:    0.4,
        }}/>

        <p style={{
          fontFamily: 'var(--font-body)',
          fontSize:   'clamp(1rem, 1.5vw, 1.1rem)',
          color:      'var(--parchment-dim)',
          lineHeight: 1.85,
        }}>
          {style.desc}
        </p>

        <div style={{
          padding:      '1rem 1.2rem',
          border:       `1px solid ${style.color}44`,
          borderLeft:   `3px solid ${style.color}`,
          background:   `${style.color}08`,
          borderRadius: '2px',
        }}>
          <div style={{
            fontFamily:    'var(--font-mono)',
            fontSize:      '0.58rem',
            letterSpacing: '0.25em',
            textTransform: 'uppercase',
            color:         style.color,
            marginBottom:  '0.3rem',
            opacity:       0.7,
          }}>
            Signature Technique
          </div>
          <div style={{
            fontFamily:    'var(--font-display)',
            fontSize:      'clamp(0.9rem, 1.5vw, 1.05rem)',
            color:         'var(--parchment)',
            letterSpacing: '0.05em',
          }}>
            {style.signature}
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  )
}

/* ── Main export ─────────────────────────────────────────────── */
export default function BreathingStyles() {
  const [activeId, setActiveId] = useState('water')
  const headRef = useRef(null)
  const inView  = useInView(headRef, { once: true, amount: 0.5 })
  const active  = STYLES.find(s => s.id === activeId)

  return (
    <section
      id="breathingstyles"
      style={{
        position:   'relative',
        padding:    'clamp(5rem, 10vw, 9rem) clamp(1.5rem, 5vw, 4rem)',
        background: 'var(--ink2)',
        overflow:   'hidden',
      }}
    >
      {/* Background glow blob */}
      <div aria-hidden="true" style={{
        position:      'absolute',
        top:           '20%',
        left:          '50%',
        transform:     'translateX(-50%)',
        width:         '600px',
        height:        '600px',
        background:    `radial-gradient(circle, ${active.glow} 0%, transparent 70%)`,
        pointerEvents: 'none',
        transition:    'background 0.6s ease',
        zIndex:        0,
        filter:        'blur(60px)',
        opacity:       0.3,
      }}/>

      <motion.div
        ref={headRef}
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        style={{ textAlign: 'center', marginBottom: 'clamp(3rem, 6vh, 5rem)', position: 'relative', zIndex: 1 }}
      >
        <div className="eyebrow" style={{ justifyContent: 'center', marginBottom: '1rem' }}>
          Combat Arts of the Corps
        </div>
        <h2 style={{
          fontFamily:    'var(--font-display)',
          fontSize:      'clamp(2rem, 5vw, 3.5rem)',
          color:         'var(--parchment)',
          letterSpacing: '0.06em',
          marginBottom:  '0.4em',
        }}>
          全集中の呼吸
        </h2>
        <p style={{
          fontFamily:    'var(--font-mono)',
          fontSize:      '0.72rem',
          letterSpacing: '0.3em',
          textTransform: 'uppercase',
          color:         'var(--fog)',
        }}>
          Total Concentration — Breathing Styles
        </p>
      </motion.div>

      <div style={{
        display:             'grid',
        gridTemplateColumns: 'repeat(3, 1fr) 1.4fr',
        gridTemplateRows:    'repeat(2, auto)',
        gap:                 'clamp(0.8rem, 1.5vw, 1.2rem)',
        maxWidth:            '1200px',
        margin:              '0 auto',
        position:            'relative',
        zIndex:              1,
        alignItems:          'start',
      }}>
        {STYLES.map((style, i) => (
          <StyleCard
            key={style.id}
            style={style}
            index={i}
            activeId={activeId}
            onSelect={setActiveId}
          />
        ))}

        <div style={{ gridRow: '1 / 3', gridColumn: '4 / 5' }}>
          <DetailPanel style={active} />
        </div>
      </div>

      <div aria-hidden="true" style={{
        position:      'absolute',
        bottom:        0,
        left:          0,
        right:         0,
        height:        '120px',
        background:    'linear-gradient(to bottom, transparent, var(--ink2))',
        pointerEvents: 'none',
        zIndex:        0,
      }}/>
    </section>
  )
}