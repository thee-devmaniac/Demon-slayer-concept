import { useRef, useState } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'

const THEMES = [
  {
    id: 'family', kanji: '家族', en: 'Family',
    color: '#4A9FBF', glow: 'rgba(74,159,191,0.45)',
    quote: 'No matter how many people you may lose, you have no choice but to go on living. No matter how devastating the blows may be.',
    author: 'Tanjiro Kamado',
    body: 'The Kamado name is not just a family — it is a covenant. Tanjiro carries his siblings not as a burden but as a reason. Every swing of his blade is a promise made on a snowy mountain.',
    kanji2: '絆', en2: 'Bond',
  },
  {
    id: 'sacrifice', kanji: '犠牲', en: 'Sacrifice',
    color: '#D4A017', glow: 'rgba(212,160,23,0.45)',
    quote: 'Set your heart ablaze. Even if you are torn apart, keep moving. As long as the fire burns, you have not lost.',
    author: 'Kyojuro Rengoku',
    body: 'Rengoku understood something the others were still learning: a Hashira does not fight to survive. A Hashira fights so others can. The fire is not for warmth. It is a torch passed forward.',
    kanji2: '炎', en2: 'Flame',
  },
  {
    id: 'perseverance', kanji: '不屈', en: 'Perseverance',
    color: '#C1121F', glow: 'rgba(193,18,31,0.45)',
    quote: 'Grow stronger in the broken places. The blade that has been shattered and reforged cuts deeper than the one that was never tested.',
    author: 'Sakonji Urokodaki',
    body: 'Every scar on a demon slayer is a lesson that did not kill them. The corps does not breed warriors. It tempers them — through cold mountains, lost comrades, and the weight of a world that does not know it is being protected.',
    kanji2: '鍛', en2: 'Temper',
  },
  {
    id: 'humanity', kanji: '人間性', en: 'Humanity',
    color: '#9B7FD4', glow: 'rgba(155,127,212,0.45)',
    quote: 'Demons were once human. That is the cruelest truth — and the only one that matters when deciding how to end them.',
    author: 'Tanjiro Kamado',
    body: 'Tanjiro weeps for the demons he kills. Not from weakness — from understanding. The monster before him was once a child, once afraid, once loved. Muzan stole that. Tanjiro remembers it. That remembrance is what separates him from the darkness.',
    kanji2: '哀', en2: 'Grief',
  },
  {
    id: 'hope', kanji: '希望', en: 'Hope',
    color: '#F5C842', glow: 'rgba(245,200,66,0.45)',
    quote: 'The sunrise will come. It always does. We fight through the night so someone else can see it.',
    author: 'Yoriichi Tsugikuni',
    body: 'Sun Breathing was not created as a weapon. It was created as a prayer — that the sun would rise, that humanity would endure, that someone after Yoriichi would carry the dance forward. Tanjiro is that answer, two hundred years late.',
    kanji2: '日', en2: 'Sun',
  },
]

