import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const ARCS = [
  {
    id: 'season1', number: '01',
    title: 'Final Selection Arc', jp: '最終選別編',
    label: 'Season 1 · 2019', episodes: '26 Episodes', studio: 'ufotable',
    desc: 'Tanjiro completes his training under Urokodaki and passes the Final Selection on Fujikasane Mountain, earning his place in the Demon Slayer Corps. His first missions reveal a world far more brutal than he imagined.',
    color: '#4A9FBF', glow: 'rgba(74,159,191,0.45)', align: 'left', status: 'complete',
  },
  {
    id: 'mugen', number: '02',
    title: 'Mugen Train Arc', jp: '無限列車編',
    label: 'Film · 2020', episodes: '117 Min · Film', studio: 'ufotable',
    desc: 'Aboard an enchanted locomotive, Tanjiro, Zenitsu, and Inosuke join Flame Hashira Rengoku to battle the Lower Moon demon Enmu. What follows becomes one of the most beloved anime films ever made.',
    color: '#D4A017', glow: 'rgba(212,160,23,0.45)', align: 'right', status: 'complete',
  },
  {
    id: 'entertainment', number: '03',
    title: 'Entertainment District Arc', jp: '遊郭編',
    label: 'Season 2 · 2021', episodes: '11 Episodes', studio: 'ufotable',
    desc: "Sound Hashira Tengen Uzui leads the trio into Yoshiwara's red-light district to hunt Upper Moon Six — the siblings Daki and Gyutaro. An arc defined by relentless escalation and breathtaking animation.",
    color: '#C0A060', glow: 'rgba(192,160,96,0.45)', align: 'left', status: 'complete',
  },
  {
    id: 'swordsmith', number: '04',
    title: 'Swordsmith Village Arc', jp: '刀鍛冶の里編',
    label: 'Season 3 · 2023', episodes: '11 Episodes', studio: 'ufotable',
    desc: 'Tanjiro travels to the hidden Swordsmith Village to repair his blade, encountering Love Hashira Mitsuri and Mist Hashira Muichiro — and Upper Moons Four and Five lurking in the shadows.',
    color: '#E87070', glow: 'rgba(232,112,112,0.45)', align: 'right', status: 'complete',
  },
  {
    id: 'hashiratraining', number: '05',
    title: 'Hashira Training Arc', jp: '柱稽古編',
    label: 'Season 4 · 2024', episodes: '8 Episodes', studio: 'ufotable',
    desc: 'Every remaining Hashira pushes the corps to their absolute limit before the final confrontation. Tanjiro inches closer to mastering the Hinokami Kagura — the Sun Breathing his father danced.',
    color: '#9B7FD4', glow: 'rgba(155,127,212,0.45)', align: 'left', status: 'complete',
  },
  {
    id: 'infinity1', number: '06',
    title: 'Infinity Castle — Part I', jp: '無限城編・前編',
    label: 'Film · 2025', episodes: 'Film — Part I', studio: 'ufotable',
    desc: "The final war begins. Every Hashira and every Upper Moon collide inside Nakime's impossible fortress. Tanjiro faces what he has trained his entire life for — and what he cannot yet survive alone.",
    color: '#C1121F', glow: 'rgba(193,18,31,0.5)', align: 'right', status: 'released',
  },
  {
    id: 'infinity2', number: '07',
    title: 'Infinity Castle — Part II', jp: '無限城編・中編',
    label: 'Film · 2026', episodes: 'Film — Part II', studio: 'ufotable',
    desc: 'The war deepens. Sacrifices mount. The cost of fighting demons is paid not in blood alone but in everything the Corps members hold dear. The end approaches — and Muzan watches.',
    color: '#C1121F', glow: 'rgba(193,18,31,0.5)', align: 'left', status: 'upcoming',
  },
  {
    id: 'infinity3', number: '08',
    title: 'Infinity Castle — Part III', jp: '無限城編・後編',
    label: 'Film · TBA', episodes: 'Film — Part III', studio: 'ufotable',
    desc: 'The final chapter. Tanjiro versus Muzan Kibutsuji — two hundred years of death and grief compressed into a single dawn. One side will not see the sun.',
    color: '#C1121F', glow: 'rgba(193,18,31,0.5)', align: 'right', status: 'upcoming',
  },
]

