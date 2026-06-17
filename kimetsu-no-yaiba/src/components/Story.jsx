import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { assets } from '../assets/assets'

const PANELS = [
  {
    id:      'peace',
    chapter: '第一章',
    label:   'Chapter I',
    title:   'A Life on the Mountain',
    jp:      '平和な日々',
    body:    'High on Mount Kumotori, the Kamado family lives a quiet life. Tanjiro sells charcoal in the valley below, carrying warmth on his back and the sound of his family\'s laughter in his chest.',
    accent:  'var(--water)',
    glow:    'var(--glow-water)',
    image:   assets.SnowForest,
    align:   'left',
  },
  {
    id:      'tragedy',
    chapter: '第二章',
    label:   'Chapter II',
    title:   'The Night Everything Ended',
    jp:      '悲劇の夜',
    body:    'He returns to find silence where laughter once lived. The snow around his home is red. Six of his siblings — gone. Only Nezuko breathes, barely, her eyes already changing into something ancient and terrifying.',
    accent:  'var(--crimson)',
    glow:    'var(--glow-crimson)',
    image:   assets.MountainDusk,
    align:   'right',
  },
  {
    id:      'nezuko',
    chapter: '第三章',
    label:   'Chapter III',
    title:   'Sister, Now a Demon',
    jp:      '鬼になった妹',
    body:    'Nezuko does not attack him. Something human still stirs behind those cracked pink irises. A demon who protects. A bond that defies every law of the Demon Slayer Corps — and every instinct Tanjiro must suppress to keep her alive.',
    accent:  'var(--gold)',
    glow:    'var(--glow-gold)',
    image:   assets.HeroBackground,
    align:   'left',
  },
  {
    id:      'vow',
    chapter: '第四章',
    label:   'Chapter IV',
    title:   'The Vow',
    jp:      '誓い',
    body:    'Under Sakonji Urokodaki\'s grueling training, Tanjiro learns to breathe like water — fluid, relentless, precise. He will find a cure. He will destroy Muzan Kibutsuji. He will bring Nezuko back.',
    accent:  'var(--water)',
    glow:    'var(--glow-water)',
    image:   assets.CorpsHeadquarters,
    align:   'right',
  },
]

const fadeUp = {
  hidden:  { opacity: 0, y: 48 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } },
}

const slideIn = (dir) => ({
  hidden:  { opacity: 0, x: dir === 'left' ? -60 : 60 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1] } },
})

const stagger = {
  hidden:  {},
  visible: { transition: { staggerChildren: 0.12 } },
}

