import { useRef, useEffect } from "react";
import gsap from "gsap";

const COLUMNS = [
  {
    chars: ["水", "の", "呼", "吸"],
    sub: "Water Breathing",
    accent: "var(--water)",
    speed: 55,
  },
  {
    chars: ["炎", "の", "呼", "吸"],
    sub: "Flame Breathing",
    accent: "var(--gold)",
    speed: 70,
  },
  {
    chars: ["雷", "の", "呼", "吸"],
    sub: "Thunder Breathing",
    accent: "var(--thunder)",
    speed: 48,
  },
  {
    chars: ["霞", "の", "呼", "吸"],
    sub: "Mist Breathing",
    accent: "#B0C4D8",
    speed: 64,
  },
  {
    chars: ["獣", "の", "呼", "吸"],
    sub: "Beast Breathing",
    accent: "#8B5E3C",
    speed: 58,
  },
  {
    chars: ["日", "の", "呼", "吸"],
    sub: "Sun Breathing",
    accent: "var(--gold-bright)",
    speed: 75,
  },
  {
    chars: ["鬼", "殺", "隊"],
    sub: "Demon Slayer Corps",
    accent: "var(--crimson)",
    speed: 52,
  },
  {
    chars: ["無", "限", "城"],
    sub: "Infinity Castle",
    accent: "#9B7FD4",
    speed: 66,
  },
];

function KanjiColumn({ data, index }) {
  const colRef = useRef(null);

  useEffect(() => {
    const el = colRef.current;
    if (!el) return;
    const totalHeight = el.scrollHeight / 3;

    const tween = gsap.to(el, {
      y: -totalHeight,
      duration: data.speed,
      ease: "none",
      repeat: -1,
      modifiers: {
        y: gsap.utils.unitize((y) => parseFloat(y) % totalHeight),
      },
    });

    return () => tween.kill();
  }, [data.speed]);

  const sequence = [...data.chars, ...data.chars, ...data.chars];

  return (
    <div
      style={{
        position: "relative",
        overflow: "hidden",
        height: "100%",
        flex: 1,
        borderRight:
          index < COLUMNS.length - 1 ? "1px solid rgba(61,59,90,0.2)" : "none",
      }}
    >
      <div
        ref={colRef}
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          willChange: "transform",
        }}
      >
        {sequence.map((char, i) => (
          <div
            key={i}
            style={{
              padding: "clamp(1.2rem, 3vw, 2rem) 0",
              fontFamily: "var(--font-display)",
              fontSize: "clamp(1.4rem, 3.5vw, 2.4rem)",
              color: data.accent,
              opacity: 0.18,
              lineHeight: 1,
              transition: "opacity 0.3s ease",
            }}
          >
            {char}
          </div>
        ))}
      </div>
    </div>
  );
}

function SpotlightCard() {
  const cardRef = useRef(null);
  const idxRef = useRef(0);

  useEffect(() => {
    const el = cardRef.current;
    if (!el) return;

    const tick = () => {
      idxRef.current = (idxRef.current + 1) % COLUMNS.length;
      const data = COLUMNS[idxRef.current];

      gsap.to(el, {
        opacity: 0,
        y: 8,
        duration: 0.3,
        ease: "power2.in",
        onComplete: () => {
          el.querySelector(".spot-kanji").textContent = data.chars.join("");
          el.querySelector(".spot-sub").textContent = data.sub;
          el.style.setProperty("--accent", data.accent);
          gsap.to(el, { opacity: 1, y: 0, duration: 0.4, ease: "power2.out" });
        },
      });
    };

    const interval = setInterval(tick, 2600);
    return () => clearInterval(interval);
  }, []);

  return (
    <div
      ref={cardRef}
      style={{
        "--accent": COLUMNS[0].accent,
        position: "relative",
        zIndex: 3,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: "0.4rem",
        padding: "clamp(1.2rem, 3vw, 2rem) clamp(2rem, 6vw, 4rem)",
        background: "var(--ink)",
        border: "1px solid var(--accent)",
        borderRadius: "4px",
        boxShadow: "0 0 40px var(--accent), 0 0 80px var(--accent)",
        minWidth: "clamp(220px, 30vw, 320px)",
        textAlign: "center",
      }}
    >
      <div
        className="spot-kanji"
        style={{
          fontFamily: "var(--font-display)",
          fontSize: "clamp(1.6rem, 3.5vw, 2.4rem)",
          color: "var(--accent)",
          letterSpacing: "0.15em",
          lineHeight: 1,
          textShadow: "0 0 20px var(--accent)",
        }}
      >
        {COLUMNS[0].chars.join("")}
      </div>
      <div
        className="spot-sub"
        style={{
          fontFamily: "var(--font-mono)",
          fontSize: "0.6rem",
          letterSpacing: "0.25em",
          textTransform: "uppercase",
          color: "var(--fog)",
        }}
      >
        {COLUMNS[0].sub}
      </div>
    </div>
  );
}

export default function Marquee() {
  return (
    <section
      id="marquee"
      aria-label="Demon Slayer breathing styles showcase"
      style={{
        position: "relative",
        height: "clamp(140px, 22vh, 220px)",
        overflow: "hidden",
        background: "var(--ink2)",
        borderTop: "1px solid rgba(193,18,31,0.12)",
        borderBottom: "1px solid rgba(193,18,31,0.12)",
      }}
    >
      <div
        style={{ position: "absolute", inset: 0, display: "flex", zIndex: 1 }}
      >
        {COLUMNS.map((data, i) => (
          <KanjiColumn key={i} data={data} index={i} />
        ))}
      </div>

      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(to bottom, var(--ink2) 0%, transparent 30%, transparent 70%, var(--ink2) 100%)",
          zIndex: 2,
          pointerEvents: "none",
        }}
      />

      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(90deg, var(--ink2) 0%, transparent 12%, transparent 88%, var(--ink2) 100%)",
          zIndex: 2,
          pointerEvents: "none",
        }}
      />

      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          zIndex: 3,
          pointerEvents: "none",
        }}
      >
        <SpotlightCard />
      </div>

      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: "1px",
          background:
            "linear-gradient(90deg, transparent, var(--crimson), transparent)",
          opacity: 0.4,
          zIndex: 4,
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: "1px",
          background:
            "linear-gradient(90deg, transparent, var(--crimson), transparent)",
          opacity: 0.4,
          zIndex: 4,
        }}
      />
    </section>
  );
}
