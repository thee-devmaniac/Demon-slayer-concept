import { useRef, useState, useEffect } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import gsap from 'gsap'
import { assets } from '../assets/assets'

const CHARACTERS = [
  {
    id:        'tanjiro',
    name:      'Tanjiro Kamado',
    jp:        '竈門炭治郎',
    role:      'Demon Slayer',
    rank:      'Kanoe',
    breathing: 'Water · Sun',
    weapon:    'Black Nichirin Blade',
    traits:    ['Empathetic', 'Relentless', 'Pure-hearted'],
    color:     '#4A9FBF',
    glow:      'rgba(74,159,191,0.5)',
    image:     assets.TanjiroPortrait,
    quote:     'I will not yield, even in death.',
    mark:      '日',
  },
  {
    id:        'nezuko',
    name:      'Nezuko Kamado',
    jp:        '竈門禰豆子',
    role:      'Demon (Ally)',
    rank:      'Unique',
    breathing: 'Blood Demon Art',
    weapon:    'Barefoot · Flame Art',
    traits:    ['Protective', 'Resilient', 'Humane'],
    color:     '#D4A017',
    glow:      'rgba(212,160,23,0.5)',
    image:     assets.NezukoPortrait,
    quote:     'She chose humanity over hunger.',
    mark:      '鬼',
  },
  {
    id:        'zenitsu',
    name:      'Zenitsu Agatsuma',
    jp:        '我妻善逸',
    role:      'Demon Slayer',
    rank:      'Kanoe',
    breathing: 'Thunder',
    weapon:    'Yellow Nichirin Blade',
    traits:    ['Cowardly', 'Devoted', 'Unconsciously Lethal'],
    color:     '#E8C840',
    glow:      'rgba(232,200,64,0.5)',
    image:     assets.ZenitsuPortrait,
    quote:     'Asleep, he becomes a god of thunder.',
    mark:      '雷',
  },
  {
    id:        'inosuke',
    name:      'Inosuke Hashibira',
    jp:        '嘴平伊之助',
    role:      'Demon Slayer',
    rank:      'Kanoe',
    breathing: 'Beast',
    weapon:    'Dual Jagged Nichirin Blades',
    traits:    ['Feral', 'Proud', 'Surprisingly Caring'],
    color:     '#8B5E3C',
    glow:      'rgba(139,94,60,0.5)',
    image:     assets.InosukePortrait,
    quote:     'I carved my own blades. I carved my own path.',
    mark:      '獣',
  },
  {
    id:        'rengoku',
    name:      'Kyojuro Rengoku',
    jp:        '煉獄杏寿郎',
    role:      'Flame Hashira',
    rank:      'Hashira',
    breathing: 'Flame',
    weapon:    'Amber Nichirin Blade',
    traits:    ['Blazing', 'Honourable', 'Selfless'],
    color:     '#D4A017',
    glow:      'rgba(212,160,23,0.55)',
    image:     assets.RengokuPortrait,
    quote:     'Set your heart ablaze.',
    mark:      '炎',
  },
  {
    id:        'giyu',
    name:      'Giyu Tomioka',
    jp:        '冨岡義勇',
    role:      'Water Hashira',
    rank:      'Hashira',
    breathing: 'Water',
    weapon:    'Blue Nichirin Blade',
    traits:    ['Stoic', 'Principled', 'Quietly Devoted'],
    color:     '#4A9FBF',
    glow:      'rgba(74,159,191,0.5)',
    image:     assets.GiyuPortrait,
    quote:     'Spare no one who threatens the innocent.',
    mark:      '水',
  },
  {
    id:        'shinobu',
    name:      'Shinobu Kocho',
    jp:        '胡蝶しのぶ',
    role:      'Insect Hashira',
    rank:      'Hashira',
    breathing: 'Insect',
    weapon:    'Wisteria-laced Blade',
    traits:    ['Cheerful', 'Calculating', 'Tragic'],
    color:     '#9B7FD4',
    glow:      'rgba(155,127,212,0.5)',
    image:     assets.ShinobuPortrait,
    quote:     'A smile is the most terrifying weapon.',
    mark:      '蟲',
  },
  {
    id:        'muzan',
    name:      'Muzan Kibutsuji',
    jp:        '鬼舞辻無惨',
    role:      'Demon King',
    rank:      'Progenitor',
    breathing: 'None — Demonic Art',
    weapon:    'Infinite Blood Whips',
    traits:    ['Ruthless', 'Paranoid', 'Absolute'],
    color:     '#C1121F',
    glow:      'rgba(193,18,31,0.55)',
    image:     assets.MuzanPortrait,
    quote:     'I am perfect. I am immortal. I am... afraid.',
    mark:      '惨',
  },{
    id : 'Mitsuri',
    name: 'Mitsuri Kanroji',
    jp: '甘露寺蜜璃',
    role: 'Love Hashira',
    rank: 'Hashira',
    breathing: 'Love',
    weapon: 'Pink Nichirin Blade',
    traits: ['Affectionate', 'Strong-willed', 'Emotional'],
    color: '#FF69B4',
    glow: 'rgba(255,105,180,0.5)',
    image: assets.MitsuriPortrait,
    quote: 'Love is my strength!',
    mark: '恋',
  },
  {
    id : 'Obanai',
    name: 'Obanai Iguro',
    jp: '伊黒小芭内',
    role: 'Serpent Hashira',
    rank: 'Hashira',
    breathing: 'Serpent',
    weapon: 'White Nichirin Blade',
    traits: ['Strict', 'Loyal', 'Mysterious'],
    color: '#708090',
    glow: 'rgba(112,128,144,0.5)',
    image: assets.ObanaiPortrait,
    quote: 'Obedience is the path to victory.',
    mark: '蛇', 
  },{
    id : 'Muichiro',
    name: 'Muichiro Tokito',
    jp: '時透無一郎', 
    role: 'Mist Hashira',
    rank: 'Hashira',
    breathing: 'Mist',
    weapon: 'Silver Nichirin Blade',
    traits: ['Absent-minded', 'Prodigious', 'Tragic'],
    color: '#B0C4DE',
    glow: 'rgba(176,196,222,0.5)',
    image: assets.MuichiroPortrait,
    quote: 'I see... a misty future.',
    mark: '霞',
  },{
    id: 'Tengen',
    name: 'Tengen Uzui',
    jp: '宇髄天元',
    role: 'Sound Hashira',
    rank: 'Hashira',
    breathing: 'Sound',
    weapon: 'Dual Nichirin Cleavers',
    traits: ['Flashy', 'Boisterous', 'Loyal'],
    color: '#DAA520',
    glow: 'rgba(218,165,32,0.5)',
    image: assets.TengenPortrait,
    quote: 'In the end, it’s all about the flash.',
    mark: '音',
  },{
    id : 'Akaza',
    name: 'Akaza',
    jp: '猗窩座',
    role: 'Upper Rank Three',
    rank: 'Demon',
    breathing: 'Destructive Death',
    weapon: 'Clawed Fist',
    traits: ['Proud', 'Warrior Spirit', 'Tragic'],
    color: '#FF4500',
    glow: 'rgba(255,69,0,0.5)',
    image: assets.AkazaPortrait,
    quote: 'Strength is everything in this world.',
    mark: '破',
  },
  {
    id : 'Sanemi',
    name: 'Sanemi Shinazugawa',
    jp: '不死川実弥',
    role: 'Wind Hashira',
    rank: 'Hashira',
    breathing: 'Wind',
    weapon: 'Green Nichirin Blade',
    traits: ['Hot-headed', 'Protective', 'Scarred'],
    color: '#32CD32',
    glow: 'rgba(50,205,50,0.5)',
    image: assets.SanemiPortrait,
    quote: 'I’ll cut down anything that threatens my family.',
    mark: '風', 
  },
  

]

