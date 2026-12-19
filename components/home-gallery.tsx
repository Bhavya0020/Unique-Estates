"use client";
import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight, Pause, Play } from "lucide-react";
const slideDuration = 3000;
const rooms = [
  ["living", "Sunlit living room with recessed lighting"],
  ["lounge", "Lounge with a neutral sofa and abstract art"],
  ["grand-living", "Open living area with tall windows"],
  ["dining", "Dining area with a marble table"],
];
export function HomeGallery({ children }: { children: React.ReactNode }) {
  const [active, setActive] = useState(0);
  const reduced = useReducedMotion();
  const [autoplay, setAutoplay] = useState(false);
  useEffect(() => {
    setAutoplay(!reduced);
  }, [reduced]);

  useEffect(() => {
    if (!autoplay) return;
    const timer = window.setTimeout(() => {
      setActive((index) => (index + 1) % rooms.length);
    }, slideDuration);
    return () => window.clearTimeout(timer);
  }, [active, autoplay]);

  const touch = useRef<[number, number] | null>(null);
  function move(delta: number) {
    setActive((i) => (i + delta + rooms.length) % rooms.length);
  }
  return (
    <section
      className="showcase"
      aria-label="Home interiors"
      aria-roledescription="carousel"
      onTouchStart={(e) => {
        const t = e.touches[0];
        touch.current = [t.clientX, t.clientY];
      }}
      onTouchEnd={(e) => {
        if (!touch.current) return;
        const t = e.changedTouches[0],
          dx = t.clientX - touch.current[0],
          dy = t.clientY - touch.current[1];
        touch.current = null;
        if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.5)
          move(dx < 0 ? 1 : -1);
      }}
    >
      {rooms.map(([name, alt], i) => (
        <motion.img
          initial={false}
          animate={{ scale: reduced || active !== i ? 1 : 1.035 }}
          transition={{
            duration: reduced || active !== i ? 0 : slideDuration / 1000,
            delay: reduced || active === i ? 0 : 1.1,
            ease: "easeOut",
          }}
          key={name}
          className="scene"
          data-active={active === i}
          aria-hidden={active !== i}
          src={"/img/" + name + ".jpg"}
          alt={alt}
          fetchPriority={i === 0 ? "high" : "low"}
        />
      ))}
      <svg
        className="hero-lines"
        aria-hidden="true"
        viewBox="0 0 400 340"
        fill="none"
        stroke="currentColor"
      >
        {Array.from({ length: 12 }, (_, i) => (
          <motion.path
            key={i}
            vectorEffect="non-scaling-stroke"
            strokeWidth={i % 4 === 0 ? 1.45 : 0.75}
            d={`M${12 + i * 14} 340 V${296 + i * 5} L${260 + i * 14} ${110 + i * 5} V0`}
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{
              duration: reduced ? 0 : 1.45,
              delay: reduced ? 0 : i * 0.045,
              ease: "easeInOut",
            }}
          />
        ))}
      </svg>
      <div className="wrap showcase-content">
        {children}
        <div className="gallery-controls">
          <motion.button
            whileTap={reduced ? undefined : { scale: 0.9 }}
            aria-label="Previous interior"
            onClick={() => move(-1)}
          >
            <ArrowLeft size={19} />
          </motion.button>
          <motion.button
            whileTap={reduced ? undefined : { scale: 0.9 }}
            aria-label="Next interior"
            onClick={() => move(1)}
          >
            <ArrowRight size={19} />
          </motion.button>
          <button
            aria-label={autoplay ? "Pause slideshow" : "Play slideshow"}
            onClick={() => setAutoplay((playing) => !playing)}
          >
            {autoplay ? <Pause size={16} /> : <Play size={16} />}
          </button>
          <span aria-live={autoplay ? "off" : "polite"}>
            <span className="slide-label">0{active + 1}</span>
            <span className="track">
              <span
                style={{ width: ((active + 1) / rooms.length) * 100 + "%" }}
              />
            </span>
            0{rooms.length}
          </span>
        </div>
      </div>
    </section>
  );
}