function CalligraphyBg({ theme }) {
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={theme.id}
        initial={{ opacity: 0, scale: 1.1 }}
        animate={{ opacity: 1,  scale: 1   }}
        exit={{    opacity: 0,  scale: 0.95 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        aria-hidden="true"
        style={{
          position: 'absolute', inset: 0,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          pointerEvents: 'none', zIndex: 0, overflow: 'hidden',
        }}
      >
        <div style={{
          fontFamily: 'var(--font-display)',
          fontSize:   'clamp(18rem, 40vw, 32rem)',
          color:      theme.color, opacity: 0.04, lineHeight: 1,
          userSelect: 'none', position: 'absolute',
          top: '50%', left: '50%',
          transform: 'translate(-50%, -50%)', whiteSpace: 'nowrap',
        }}>
          {theme.kanji}
        </div>

        <div style={{
          fontFamily: 'var(--font-display)',
          fontSize:   'clamp(6rem, 12vw, 10rem)',
          color:      theme.color, opacity: 0.06, lineHeight: 1,
          userSelect: 'none', position: 'absolute',
          top: '8%', right: '6%',
          writingMode: 'vertical-rl', letterSpacing: '0.2em',
        }}>
          {theme.kanji2}
        </div>

        <div style={{
          position: 'absolute', top: '50%', left: '50%',
          transform: 'translate(-50%, -50%)',
          width: '70vw', height: '70vw', maxWidth: '900px', maxHeight: '900px',
          borderRadius: '50%',
          background: `radial-gradient(circle, ${theme.glow} 0%, transparent 65%)`,
          opacity: 0.18, filter: 'blur(60px)',
        }}/>
      </motion.div>
    </AnimatePresence>
  )
}

function ThemeTabs({ themes, activeId, onChange }) {
  return (
    <div style={{
      display: 'flex', flexWrap: 'wrap', gap: '0.5rem',
      justifyContent: 'center', marginBottom: 'clamp(3rem, 6vh, 5rem)',
      position: 'relative', zIndex: 2,
    }}>
      {themes.map(t => {
        const isActive = t.id === activeId
        return (
          <button
            key={t.id}
            onClick={() => onChange(t.id)}
            data-cursor
            style={{
              fontFamily: 'var(--font-mono)', fontSize: '0.62rem',
              letterSpacing: '0.18em', textTransform: 'uppercase',
              color: isActive ? t.color : 'var(--fog)',
              background: isActive ? `${t.color}18` : 'transparent',
              border: `1px solid ${isActive ? t.color + '66' : 'rgba(61,59,90,0.35)'}`,
              padding: '0.45rem 1.1rem', borderRadius: '2px',
              cursor: 'none', transition: 'all 0.25s ease',
              outline: 'none', position: 'relative',
            }}
          >
            {isActive && (
              <motion.span
                layoutId="tab-indicator"
                style={{
                  position: 'absolute', inset: 0, borderRadius: '2px',
                  background: `${t.color}12`, border: `1px solid ${t.color}55`,
                }}
                transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              />
            )}
            <span style={{ position: 'relative', zIndex: 1 }}>
              {t.kanji} {t.en}
            </span>
          </button>
        )
      })}
    </div>
  )
}

function QuoteDisplay({ theme }) {
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={theme.id}
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0  }}
        exit={{    opacity: 0, y: -20 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        style={{
          display: 'flex', flexDirection: 'column', alignItems: 'center',
          textAlign: 'center', maxWidth: '820px', margin: '0 auto',
          position: 'relative', zIndex: 2, gap: 'clamp(1.5rem, 3vh, 2.5rem)',
        }}
      >
        <div className="eyebrow" style={{ justifyContent: 'center', color: theme.color }}>
          {theme.en}
        </div>

        <div style={{
          fontFamily: 'Georgia, serif', fontSize: '5rem',
          color: theme.color, opacity: 0.25, lineHeight: 0.5,
          userSelect: 'none', alignSelf: 'flex-start', marginBottom: '-1rem',
        }}>
          "
        </div>

        <blockquote style={{
          fontFamily: 'var(--font-body)', fontSize: 'clamp(1.25rem, 2.8vw, 1.85rem)',
          fontStyle: 'italic', color: 'var(--parchment)',
          lineHeight: 1.65, letterSpacing: '0.01em', margin: 0, padding: 0,
        }}>
          {theme.quote}
        </blockquote>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', marginTop: '0.5rem' }}>
          <div style={{ width: '32px', height: '1px', background: theme.color, opacity: 0.6 }}/>
          <span style={{
            fontFamily: 'var(--font-mono)', fontSize: '0.65rem',
            letterSpacing: '0.22em', textTransform: 'uppercase',
            color: theme.color, opacity: 0.85,
          }}>
            {theme.author}
          </span>
          <div style={{ width: '32px', height: '1px', background: theme.color, opacity: 0.6 }}/>
        </div>

        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.7, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          style={{
            width: '80px', height: '1px', background: theme.color,
            boxShadow: `0 0 8px ${theme.glow}`, transformOrigin: 'center',
          }}
        />

        <p style={{
          fontFamily: 'var(--font-body)', fontSize: 'clamp(1rem, 1.6vw, 1.1rem)',
          color: 'var(--parchment-dim)', lineHeight: 1.9, maxWidth: '640px',
        }}>
          {theme.body}
        </p>
      </motion.div>
    </AnimatePresence>
  )
}