function AuraRing({ color, glow, active }) {
  return (
    <div aria-hidden="true" style={{
      position:      'absolute',
      inset:         '-2px',
      borderRadius:  '4px',
      opacity:       active ? 1 : 0,
      transition:    'opacity 0.4s ease',
      background:    `linear-gradient(135deg, ${color}44 0%, transparent 50%, ${color}22 100%)`,
      boxShadow:     `0 0 40px ${glow}, inset 0 0 20px ${color}11`,
      pointerEvents: 'none',
      zIndex:        0,
    }}/>
  )
}

function CharacterCard({ char, index, onSelect, isSelected }) {
  const cardRef = useRef(null)

  useEffect(() => {
    const card = cardRef.current
    if (!card) return
    const onMove = (e) => {
      const rect = card.getBoundingClientRect()
      const x    = ((e.clientX - rect.left) / rect.width  - 0.5) * 2
      const y    = ((e.clientY - rect.top)  / rect.height - 0.5) * 2
      gsap.to(card, {
        rotateY: x * 12, rotateX: -y * 8,
        duration: 0.35, ease: 'power2.out',
        transformPerspective: 900,
      })
    }
    const onLeave = () => gsap.to(card, {
      rotateY: 0, rotateX: 0,
      duration: 0.7, ease: 'elastic.out(1, 0.4)',
    })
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
      onClick={() => onSelect(char)}
      data-cursor
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.65, delay: index * 0.07, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ y: -8 }}
      style={{
        position:     'relative',
        cursor:       'none',
        borderRadius: '4px',
        overflow:     'hidden',
        border:       `1px solid ${isSelected ? char.color : 'rgba(61,59,90,0.4)'}`,
        background:   'var(--ink3)',
        transition:   'border-color 0.3s',
        aspectRatio:  '2/3',
        userSelect:   'none',
      }}
    >
      <AuraRing color={char.color} glow={char.glow} active={isSelected} />

      <div style={{
        position: 'absolute', inset: 0,
        backgroundImage:    `url(${char.image})`,
        backgroundSize:     'cover',
        backgroundPosition: 'center top',
        transition:         'transform 0.5s ease',
        filter:             isSelected ? 'saturate(1.1)' : 'saturate(0.75)',
        zIndex:             1,
      }}/>

      <div style={{
        position:   'absolute', inset: 0,
        background: 'linear-gradient(to top, var(--ink) 0%, rgba(10,10,15,0.6) 40%, transparent 70%)',
        zIndex:     2,
      }}/>

      <div style={{
        position: 'absolute', top: 0, left: 0, right: 0,
        height:          '2px',
        background:      char.color,
        boxShadow:       `0 0 12px ${char.glow}`,
        transform:       `scaleX(${isSelected ? 1 : 0})`,
        transformOrigin: 'left',
        transition:      'transform 0.4s ease',
        zIndex:          4,
      }}/>

      {char.rank === 'Hashira' && (
        <div style={{
          position:      'absolute', top: '0.8rem', left: '0.8rem',
          fontFamily:    'var(--font-mono)', fontSize: '0.52rem',
          letterSpacing: '0.18em', textTransform: 'uppercase',
          color:         char.color, background: `${char.color}22`,
          border:        `1px solid ${char.color}55`,
          padding:       '2px 8px', borderRadius: '2px', zIndex: 4,
        }}>
          Hashira
        </div>
      )}

      <div aria-hidden="true" style={{
        position:   'absolute', top: '0.8rem', right: '0.8rem',
        fontFamily: 'var(--font-display)', fontSize: '1.8rem',
        color:      char.color, opacity: 0.1, lineHeight: 1, zIndex: 4,
      }}>
        {String(index + 1).padStart(2, '0')}
      </div>

      <div aria-hidden="true" style={{
        position:      'absolute', top: '50%', left: '50%',
        transform:     'translate(-50%, -50%)',
        fontFamily:    'var(--font-display)', fontSize: '5rem',
        color:         char.color,
        opacity:       isSelected ? 0.12 : 0.05,
        transition:    'opacity 0.4s',
        pointerEvents: 'none', zIndex: 3,
      }}>
        {char.mark}
      </div>

      <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '1.2rem', zIndex: 4 }}>
        <div style={{
          fontFamily: 'var(--font-mono)', fontSize: '0.55rem',
          letterSpacing: '0.22em', textTransform: 'uppercase',
          color: char.color, marginBottom: '0.3rem', opacity: 0.8,
        }}>
          {char.role}
        </div>
        <div style={{
          fontFamily: 'var(--font-display)', fontSize: 'clamp(0.95rem, 1.8vw, 1.15rem)',
          color: 'var(--parchment)', letterSpacing: '0.04em',
          lineHeight: 1.1, marginBottom: '0.15rem',
        }}>
          {char.name}
        </div>
        <div style={{
          fontFamily: 'var(--font-display)', fontSize: '0.75rem',
          color: char.color, letterSpacing: '0.15em', opacity: 0.65,
        }}>
          {char.jp}
        </div>
        <div style={{
          marginTop: '0.7rem', display: 'inline-block',
          fontFamily: 'var(--font-mono)', fontSize: '0.52rem',
          letterSpacing: '0.15em', textTransform: 'uppercase',
          color: char.color, background: `${char.color}18`,
          border: `1px solid ${char.color}44`, padding: '3px 8px', borderRadius: '2px',
        }}>
          {char.breathing}
        </div>
      </div>
    </motion.div>
  )
}

