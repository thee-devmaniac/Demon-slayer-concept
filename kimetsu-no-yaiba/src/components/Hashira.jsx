import { useRef, useState, useEffect } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { assets } from "../assets/assets";

const HASHIRA = [
  {
    id: "giyu",
    name: "Giyu Tomioka",
    jp: "冨岡義勇",
    title: "Water Hashira",
    titleJp: "水柱",
    breathing: "Water Breathing",
    blade: "Blue Nichirin",
    quote: "There are people who will not be understood no matter what.",
    color: "#4A9FBF",
    glow: "rgba(74,159,191,0.5)",
    kanji: "水",
    image: assets.GiyuPortrait,
  },
  {
    id: "shinobu",
    name: "Shinobu Kocho",
    jp: "胡蝶しのぶ",
    title: "Insect Hashira",
    titleJp: "蟲柱",
    breathing: "Insect Breathing",
    blade: "Wisteria-Laced",
    quote: "Ara ara. Shall I poison you with a smile?",
    color: "#9B7FD4",
    glow: "rgba(155,127,212,0.5)",
    kanji: "蟲",
    image: assets.ShinobuPortrait,
  },
  {
    id: "rengoku",
    name: "Kyojuro Rengoku",
    jp: "煉獄杏寿郎",
    title: "Flame Hashira",
    titleJp: "炎柱",
    breathing: "Flame Breathing",
    blade: "Amber Nichirin",
    quote: "Set your heart ablaze.",
    color: "#D4A017",
    glow: "rgba(212,160,23,0.55)",
    kanji: "炎",
    image: assets.RengokuPortrait,
  },
  {
    id: "tengen",
    name: "Tengen Uzui",
    jp: "宇髄天元",
    title: "Sound Hashira",
    titleJp: "音柱",
    breathing: "Sound Breathing",
    blade: "Twin Cleavers",
    quote: "Flamboyant victory or flamboyant death — both are art.",
    color: "#C0A060",
    glow: "rgba(192,160,96,0.5)",
    kanji: "音",
    image: assets.TanjiroPortrait,
  },
  {
    id: "mitsuri",
    name: "Mitsuri Kanroji",
    jp: "甘露寺蜜璃",
    title: "Love Hashira",
    titleJp: "恋柱",
    breathing: "Love Breathing",
    blade: "Whip Nichirin",
    quote: "I love deeply. That is my strength.",
    color: "#E87070",
    glow: "rgba(232,112,112,0.5)",
    kanji: "恋",
    image: assets.ShinobuPortrait,
  },
  {
    id: "muichiro",
    name: "Muichiro Tokito",
    jp: "時透無一郎",
    title: "Mist Hashira",
    titleJp: "霞柱",
    breathing: "Mist Breathing",
    blade: "Pale Nichirin",
    quote: "A single mind, perfectly emptied.",
    color: "#B0C4D8",
    glow: "rgba(176,196,216,0.4)",
    kanji: "霞",
    image: assets.GiyuPortrait,
  },
  {
    id: "gyomei",
    name: "Gyomei Himejima",
    jp: "悲鳴嶼行冥",
    title: "Stone Hashira",
    titleJp: "岩柱",
    breathing: "Stone Breathing",
    blade: "Axe & Flail Chain",
    quote: "Even stone weeps, in its own way.",
    color: "#8A8070",
    glow: "rgba(138,128,112,0.5)",
    kanji: "岩",
    image: assets.RengokuPortrait,
  },
  {
    id: "sanemi",
    name: "Sanemi Shinazugawa",
    jp: "不死川実弥",
    title: "Wind Hashira",
    titleJp: "風柱",
    breathing: "Wind Breathing",
    blade: "Scarred Nichirin",
    quote: "Survive. That's the only order that matters.",
    color: "#7AAF7A",
    glow: "rgba(122,175,122,0.5)",
    kanji: "風",
    image: assets.TanjiroPortrait,
  },
  {
    id: "obanai",
    name: "Obanai Iguro",
    jp: "伊黒小芭内",
    title: "Serpent Hashira",
    titleJp: "蛇柱",
    breathing: "Serpent Breathing",
    blade: "Twisted Nichirin",
    quote: "Twisted blade, unbending loyalty.",
    color: "#A070A0",
    glow: "rgba(160,112,160,0.5)",
    kanji: "蛇",
    image: assets.GiyuPortrait,
  },
];