const SIDE_QUOTES = [
  { text: '生殺与奪の権を他者に握らせるな', attr: 'Giyu Tomioka'      },
  { text: '弱さは罪だ',                     attr: 'Giyu Tomioka'      },
  { text: '俺は今でも、お前が好きだ',        attr: 'Rengoku Senjuro'   },
  { text: '人は心が原動力だから',            attr: 'Tanjiro Kamado'    },
  { text: '生き続けることが使命だ',          attr: 'Yoriichi Tsugikuni'},
]

function SideQuoteStrip() {
  return (
    <div style={{
      display: 'flex', flexWrap: 'wrap', gap: '1.5rem',
      justifyContent: 'center', marginTop: 'clamp(4rem, 8vh, 6rem)',
      position: 'relative', zIndex: 2,
    }}>
      {SIDE_QUOTES.map((q, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.5, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
          whileHover={{ borderColor: 'rgba(193,18,31,0.4)', y: -4 }}
          style={{
            background: 'var(--ink3)', border: '1px solid rgba(61,59,90,0.4)',
            borderRadius: '3px', padding: '1rem 1.4rem', maxWidth: '280px',
            textAlign: 'center', transition: 'border-color 0.3s',
          }}
        >
          <div style={{
            fontFamily: 'var(--font-display)', fontSize: '0.9rem',
            color: 'var(--parchment)', letterSpacing: '0.08em',
            lineHeight: 1.5, marginBottom: '0.5rem',
          }}>
            {q.text}
          </div>
          <div style={{
            fontFamily: 'var(--font-mono)', fontSize: '0.55rem',
            letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--fog)',
          }}>
            — {q.attr}
          </div>
        </motion.div>
      ))}
    </div>
  )
}

export default function Philosophy() {
  const [activeId, setActiveId] = useState('family')
  const headRef = useRef(null)
  const inView  = useInView(headRef, { once: true, amount: 0.4 })
  const active  = THEMES.find(t => t.id === activeId)

  return (
    <section id="philosophy" style={{
      position: 'relative',
      padding: 'clamp(5rem, 10vw, 9rem) clamp(1.5rem, 5vw, 4rem)',
      background: 'var(--ink2)', overflow: 'hidden',
    }}>
      <CalligraphyBg theme={active} />

      <motion.div
        ref={headRef}
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        style={{ textAlign: 'center', marginBottom: 'clamp(2.5rem, 5vh, 4rem)', position: 'relative', zIndex: 2 }}
      >
        <div className="eyebrow" style={{ justifyContent: 'center', marginBottom: '1rem' }}>
          The Soul of the Story
        </div>
        <h2 style={{
          fontFamily: 'var(--font-display)', fontSize: 'clamp(2rem, 5vw, 3.5rem)',
          color: 'var(--parchment)', letterSpacing: '0.06em', marginBottom: '0.4em',
        }}>
          魂の言葉
        </h2>
        <p style={{
          fontFamily: 'var(--font-mono)', fontSize: '0.72rem',
          letterSpacing: '0.3em', textTransform: 'uppercase', color: 'var(--fog)',
        }}>
          Philosophy &amp; Emotional Themes
        </p>
      </motion.div>

      <ThemeTabs themes={THEMES} activeId={activeId} onChange={setActiveId} />
      <QuoteDisplay theme={active} />
      <SideQuoteStrip />

      <div aria-hidden="true" style={{
        position: 'absolute', bottom: 0, left: 0, right: 0, height: '120px',
        background: 'linear-gradient(to bottom, transparent, var(--ink2))',
        pointerEvents: 'none', zIndex: 1,
      }}/>
    </section>
  )
}