function CharacterModal({ char, onClose }) {
  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  return (
    <motion.div
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
      onClick={onClose}
      role="dialog" aria-modal="true" aria-label={`${char.name} details`}
      style={{
        position: 'fixed', inset: 0, zIndex: 2000,
        background: 'rgba(10,10,15,0.88)', backdropFilter: 'blur(16px)',
        display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '2rem',
      }}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.92, y: 30 }}
        animate={{ opacity: 1, scale: 1,    y: 0  }}
        exit={{    opacity: 0, scale: 0.95,  y: 20 }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        onClick={e => e.stopPropagation()}
        style={{
          background:          'var(--ink3)',
          border:              `1px solid ${char.color}55`,
          borderRadius:        '4px',
          boxShadow:           `0 0 80px ${char.glow}`,
          maxWidth:            '820px', width: '100%',
          display:             'grid',
          gridTemplateColumns: '1fr 1.6fr',
          overflow:            'hidden',
          maxHeight:           '90vh',
        }}
      >
        {/* Image side */}
        <div style={{
          position: 'relative', minHeight: '400px',
          backgroundImage:    `url(${char.image})`,
          backgroundSize:     'cover',
          backgroundPosition: 'center top',
        }}>
          <div style={{
            position: 'absolute', inset: 0,
            background: `linear-gradient(to right, transparent 60%, var(--ink3) 100%),
                         linear-gradient(to top, var(--ink3) 0%, transparent 40%)`,
          }}/>
          <div aria-hidden="true" style={{
            position:   'absolute', bottom: '1rem', left: '1rem',
            fontFamily: 'var(--font-display)', fontSize: '6rem',
            color:      char.color, opacity: 0.15, lineHeight: 1,
          }}>
            {char.mark}
          </div>
          <div style={{
            position: 'absolute', top: 0, left: 0, right: 0, height: '3px',
            background: `linear-gradient(90deg, ${char.color}, transparent)`,
            boxShadow:  `0 0 12px ${char.glow}`,
          }}/>
        </div>

        {/* Info side */}
        <div style={{
          padding: '2.5rem', overflowY: 'auto',
          display: 'flex', flexDirection: 'column', gap: '1.4rem',
        }}>
          <button
            onClick={onClose} data-cursor aria-label="Close"
            style={{
              alignSelf: 'flex-end', background: 'none',
              border: '1px solid rgba(61,59,90,0.5)', color: 'var(--fog)',
              width: '32px', height: '32px', borderRadius: '50%', cursor: 'none',
              fontSize: '0.9rem', display: 'flex', alignItems: 'center', justifyContent: 'center',
              transition: 'border-color 0.2s, color 0.2s',
            }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = char.color; e.currentTarget.style.color = char.color }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(61,59,90,0.5)'; e.currentTarget.style.color = 'var(--fog)' }}
          >✕</button>

          <div>
            <div className="eyebrow" style={{ marginBottom: '0.6rem', color: char.color }}>
              {char.role} · {char.rank}
            </div>
            <h3 style={{
              fontFamily: 'var(--font-display)', fontSize: 'clamp(1.6rem, 3vw, 2.2rem)',
              color: 'var(--parchment)', letterSpacing: '0.04em',
              lineHeight: 1.1, marginBottom: '0.3rem',
            }}>
              {char.name}
            </h3>
            <div style={{
              fontFamily: 'var(--font-display)', fontSize: '1rem',
              color: char.color, letterSpacing: '0.2em', opacity: 0.7,
            }}>
              {char.jp}
            </div>
          </div>

          <div style={{
            borderLeft: `3px solid ${char.color}`, paddingLeft: '1rem',
            fontFamily: 'var(--font-body)', fontSize: 'clamp(1rem, 1.6vw, 1.1rem)',
            fontStyle: 'italic', color: 'var(--parchment-dim)', lineHeight: 1.7,
          }}>
            "{char.quote}"
          </div>

          <div style={{ height: '1px', background: `linear-gradient(90deg, ${char.color}44, transparent)` }}/>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            {[
              { label: 'Breathing Style', value: char.breathing },
              { label: 'Weapon',          value: char.weapon    },
            ].map(({ label, value }) => (
              <div key={label} style={{
                background: `${char.color}0A`, border: `1px solid ${char.color}22`,
                borderRadius: '3px', padding: '0.8rem',
              }}>
                <div style={{
                  fontFamily: 'var(--font-mono)', fontSize: '0.55rem',
                  letterSpacing: '0.2em', textTransform: 'uppercase',
                  color: char.color, opacity: 0.7, marginBottom: '0.3rem',
                }}>
                  {label}
                </div>
                <div style={{
                  fontFamily: 'var(--font-display)', fontSize: '0.85rem',
                  color: 'var(--parchment)', letterSpacing: '0.04em',
                }}>
                  {value}
                </div>
              </div>
            ))}
          </div>

          <div>
            <div style={{
              fontFamily: 'var(--font-mono)', fontSize: '0.58rem',
              letterSpacing: '0.22em', textTransform: 'uppercase',
              color: 'var(--fog)', marginBottom: '0.6rem',
            }}>
              Character Traits
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
              {char.traits.map(trait => (
                <span key={trait} style={{
                  fontFamily: 'var(--font-mono)', fontSize: '0.62rem',
                  letterSpacing: '0.12em', color: char.color,
                  background: `${char.color}15`, border: `1px solid ${char.color}33`,
                  padding: '4px 12px', borderRadius: '2px',
                }}>
                  {trait}
                </span>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}

export default function Characters() {
  const [selected, setSelected] = useState(null)
  const headRef = useRef(null)
  const inView  = useInView(headRef, { once: true, amount: 0.4 })

  return (
    <section
      id="characters"
      style={{
        position: 'relative',
        padding:  'clamp(5rem, 10vw, 9rem) clamp(1.5rem, 5vw, 4rem)',
        background: 'var(--ink)', overflow: 'hidden',
      }}
    >
      <div aria-hidden="true" style={{
        position: 'absolute', inset: 0, opacity: 0.02,
        background: 'repeating-linear-gradient(45deg, var(--stone) 0px, transparent 1px, transparent 60px)',
        pointerEvents: 'none',
      }}/>

      <motion.div
        ref={headRef}
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        style={{ textAlign: 'center', marginBottom: 'clamp(3rem, 6vh, 5rem)', position: 'relative', zIndex: 1 }}
      >
        <div className="eyebrow" style={{ justifyContent: 'center', marginBottom: '1rem' }}>
          Souls of the Story
        </div>
        <h2 style={{
          fontFamily: 'var(--font-display)', fontSize: 'clamp(2rem, 5vw, 3.5rem)',
          color: 'var(--parchment)', letterSpacing: '0.06em', marginBottom: '0.4em',
        }}>
          登場人物
        </h2>
        <p style={{
          fontFamily: 'var(--font-mono)', fontSize: '0.72rem',
          letterSpacing: '0.3em', textTransform: 'uppercase', color: 'var(--fog)',
        }}>
          Main Characters — Click to reveal
        </p>
      </motion.div>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(min(160px, 100%), 1fr))',
        gap: 'clamp(0.8rem, 1.5vw, 1.2rem)',
        maxWidth: '1200px', margin: '0 auto',
        position: 'relative', zIndex: 1,
      }}>
        {CHARACTERS.map((char, i) => (
          <CharacterCard
            key={char.id} char={char} index={i}
            isSelected={selected?.id === char.id}
            onSelect={setSelected}
          />
        ))}
      </div>

      <AnimatePresence>
        {selected && <CharacterModal char={selected} onClose={() => setSelected(null)} />}
      </AnimatePresence>
    </section>
  )
}