function ShowcaseSlide({ hashira }) {
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={hashira.id}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        style={{ position: "absolute", inset: 0 }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage: `url(${hashira.image})`,
            backgroundSize: "cover",
            backgroundPosition: "center 20%",
            filter: "saturate(0.85)",
          }}
        />

        <div
          style={{
            position: "absolute",
            inset: 0,
            background: `linear-gradient(135deg, ${hashira.color}33 0%, transparent 50%)`,
            mixBlendMode: "overlay",
          }}
        />

        <div
          style={{
            position: "absolute",
            inset: 0,
            background: `linear-gradient(to top, var(--ink) 0%, rgba(10,10,15,0.5) 35%, transparent 65%),
                       linear-gradient(to right, rgba(10,10,15,0.85) 0%, transparent 55%)`,
          }}
        />

        <div
          aria-hidden="true"
          style={{
            position: "absolute",
            top: "50%",
            right: "clamp(1rem, 4vw, 4rem)",
            transform: "translateY(-50%)",
            fontFamily: "var(--font-display)",
            fontSize: "clamp(10rem, 28vw, 22rem)",
            color: hashira.color,
            opacity: 0.1,
            lineHeight: 1,
            userSelect: "none",
            pointerEvents: "none",
          }}
        >
          {hashira.kanji}
        </div>

        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: "3px",
            background: `linear-gradient(90deg, ${hashira.color}, transparent)`,
            boxShadow: `0 0 20px ${hashira.glow}`,
          }}
        />
      </motion.div>
    </AnimatePresence>
  );
}

function ThumbRail({ list, activeIndex, onSelect }) {
  const railRef = useRef(null);

  useEffect(() => {
    const rail = railRef.current;
    const active = rail?.children[activeIndex];
    if (active && rail) {
      const offset =
        active.offsetLeft - rail.offsetWidth / 2 + active.offsetWidth / 2;
      rail.scrollTo({ left: offset, behavior: "smooth" });
    }
  }, [activeIndex]);

  return (
    <div
      ref={railRef}
      style={{
        display: "flex",
        gap: "0.6rem",
        overflowX: "auto",
        scrollbarWidth: "none",
        padding: "0.4rem 0.2rem",
      }}
    >
      <style>{`.thumb-rail::-webkit-scrollbar { display: none; }`}</style>
      {list.map((h, i) => {
        const isActive = i === activeIndex;
        return (
          <button
            key={h.id}
            onClick={() => onSelect(i)}
            data-cursor
            aria-label={`${h.name} — ${h.title}`}
            style={{
              flexShrink: 0,
              width: isActive ? "90px" : "64px",
              height: isActive ? "90px" : "64px",
              borderRadius: "4px",
              border: `2px solid ${isActive ? h.color : "rgba(61,59,90,0.5)"}`,
              backgroundImage: `url(${h.image})`,
              backgroundSize: "cover",
              backgroundPosition: "center top",
              cursor: "none",
              position: "relative",
              overflow: "hidden",
              transition:
                "width 0.35s ease, height 0.35s ease, border-color 0.3s ease, box-shadow 0.3s ease",
              boxShadow: isActive ? `0 0 24px ${h.glow}` : "none",
              filter: isActive
                ? "saturate(1.1)"
                : "saturate(0.5) brightness(0.7)",
            }}
          >
            <div
              style={{
                position: "absolute",
                inset: 0,
                background: isActive
                  ? `linear-gradient(to top, ${h.color}55, transparent 60%)`
                  : "linear-gradient(to top, rgba(10,10,15,0.6), transparent 60%)",
              }}
            />
            <div
              style={{
                position: "absolute",
                bottom: "4px",
                right: "6px",
                fontFamily: "var(--font-display)",
                fontSize: isActive ? "1.1rem" : "0.85rem",
                color: h.color,
                opacity: isActive ? 1 : 0.6,
                textShadow: isActive ? `0 0 10px ${h.glow}` : "none",
                transition: "font-size 0.3s, opacity 0.3s",
              }}
            >
              {h.kanji}
            </div>
          </button>
        );
      })}
    </div>
  );
}