const STATUS_LABEL = {
  complete: { text: 'Available',  color: '#4A9FBF' },
  released: { text: 'In Cinemas', color: '#D4A017' },
  upcoming: { text: 'Upcoming',   color: '#9B7FD4' },
}

function ArcCard({ arc, align }) {
  const ref    = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.2 })
  const status = STATUS_LABEL[arc.status]

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0 }}
      animate={inView ? { opacity: 1 } : {}}
      transition={{ duration: 0.5 }}
      style={{
        background: 'var(--ink3)', border: `1px solid ${arc.color}33`,
        borderRadius: '3px', padding: 'clamp(1.2rem, 2.5vw, 1.8rem)',
        position: 'relative', overflow: 'hidden',
        textAlign: align === 'right' ? 'left' : 'right',
        transition: 'border-color 0.3s, box-shadow 0.3s',
      }}
      onMouseEnter={e => {
        e.currentTarget.style.borderColor = arc.color + '88'
        e.currentTarget.style.boxShadow   = `0 0 24px ${arc.glow}`
      }}
      onMouseLeave={e => {
        e.currentTarget.style.borderColor = arc.color + '33'
        e.currentTarget.style.boxShadow   = 'none'
      }}
    >
      {/* Top reveal line */}
      <motion.div
        initial={{ scaleX: 0 }}
        animate={inView ? { scaleX: 1 } : {}}
        transition={{ duration: 0.6, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
        style={{
          position: 'absolute', top: 0,
          left:     align === 'right' ? 0 : 'auto',
          right:    align === 'left'  ? 0 : 'auto',
          height: '2px', width: '100%',
          background:      arc.color, boxShadow: `0 0 8px ${arc.glow}`,
          transformOrigin: align === 'right' ? 'left center' : 'right center',
        }}
      />

      {/* Number watermark */}
      <div aria-hidden="true" style={{
        position:  'absolute', top: '50%',
        left:      align === 'right' ? 'auto' : '1rem',
        right:     align === 'right' ? '1rem' : 'auto',
        transform: 'translateY(-50%)',
        fontFamily: 'var(--font-display)', fontSize: '5rem',
        color: arc.color, opacity: 0.05, lineHeight: 1,
        userSelect: 'none', pointerEvents: 'none',
      }}>
        {arc.number}
      </div>

      {/* Status badge */}
      <div style={{
        display: 'flex',
        justifyContent: align === 'right' ? 'flex-start' : 'flex-end',
        marginBottom: '0.7rem',
      }}>
        <span style={{
          fontFamily: 'var(--font-mono)', fontSize: '0.55rem',
          letterSpacing: '0.2em', textTransform: 'uppercase',
          color: status.color, background: status.color + '18',
          border: `1px solid ${status.color}44`,
          padding: '3px 10px', borderRadius: '2px',
        }}>
          {status.text}
        </span>
      </div>

      <div style={{
        fontFamily: 'var(--font-mono)', fontSize: '0.6rem',
        letterSpacing: '0.2em', textTransform: 'uppercase',
        color: arc.color, marginBottom: '0.35rem', opacity: 0.8,
      }}>
        {arc.label} · {arc.episodes}
      </div>

      <div style={{
        fontFamily: 'var(--font-display)', fontSize: 'clamp(0.85rem, 1.5vw, 1rem)',
        color: arc.color, letterSpacing: '0.18em',
        marginBottom: '0.25rem', opacity: 0.75,
      }}>
        {arc.jp}
      </div>

      <h3 style={{
        fontFamily: 'var(--font-display)', fontSize: 'clamp(1.1rem, 2.2vw, 1.5rem)',
        color: 'var(--parchment)', letterSpacing: '0.04em',
        lineHeight: 1.15, marginBottom: '0.8rem',
      }}>
        {arc.title}
      </h3>

      <p style={{
        fontFamily: 'var(--font-body)', fontSize: 'clamp(0.9rem, 1.4vw, 1rem)',
        color: 'var(--parchment-dim)', lineHeight: 1.8,
      }}>
        {arc.desc}
      </p>

      <div style={{
        marginTop: '0.9rem', fontFamily: 'var(--font-mono)',
        fontSize: '0.55rem', letterSpacing: '0.18em',
        textTransform: 'uppercase', color: 'var(--fog)',
      }}>
        {arc.studio}
      </div>
    </motion.div>
  )
}

