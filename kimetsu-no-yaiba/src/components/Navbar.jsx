import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const NAV_LINKS = [
  { label: 'Journey',   href: '#story'           },
  { label: 'Breathing', href: '#breathingstyles'  },
  { label: 'Corps',     href: '#characters'       },
  { label: 'Hashira',   href: '#hashira'          },
  { label: 'Castle',    href: '#infinitycastle'   },
  { label: 'Chronicle', href: '#timeline'         },
]

export default function Navbar() {
  const navRef     = useRef(null)
  const logoRef    = useRef(null)
  const linksRef   = useRef(null)
  const ctaRef     = useRef(null)
  const [scrolled, setScrolled]   = useState(false)
  const [menuOpen, setMenuOpen]   = useState(false)
  const [active,   setActive]     = useState('')

  // ── Entrance animation
  useEffect(() => {
    const tl = gsap.timeline({ delay: 0.8 })
    tl.fromTo(navRef.current,
      { yPercent: -100, opacity: 0 },
      { yPercent: 0,    opacity: 1, duration: 0.9, ease: 'power3.out' }
    )
    .fromTo(logoRef.current,
      { opacity: 0, x: -20 },
      { opacity: 1, x: 0,   duration: 0.6, ease: 'power2.out' },
      '-=0.4'
    )
    .fromTo(
      linksRef.current?.querySelectorAll('a') ?? [],
      { opacity: 0, y: -10 },
      { opacity: 1, y: 0, duration: 0.5, stagger: 0.07, ease: 'power2.out' },
      '-=0.3'
    )
    .fromTo(ctaRef.current,
      { opacity: 0, scale: 0.9 },
      { opacity: 1, scale: 1,   duration: 0.5, ease: 'back.out(1.5)' },
      '-=0.3'
    )
  }, [])

  // ── Scroll state — darken background after scrolling
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // ── Active section tracking
  useEffect(() => {
    const sections = NAV_LINKS.map(l => document.querySelector(l.href))

    const st = ScrollTrigger.create({
      start: 'top top',
      end: 'bottom bottom',
      onUpdate: () => {
        let current = ''
        sections.forEach((sec) => {
          if (!sec) return
          const rect = sec.getBoundingClientRect()
          if (rect.top <= window.innerHeight * 0.4) {
            current = '#' + sec.id
          }
        })
        setActive(current)
      },
    })

    return () => st.kill()
  }, [])

  const handleLink = (e, href) => {
    e.preventDefault()
    setMenuOpen(false)
    const target = document.querySelector(href)
    if (target) target.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <>
      <nav
        ref={navRef}
        aria-label="Main navigation"
        style={{
          position:        'fixed',
          top:             0,
          left:            0,
          right:           0,
          zIndex:          1000,
          padding:         '0 clamp(1.5rem, 4vw, 3rem)',
          height:          '72px',
          display:         'flex',
          alignItems:      'center',
          justifyContent:  'space-between',
          background:      scrolled
            ? 'rgba(10, 10, 15, 0.92)'
            : 'linear-gradient(to bottom, rgba(10,10,15,0.7) 0%, transparent 100%)',
          backdropFilter:  scrolled ? 'blur(12px)' : 'none',
          borderBottom:    scrolled ? '1px solid rgba(193,18,31,0.15)' : 'none',
          transition:      'background 0.4s ease, border-color 0.4s ease, backdrop-filter 0.4s ease',
        }}
      >
        {/* ── Logo ── */}
        <a
          ref={logoRef}
          href="#hero"
          onClick={(e) => handleLink(e, '#hero')}
          data-cursor
          aria-label="Return to top"
          style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', textDecoration: 'none' }}
        >
          {/* Corps mark — SVG kamon */}
          <svg width="32" height="32" viewBox="0 0 32 32" fill="none" aria-hidden="true">
            <circle cx="16" cy="16" r="14" stroke="#C1121F" strokeWidth="1.5" opacity="0.8"/>
            <circle cx="16" cy="16" r="9"  stroke="#C1121F" strokeWidth="1"   opacity="0.5"/>
            {/* Stylised wisteria cross */}
            <line x1="16" y1="4"  x2="16" y2="28" stroke="#C1121F" strokeWidth="1"   opacity="0.6"/>
            <line x1="4"  y1="16" x2="28" y2="16" stroke="#C1121F" strokeWidth="1"   opacity="0.6"/>
            <circle cx="16" cy="16" r="2.5" fill="#C1121F"/>
          </svg>

          <span style={{
            fontFamily:    'var(--font-display)',
            fontSize:      '0.95rem',
            fontWeight:    700,
            letterSpacing: '0.12em',
            color:         'var(--parchment)',
            lineHeight:    1,
          }}>
            鬼滅の刃
            <span style={{
              display:       'block',
              fontFamily:    'var(--font-mono)',
              fontSize:      '0.55rem',
              letterSpacing: '0.25em',
              color:         'var(--fog)',
              fontWeight:    400,
              marginTop:     '2px',
            }}>
              KIMETSU NO YAIBA
            </span>
          </span>
        </a>

        {/* ── Desktop links ── */}
        <div
          ref={linksRef}
          role="list"
          style={{
            display:    'flex',
            alignItems: 'center',
            gap:        'clamp(1.2rem, 2.5vw, 2.2rem)',
            listStyle:  'none',
          }}
        >
          {NAV_LINKS.map(({ label, href }) => {
            const isActive = active === href
            return (
              <a
                key={href}
                href={href}
                onClick={(e) => handleLink(e, href)}
                data-cursor
                role="listitem"
                style={{
                  fontFamily:    'var(--font-mono)',
                  fontSize:      '0.72rem',
                  letterSpacing: '0.18em',
                  textTransform: 'uppercase',
                  color:         isActive ? 'var(--crimson-bright)' : 'var(--parchment-dim)',
                  textDecoration: 'none',
                  position:      'relative',
                  padding:       '4px 0',
                  transition:    'color 0.25s ease',
                  display:       window.innerWidth < 900 ? 'none' : 'block',
                }}
                onMouseEnter={e => e.currentTarget.style.color = 'var(--parchment)'}
                onMouseLeave={e => e.currentTarget.style.color = isActive ? 'var(--crimson-bright)' : 'var(--parchment-dim)'}
              >
                {label}
                {/* Active underline */}
                <span style={{
                  position:        'absolute',
                  bottom:          0,
                  left:            0,
                  right:           0,
                  height:          '1px',
                  background:      'var(--crimson)',
                  transform:       isActive ? 'scaleX(1)' : 'scaleX(0)',
                  transformOrigin: 'left center',
                  transition:      'transform 0.3s ease',
                }} />
              </a>
            )
          })}
        </div>

        {/* ── CTA + Hamburger ── */}
        <div ref={ctaRef} style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <a
            href="#finalbattle"
            onClick={(e) => handleLink(e, '#finalbattle')}
            data-cursor
            style={{
              fontFamily:    'var(--font-mono)',
              fontSize:      '0.68rem',
              letterSpacing: '0.2em',
              textTransform: 'uppercase',
              color:         'var(--crimson)',
              border:        '1px solid var(--crimson-dim)',
              padding:       '0.45rem 1.1rem',
              borderRadius:  '2px',
              transition:    'background 0.25s, color 0.25s, box-shadow 0.25s',
              whiteSpace:    'nowrap',
            }}
            onMouseEnter={e => {
              e.currentTarget.style.background  = 'var(--crimson)'
              e.currentTarget.style.color       = 'var(--parchment)'
              e.currentTarget.style.boxShadow   = '0 0 20px var(--glow-crimson)'
            }}
            onMouseLeave={e => {
              e.currentTarget.style.background  = 'transparent'
              e.currentTarget.style.color       = 'var(--crimson)'
              e.currentTarget.style.boxShadow   = 'none'
            }}
          >
            Final Arc
          </a>

          {/* Hamburger — mobile */}
          <button
            onClick={() => setMenuOpen(v => !v)}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            data-cursor
            style={{
              background: 'none',
              border:     'none',
              cursor:     'none',
              padding:    '6px',
              display:    'flex',
              flexDirection: 'column',
              gap:        '5px',
            }}
          >
            {[0,1,2].map(i => (
              <span key={i} style={{
                display:         'block',
                width:           i === 1 ? '18px' : '24px',
                height:          '1.5px',
                background:      'var(--parchment)',
                transformOrigin: 'center',
                transition:      'transform 0.3s ease, opacity 0.3s ease',
                transform: menuOpen
                  ? i === 0 ? 'rotate(45deg) translate(4px, 4.5px)'
                  : i === 1 ? 'scaleX(0)'
                  : 'rotate(-45deg) translate(4px, -4.5px)'
                  : 'none',
                opacity: menuOpen && i === 1 ? 0 : 1,
              }}/>
            ))}
          </button>
        </div>
      </nav>

      {/* ── Mobile menu overlay ── */}
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Navigation menu"
        style={{
          position:   'fixed',
          inset:      0,
          zIndex:     999,
          background: 'rgba(10,10,15,0.97)',
          display:    'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap:        '2rem',
          opacity:    menuOpen ? 1 : 0,
          pointerEvents: menuOpen ? 'all' : 'none',
          transition: 'opacity 0.35s ease',
          backdropFilter: 'blur(16px)',
        }}
      >
        {/* Decorative cross */}
        <div style={{
          position:   'absolute',
          inset:      0,
          opacity:    0.04,
          background: 'repeating-linear-gradient(0deg, var(--crimson) 0px, transparent 1px, transparent 60px), repeating-linear-gradient(90deg, var(--crimson) 0px, transparent 1px, transparent 60px)',
          pointerEvents: 'none',
        }}/>

        {NAV_LINKS.map(({ label, href }, i) => (
          <a
            key={href}
            href={href}
            onClick={(e) => handleLink(e, href)}
            data-cursor
            style={{
              fontFamily:    'var(--font-display)',
              fontSize:      'clamp(1.8rem, 6vw, 3rem)',
              letterSpacing: '0.08em',
              color:         active === href ? 'var(--crimson)' : 'var(--parchment)',
              textDecoration: 'none',
              opacity:       menuOpen ? 1 : 0,
              transform:     menuOpen ? 'translateY(0)' : 'translateY(20px)',
              transition:    `opacity 0.4s ease ${i * 0.06}s, transform 0.4s ease ${i * 0.06}s, color 0.2s`,
            }}
          >
            {label}
          </a>
        ))}
      </div>
    </>
  )
}