export default function Hashira() {
  const [activeIndex, setActiveIndex] = useState(0);
  const headRef = useRef(null);
  const inView = useInView(headRef, { once: true, amount: 0.4 });
  const active = HASHIRA[activeIndex];

  const timerRef = useRef(null);
  useEffect(() => {
    timerRef.current = setInterval(() => {
      setActiveIndex((i) => (i + 1) % HASHIRA.length);
    }, 6000);
    return () => clearInterval(timerRef.current);
  }, []);

  const handleSelect = (i) => {
    clearInterval(timerRef.current);
    setActiveIndex(i);
    timerRef.current = setInterval(() => {
      setActiveIndex((j) => (j + 1) % HASHIRA.length);
    }, 6000);
  };

  const goPrev = () =>
    handleSelect((activeIndex - 1 + HASHIRA.length) % HASHIRA.length);
  const goNext = () => handleSelect((activeIndex + 1) % HASHIRA.length);

  return (
    <section
      id="hashira"
      style={{
        position: "relative",
        padding: "clamp(5rem, 10vw, 9rem) clamp(1.5rem, 5vw, 4rem)",
        background: "var(--ink2)",
        overflow: "hidden",
      }}
    >
      <motion.div
        ref={headRef}
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        style={{ textAlign: "center", marginBottom: "clamp(3rem, 6vh, 5rem)" }}
      >
        <div
          className="eyebrow"
          style={{ justifyContent: "center", marginBottom: "1rem" }}
        >
          Nine Pillars of Humanity
        </div>
        <h2
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "clamp(2rem, 5vw, 3.5rem)",
            color: "var(--parchment)",
            letterSpacing: "0.06em",
            marginBottom: "0.4em",
          }}
        >
          柱
        </h2>
        <p
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: "0.72rem",
            letterSpacing: "0.3em",
            textTransform: "uppercase",
            color: "var(--fog)",
          }}
        >
          The Hashira — Elite Demon Slayers
        </p>
      </motion.div>

      <div
        style={{ maxWidth: "1100px", margin: "0 auto", position: "relative" }}
      >
        <div
          style={{
            position: "relative",
            width: "100%",
            aspectRatio: "16/9",
            maxHeight: "560px",
            borderRadius: "4px",
            overflow: "hidden",
            border: `1px solid ${active.color}33`,
            boxShadow: `0 0 60px ${active.glow}`,
            transition: "border-color 0.5s ease, box-shadow 0.5s ease",
          }}
        >
          <ShowcaseSlide hashira={active} />

          <AnimatePresence mode="wait">
            <motion.div
              key={active.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{
                duration: 0.5,
                delay: 0.1,
                ease: [0.16, 1, 0.3, 1],
              }}
              style={{
                position: "absolute",
                bottom: 0,
                left: 0,
                padding: "clamp(1.5rem, 4vw, 3.5rem)",
                maxWidth: "560px",
                zIndex: 2,
              }}
            >
              <div
                className="eyebrow"
                style={{ marginBottom: "0.8rem", color: active.color }}
              >
                {active.titleJp} · {active.title}
              </div>

              <h3
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "clamp(1.8rem, 4.5vw, 3rem)",
                  color: "var(--parchment)",
                  letterSpacing: "0.04em",
                  lineHeight: 1.1,
                  marginBottom: "0.2rem",
                }}
              >
                {active.name}
              </h3>

              <div
                style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "clamp(0.9rem, 1.8vw, 1.1rem)",
                  color: active.color,
                  letterSpacing: "0.2em",
                  opacity: 0.75,
                  marginBottom: "1.2rem",
                }}
              >
                {active.jp}
              </div>

              <p
                style={{
                  fontFamily: "var(--font-body)",
                  fontSize: "clamp(0.95rem, 1.6vw, 1.1rem)",
                  fontStyle: "italic",
                  color: "var(--parchment-dim)",
                  lineHeight: 1.7,
                  borderLeft: `2px solid ${active.color}`,
                  paddingLeft: "1rem",
                  marginBottom: "1.4rem",
                }}
              >
                "{active.quote}"
              </p>

              <div style={{ display: "flex", gap: "0.8rem", flexWrap: "wrap" }}>
                <div
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: "0.6rem",
                    letterSpacing: "0.15em",
                    textTransform: "uppercase",
                    color: active.color,
                    background: `${active.color}18`,
                    border: `1px solid ${active.color}44`,
                    padding: "5px 12px",
                    borderRadius: "2px",
                  }}
                >
                  {active.breathing}
                </div>
                <div
                  style={{
                    fontFamily: "var(--font-mono)",
                    fontSize: "0.6rem",
                    letterSpacing: "0.15em",
                    textTransform: "uppercase",
                    color: "var(--parchment-dim)",
                    border: "1px solid rgba(61,59,90,0.5)",
                    padding: "5px 12px",
                    borderRadius: "2px",
                  }}
                >
                  {active.blade}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          <div
            style={{
              position: "absolute",
              top: "clamp(1rem, 3vw, 1.8rem)",
              right: "clamp(1rem, 3vw, 1.8rem)",
              zIndex: 2,
              fontFamily: "var(--font-mono)",
              fontSize: "0.7rem",
              letterSpacing: "0.2em",
              color: "var(--parchment)",
              background: "rgba(10,10,15,0.5)",
              backdropFilter: "blur(8px)",
              border: `1px solid ${active.color}44`,
              borderRadius: "2px",
              padding: "4px 10px",
            }}
          >
            <span style={{ color: active.color }}>
              {String(activeIndex + 1).padStart(2, "0")}
            </span>
            <span style={{ opacity: 0.4 }}>
              {" "}
              / {String(HASHIRA.length).padStart(2, "0")}
            </span>
          </div>

          <button
            onClick={goPrev}
            data-cursor
            aria-label="Previous Hashira"
            style={{
              position: "absolute",
              left: "clamp(0.5rem, 2vw, 1.2rem)",
              top: "50%",
              transform: "translateY(-50%)",
              zIndex: 2,
              width: "40px",
              height: "40px",
              borderRadius: "50%",
              background: "rgba(10,10,15,0.5)",
              backdropFilter: "blur(8px)",
              border: "1px solid rgba(237,229,208,0.2)",
              color: "var(--parchment)",
              cursor: "none",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              transition: "border-color 0.25s, background 0.25s",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = active.color;
              e.currentTarget.style.background = `${active.color}22`;
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = "rgba(237,229,208,0.2)";
              e.currentTarget.style.background = "rgba(10,10,15,0.5)";
            }}
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path
                d="M10 3L5 8l5 5"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
          <button
            onClick={goNext}
            data-cursor
            aria-label="Next Hashira"
            style={{
              position: "absolute",
              right: "clamp(0.5rem, 2vw, 1.2rem)",
              top: "50%",
              transform: "translateY(-50%)",
              zIndex: 2,
              width: "40px",
              height: "40px",
              borderRadius: "50%",
              background: "rgba(10,10,15,0.5)",
              backdropFilter: "blur(8px)",
              border: "1px solid rgba(237,229,208,0.2)",
              color: "var(--parchment)",
              cursor: "none",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              transition: "border-color 0.25s, background 0.25s",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = active.color;
              e.currentTarget.style.background = `${active.color}22`;
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = "rgba(237,229,208,0.2)";
              e.currentTarget.style.background = "rgba(10,10,15,0.5)";
            }}
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path
                d="M6 3l5 5-5 5"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>

          <div
            style={{
              position: "absolute",
              bottom: 0,
              left: 0,
              right: 0,
              height: "2px",
              background: "rgba(61,59,90,0.3)",
              zIndex: 2,
            }}
          >
            <motion.div
              key={activeIndex}
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 6, ease: "linear" }}
              style={{
                height: "100%",
                background: active.color,
                boxShadow: `0 0 8px ${active.glow}`,
                transformOrigin: "left center",
              }}
            />
          </div>
        </div>

        <div className="thumb-rail" style={{ marginTop: "1.2rem" }}>
          <ThumbRail
            list={HASHIRA}
            activeIndex={activeIndex}
            onSelect={handleSelect}
          />
        </div>
      </div>
    </section>
  );
}