function TimelineItem({ arc, index }) {
  const ref    = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.3 })
  const isLeft = arc.align === 'left'

  return (
    <div ref={ref} style={{
      display: 'grid', gridTemplateColumns: '1fr 60px 1fr',
      gap: 0, marginBottom: 'clamp(2.5rem, 5vh, 4rem)', alignItems: 'center',
    }}>
      {/* Left slot */}
      <div style={{ padding: '0 clamp(1rem, 3vw, 2.5rem) 0 0' }}>
        {isLeft && (
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            <ArcCard arc={arc} align="left" />
          </motion.div>
        )}
      </div>

      {/* Center dot + line */}
      <div style={{
        display: 'flex', flexDirection: 'column',
        alignItems: 'center', position: 'relative', alignSelf: 'stretch',
      }}>
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={inView ? { scale: 1, opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          style={{
            width: '14px', height: '14px', borderRadius: '50%',
            background: arc.color, boxShadow: `0 0 16px ${arc.glow}, 0 0 32px ${arc.glow}`,
            border: `2px solid ${arc.color}`,
            zIndex: 2, flexShrink: 0, marginTop: '1.5rem',
          }}
        />
        {index < ARCS.length - 1 && (
          <div style={{
            flex: 1, width: '1px', minHeight: '60px',
            background: `linear-gradient(to bottom, ${arc.color}88, ${ARCS[index + 1].color}44)`,
            marginTop: '4px',
          }}/>
        )}
      </div>

      {/* Right slot */}
      <div style={{ padding: '0 0 0 clamp(1rem, 3vw, 2.5rem)' }}>
        {!isLeft && (
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            <ArcCard arc={arc} align="right" />
          </motion.div>
        )}
      </div>
    </div>
  )
}

export default function Timeline() {
  const headRef = useRef(null)
  const inView  = useInView(headRef, { once: true, amount: 0.5 })

  return (
    <section id="timeline" style={{
      position: 'relative',
      padding: 'clamp(5rem, 10vw, 9rem) clamp(1.5rem, 5vw, 4rem)',
      background: 'var(--ink)', overflow: 'hidden',
    }}>
      {/* Background kanji watermark */}
      <div aria-hidden="true" style={{
        position: 'absolute', top: '50%', left: '50%',
        transform: 'translate(-50%, -50%)',
        fontFamily: 'var(--font-display)',
        fontSize: 'clamp(16rem, 35vw, 28rem)',
        color: 'var(--crimson)', opacity: 0.02,
        lineHeight: 1, pointerEvents: 'none',
        userSelect: 'none', zIndex: 0, whiteSpace: 'nowrap',
      }}>
        時
      </div>

      <motion.div
        ref={headRef}
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        style={{ textAlign: 'center', marginBottom: 'clamp(4rem, 8vh, 6rem)', position: 'relative', zIndex: 1 }}
      >
        <div className="eyebrow" style={{ justifyContent: 'center', marginBottom: '1rem' }}>
          Watch Order
        </div>
        <h2 style={{
          fontFamily: 'var(--font-display)', fontSize: 'clamp(2rem, 5vw, 3.5rem)',
          color: 'var(--parchment)', letterSpacing: '0.06em', marginBottom: '0.4em',
        }}>
          物語の時系列
        </h2>
        <p style={{
          fontFamily: 'var(--font-mono)', fontSize: '0.72rem',
          letterSpacing: '0.3em', textTransform: 'uppercase', color: 'var(--fog)',
        }}>
          Chronicle — The Complete Arc Sequence
        </p>
      </motion.div>

      <div style={{ maxWidth: '1000px', margin: '0 auto', position: 'relative', zIndex: 1 }}>
        {ARCS.map((arc, i) => (
          <TimelineItem key={arc.id} arc={arc} index={i} />
        ))}
      </div>
    </section>
  )
}