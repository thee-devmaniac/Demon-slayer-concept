import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

/* ── Drifting petals ──────────────────────────────────────────── */
function Petals({ count = 18 }) {
  return (
    <div aria-hidden="true" style={{
      position: 'absolute', inset: 0, overflow: 'hidden',
      pointerEvents: 'none', zIndex: 1,
    }}>
      {Array.from({ length: count }, (_, i) => {
        const left  = Math.random() * 100
        const dur   = 12 + Math.random() * 14
        const delay = Math.random() * 10
        const size  = 6 + Math.random() * 8
        const drift = (Math.random() - 0.5) * 200
        const spin  = 180 + Math.random() * 360
        return (
          <span key={i} style={{
            position: 'absolute', top: '-5%', left: `${left}%`,
            width: `${size}px`, height: `${size * 0.7}px`,
            borderRadius: '0 100% 0 100%',
            background: i % 2 === 0
              ? 'linear-gradient(135deg, rgba(212,160,23,0.5), rgba(193,18,31,0.3))'
              : 'linear-gradient(135deg, rgba(193,18,31,0.4), rgba(212,160,23,0.25))',
            opacity: 0.6,
            animation: `petal-fall ${dur}s ${delay}s infinite linear`,
            '--drift': `${drift}px`,
            '--spin':  `${spin}deg`,
          }}/>
        )
      })}
      <style>{`
        @keyframes petal-fall {
          0%   { transform: translateY(-10vh) translateX(0) rotate(0deg); opacity: 0; }
          10%  { opacity: 0.6; }
          90%  { opacity: 0.4; }
          100% { transform: translateY(110vh) translateX(var(--drift)) rotate(var(--spin)); opacity: 0; }
        }
      `}</style>
    </div>
  )
}

/* ── Glowing lantern ──────────────────────────────────────────── */
function Lantern({ delay = 0, color = 'var(--crimson)', size = 1 }) {
  return (
    <motion.div
      animate={{ y: [0, -8, 0] }}
      transition={{ duration: 4 + delay, repeat: Infinity, ease: 'easeInOut', delay }}
      style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', opacity: 0.85, transform: `scale(${size})` }}
      aria-hidden="true"
    >
      <div style={{ width: '1px', height: '24px', background: 'rgba(237,229,208,0.2)' }}/>
      <div style={{
        width: '34px', height: '46px', borderRadius: '8px',
        background: `radial-gradient(circle at 50% 40%, ${color}55 0%, ${color}22 70%, transparent 100%)`,
        border: `1px solid ${color}66`,
        boxShadow: `0 0 24px ${color}55, 0 0 48px ${color}33`,
        position: 'relative',
      }}>
        <div style={{
          position: 'absolute', top: '-4px', left: '50%', transform: 'translateX(-50%)',
          width: '40px', height: '6px', background: color, opacity: 0.5, borderRadius: '2px',
        }}/>
        <div style={{
          position: 'absolute', bottom: '-4px', left: '50%', transform: 'translateX(-50%)',
          width: '40px', height: '6px', background: color, opacity: 0.5, borderRadius: '2px',
        }}/>
        <div style={{
          position: 'absolute', inset: 0, display: 'flex',
          alignItems: 'center', justifyContent: 'center',
          fontFamily: 'var(--font-display)', fontSize: '1.2rem',
          color: color, opacity: 0.8,
        }}>
          滅
        </div>
      </div>
      <div style={{ width: '1px', height: '14px', background: `${color}66` }}/>
    </motion.div>
  )
}

/* ── Nichirin-blade social icon ──────────────────────────────── */
function BladeIcon({ label, href, color, children }) {
  return (
    <a
      href={href} target="_blank" rel="noopener noreferrer"
      data-cursor aria-label={label}
      style={{
        position: 'relative', width: '44px', height: '44px',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        border: `1px solid ${color}44`, borderRadius: '2px',
        color: color, transition: 'border-color 0.25s, box-shadow 0.25s, transform 0.25s',
        overflow: 'hidden',
      }}
      onMouseEnter={e => {
        e.currentTarget.style.borderColor = color
        e.currentTarget.style.boxShadow   = `0 0 20px ${color}66`
        e.currentTarget.style.transform   = 'translateY(-3px)'
      }}
      onMouseLeave={e => {
        e.currentTarget.style.borderColor = `${color}44`
        e.currentTarget.style.boxShadow   = 'none'
        e.currentTarget.style.transform   = 'translateY(0)'
      }}
    >
      <span className="blade-glint" style={{
        position: 'absolute', top: 0, left: '-100%',
        width: '60%', height: '100%',
        background: `linear-gradient(115deg, transparent, ${color}33, transparent)`,
        transition: 'left 0.6s ease',
      }}/>
      {children}
    </a>
  )
}