function Panel({ panel, index }) {
  const ref    = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.3 })
  const isLeft = panel.align === 'left'

  return (
    <motion.article
      ref={ref}
      initial="hidden"
      animate={inView ? 'visible' : 'hidden'}
      variants={stagger}
      aria-label={panel.title}
      style={{
        display:             'grid',
        gridTemplateColumns: 'repeat(2, 1fr)',
        gap:                 'clamp(2rem, 5vw, 5rem)',
        alignItems:          'center',
        marginBottom:        'clamp(5rem, 10vh, 8rem)',
      }}
    >
      {/* Image */}
      <motion.div
        variants={slideIn(isLeft ? 'right' : 'left')}
        style={{
          order:        isLeft ? 2 : 1,
          position:     'relative',
          aspectRatio:  '4/3',
          overflow:     'hidden',
          borderRadius: '2px',
        }}
      >
        <div style={{
          position:           'absolute',
          inset:              0,
          backgroundImage:    `url(${panel.image})`,
          backgroundSize:     'cover',
          backgroundPosition: 'center',
          transition:         'transform 0.6s ease',
        }}
          onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.04)'}
          onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
        />
        <div style={{
          position:   'absolute',
          inset:      0,
          background: isLeft
            ? 'linear-gradient(to left,  rgba(10,10,15,0.0) 50%, rgba(10,10,15,0.7) 100%)'
            : 'linear-gradient(to right, rgba(10,10,15,0.0) 50%, rgba(10,10,15,0.7) 100%)',
        }}/>
        <div style={{
          position:   'absolute',
          top:        0,
          left:       isLeft ? 'auto' : 0,
          right:      isLeft ? 0 : 'auto',
          width:      '3px',
          height:     '40%',
          background: panel.accent,
          boxShadow:  `0 0 12px ${panel.glow}`,
        }}/>
        <div style={{
          position:      'absolute',
          bottom:        '1.2rem',
          left:          isLeft ? 'auto' : '1.2rem',
          right:         isLeft ? '1.2rem' : 'auto',
          fontFamily:    'var(--font-display)',
          fontSize:      '2.5rem',
          color:         panel.accent,
          opacity:       0.12,
          lineHeight:    1,
          letterSpacing: '-0.02em',
          userSelect:    'none',
        }}>
          {String(index + 1).padStart(2, '0')}
        </div>
      </motion.div>

      {/* Text */}
      <motion.div variants={slideIn(isLeft ? 'left' : 'right')} style={{ order: isLeft ? 1 : 2 }}>
        <motion.div variants={fadeUp} className="eyebrow" style={{ marginBottom: '1.2rem' }}>
          {panel.label}
        </motion.div>
        <motion.div variants={fadeUp} style={{
          fontFamily:    'var(--font-display)',
          fontSize:      'clamp(1rem, 2vw, 1.3rem)',
          color:         panel.accent,
          letterSpacing: '0.2em',
          marginBottom:  '0.5rem',
          opacity:       0.8,
        }}>
          {panel.jp}
        </motion.div>
        <motion.h2 variants={fadeUp} style={{
          fontFamily:    'var(--font-display)',
          fontSize:      'clamp(1.6rem, 3.5vw, 2.6rem)',
          color:         'var(--parchment)',
          lineHeight:    1.1,
          marginBottom:  '1.2rem',
          letterSpacing: '0.03em',
        }}>
          {panel.title}
        </motion.h2>
        <motion.div
          variants={{
            hidden:  { scaleX: 0 },
            visible: { scaleX: 1, transition: { duration: 0.6, ease: [0.16,1,0.3,1] } },
          }}
          style={{
            height:          '1px',
            width:           '60px',
            background:      panel.accent,
            boxShadow:       `0 0 8px ${panel.glow}`,
            marginBottom:    '1.4rem',
            transformOrigin: 'left center',
          }}
        />
        <motion.p variants={fadeUp} style={{
          fontFamily: 'var(--font-body)',
          fontSize:   'clamp(1rem, 1.6vw, 1.12rem)',
          color:      'var(--parchment-dim)',
          lineHeight: 1.85,
          maxWidth:   '480px',
        }}>
          {panel.body}
        </motion.p>
      </motion.div>
    </motion.article>
  )
}

export default function Story() {
  const headingRef = useRef(null)
  const inView     = useInView(headingRef, { once: true, amount: 0.5 })

  return (
    <section
      id="story"
      style={{
        position:   'relative',
        padding:    'clamp(5rem, 10vw, 9rem) clamp(1.5rem, 6vw, 5rem)',
        background: 'var(--ink)',
        overflow:   'hidden',
      }}
    >
      <div aria-hidden="true" style={{
        position:      'absolute',
        inset:         0,
        opacity:       0.025,
        background:    'repeating-linear-gradient(90deg, var(--stone) 0px, transparent 1px, transparent 80px)',
        pointerEvents: 'none',
      }}/>

      <motion.div
        ref={headingRef}
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        style={{ textAlign: 'center', marginBottom: 'clamp(4rem, 8vh, 6rem)' }}
      >
        <div className="eyebrow" style={{ justifyContent: 'center', marginBottom: '1rem' }}>
          The Kamado Legacy
        </div>
        <h2 style={{
          fontFamily:    'var(--font-display)',
          fontSize:      'clamp(2rem, 5vw, 3.5rem)',
          color:         'var(--parchment)',
          letterSpacing: '0.06em',
          marginBottom:  '0.4em',
        }}>
          血と誓い
        </h2>
        <p style={{
          fontFamily:    'var(--font-mono)',
          fontSize:      '0.72rem',
          letterSpacing: '0.3em',
          textTransform: 'uppercase',
          color:         'var(--fog)',
        }}>
          Blood &amp; Vow — The Kamado Journey
        </p>
      </motion.div>

      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
        {PANELS.map((panel, i) => (
          <Panel key={panel.id} panel={panel} index={i} />
        ))}
      </div>

      <div aria-hidden="true" style={{
        position:      'absolute',
        bottom:        0,
        left:          0,
        right:         0,
        height:        '200px',
        background:    'linear-gradient(to bottom, transparent, var(--ink))',
        pointerEvents: 'none',
      }}/>
    </section>
  )
}