/* ── Footer link group ────────────────────────────────────────── */
function LinkColumn({ title, links }) {
  return (
    <div>
      <div style={{
        fontFamily: 'var(--font-mono)', fontSize: '0.6rem',
        letterSpacing: '0.25em', textTransform: 'uppercase',
        color: 'var(--crimson)', marginBottom: '1rem', opacity: 0.85,
      }}>
        {title}
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
        {links.map(({ label, href }) => (
          <a
            key={label}
            href={href}
            onClick={(e) => {
              if (href.startsWith('#')) {
                e.preventDefault()
                document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
              }
            }}
            data-cursor
            style={{
              fontFamily: 'var(--font-body)', fontSize: '0.9rem',
              color: 'var(--parchment-dim)',
              transition: 'color 0.2s, padding-left 0.2s',
            }}
            onMouseEnter={e => { e.currentTarget.style.color = 'var(--parchment)'; e.currentTarget.style.paddingLeft = '6px' }}
            onMouseLeave={e => { e.currentTarget.style.color = 'var(--parchment-dim)'; e.currentTarget.style.paddingLeft = '0' }}
          >
            {label}
          </a>
        ))}
      </div>
    </div>
  )
}

export default function Footer() {
  const ref    = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.2 })

  return (
    <footer
      ref={ref}
      role="contentinfo"
      style={{
        position: 'relative', background: 'var(--ink2)',
        borderTop: '1px solid rgba(193,18,31,0.15)',
        overflow: 'hidden', paddingTop: 'clamp(3rem, 6vh, 5rem)',
      }}
    >
      <Petals count={16} />
      <div className="seigaiha-overlay" aria-hidden="true" style={{ zIndex: 0 }} />

      <div style={{
        display: 'flex', justifyContent: 'center',
        gap: 'clamp(1.5rem, 5vw, 4rem)', marginBottom: 'clamp(2rem, 4vh, 3rem)',
        position: 'relative', zIndex: 2,
      }}>
        <Lantern delay={0}   color="var(--crimson)" size={0.85} />
        <Lantern delay={0.6} color="var(--gold)"     size={1.1}  />
        <Lantern delay={1.2} color="var(--water)"    size={0.85} />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        style={{ position: 'relative', zIndex: 2, maxWidth: '1200px', margin: '0 auto', padding: '0 clamp(1.5rem, 5vw, 4rem)' }}
      >
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'minmax(220px, 1.4fr) repeat(3, 1fr)',
          gap: 'clamp(2rem, 5vw, 4rem)',
          paddingBottom: 'clamp(2.5rem, 5vh, 4rem)',
          borderBottom: '1px solid rgba(61,59,90,0.3)',
        }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.7rem', marginBottom: '1.2rem' }}>
              <svg width="40" height="40" viewBox="0 0 32 32" fill="none" aria-hidden="true">
                <circle cx="16" cy="16" r="14" stroke="#C1121F" strokeWidth="1.5" opacity="0.8"/>
                <circle cx="16" cy="16" r="9"  stroke="#C1121F" strokeWidth="1"   opacity="0.5"/>
                <line x1="16" y1="4"  x2="16" y2="28" stroke="#C1121F" strokeWidth="1" opacity="0.6"/>
                <line x1="4"  y1="16" x2="28" y2="16" stroke="#C1121F" strokeWidth="1" opacity="0.6"/>
                <circle cx="16" cy="16" r="2.5" fill="#C1121F"/>
              </svg>
              <div>
                <div style={{
                  fontFamily: 'var(--font-display)', fontSize: '1.1rem',
                  fontWeight: 700, letterSpacing: '0.1em',
                  color: 'var(--parchment)', lineHeight: 1,
                }}>
                  鬼滅の刃
                </div>
                <div style={{
                  fontFamily: 'var(--font-mono)', fontSize: '0.55rem',
                  letterSpacing: '0.22em', color: 'var(--fog)', marginTop: '3px',
                }}>
                  KIMETSU NO YAIBA
                </div>
              </div>
            </div>

            <p style={{
              fontFamily: 'var(--font-body)', fontSize: '0.92rem',
              color: 'var(--parchment-dim)', lineHeight: 1.8,
              maxWidth: '320px', marginBottom: '1.5rem',
            }}>
              A cinematic fan tribute to Demon Slayer — honoring the Kamado siblings,
              the Hashira, and every breath taken in defense of humanity.
            </p>

            <div style={{ display: 'flex', gap: '0.7rem' }}>
              <BladeIcon label="X / Twitter" href="https://x.com" color="var(--crimson)">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M18.9 2H22l-7.6 8.7L23.3 22h-7.1l-5.5-7.2L4.3 22H1.2l8.1-9.3L1 2h7.3l5 6.6L18.9 2zm-1.2 18h1.9L7.4 4H5.4l12.3 16z"/></svg>
              </BladeIcon>
              <BladeIcon label="Instagram" href="https://instagram.com" color="var(--gold)">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><rect x="3" y="3" width="18" height="18" rx="4"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="0.8" fill="currentColor"/></svg>
              </BladeIcon>
              <BladeIcon label="YouTube" href="https://youtube.com" color="var(--water)">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M23 12s0-3.4-.4-5a3 3 0 0 0-2.1-2.1C18.9 4.5 12 4.5 12 4.5s-6.9 0-8.5.4A3 3 0 0 0 1.4 7C1 8.6 1 12 1 12s0 3.4.4 5a3 3 0 0 0 2.1 2.1c1.6.4 8.5.4 8.5.4s6.9 0 8.5-.4A3 3 0 0 0 22.6 17c.4-1.6.4-5 .4-5zM10 15.5v-7l6 3.5-6 3.5z"/></svg>
              </BladeIcon>
              <BladeIcon label="Discord" href="https://discord.com" color="var(--thunder)">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M20.3 4.4A18 18 0 0 0 15.8 3l-.3.6a13 13 0 0 1 4 1.5 14 14 0 0 0-13 0 13 13 0 0 1 4-1.5L10.2 3a18 18 0 0 0-4.5 1.4C2.7 8.4 2 12.3 2.3 16.1a18 18 0 0 0 5.5 2.8l.8-1.3a11 11 0 0 1-1.8-.9l.4-.3a13 13 0 0 0 11.6 0l.4.3a11 11 0 0 1-1.8.9l.8 1.3a18 18 0 0 0 5.5-2.8c.4-4.3-.6-8.1-2.4-11.7zM9.4 13.6c-.8 0-1.5-.8-1.5-1.7s.7-1.7 1.5-1.7 1.5.8 1.5 1.7-.7 1.7-1.5 1.7zm5.3 0c-.8 0-1.5-.8-1.5-1.7s.7-1.7 1.5-1.7 1.5.8 1.5 1.7-.7 1.7-1.5 1.7z"/></svg>
              </BladeIcon>
            </div>
          </div>

          <LinkColumn
            title="Story"
            links={[
              { label: 'The Kamado Journey', href: '#story' },
              { label: 'Breathing Styles',   href: '#breathingstyles' },
              { label: 'Main Characters',    href: '#characters' },
              { label: 'Philosophy',         href: '#philosophy' },
            ]}
          />
          <LinkColumn
            title="World"
            links={[
              { label: 'The Hashira',     href: '#hashira' },
              { label: 'Infinity Castle', href: '#infinitycastle' },
              { label: 'Final Battle',    href: '#finalbattle' },
              { label: 'Watch Order',     href: '#timeline' },
            ]}
          />
          <LinkColumn
            title="Resources"
            links={[
              { label: 'Official Website', href: 'https://kimetsu.com' },
              { label: 'ufotable',         href: 'https://ufotable.com' },
              { label: 'Crunchyroll',      href: 'https://crunchyroll.com' },
              { label: 'Manga (VIZ)',      href: 'https://viz.com' },
            ]}
          />
        </div>

        <div style={{
          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
          flexWrap: 'wrap', gap: '1rem', padding: 'clamp(1.5rem, 3vh, 2.2rem) 0',
        }}>
          <p style={{
            fontFamily: 'var(--font-mono)', fontSize: '0.6rem',
            letterSpacing: '0.15em', color: 'var(--fog)',
          }}>
            鬼滅の刃 © Koyoharu Gotouge / Shueisha, Aniplex, ufotable — Fan Tribute Project
          </p>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
            <span style={{
              fontFamily: 'var(--font-mono)', fontSize: '0.6rem',
              letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--fog)',
            }}>
              Total Concentration
            </span>
            <span style={{
              width: '6px', height: '6px', borderRadius: '50%',
              background: 'var(--crimson)', boxShadow: '0 0 8px var(--glow-crimson)',
              animation: 'pulse-glow 2s ease-in-out infinite',
            }}/>
            <span style={{
              fontFamily: 'var(--font-mono)', fontSize: '0.6rem',
              letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--crimson)',
            }}>
              Breath Style: Active
            </span>
          </div>
        </div>
      </motion.div>

      <div style={{
        height: '2px',
        background: 'linear-gradient(90deg, transparent, var(--crimson), var(--gold), var(--crimson), transparent)',
        opacity: 0.5,
      }}/>

      <style>{`
        a:hover .blade-glint { left: 120% !important; }
      `}</style>
    </footer>
  )
}