"use client";
import { useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
const rooms = [
  ["living", "Sunlit living room with recessed lighting"],
  ["lounge", "Lounge with a neutral sofa and abstract art"],
  ["grand-living", "Open living area with tall windows"],
  ["dining", "Dining area with a marble table"],
];
export function HomeGallery({ children }: { children: React.ReactNode }) {
  const [active, setActive] = useState(0);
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
        <img
          key={name}
          className="scene"
          data-active={active === i}
          aria-hidden={active !== i}
          src={"/img/" + name + ".jpg"}
          alt={alt}
          fetchPriority={i === 0 ? "high" : "low"}
        />
      ))}
      <div className="wrap showcase-content">
        {children}
        <div className="gallery-controls">
          <button aria-label="Previous interior" onClick={() => move(-1)}>
            <ArrowLeft size={19} />
          </button>
          <button aria-label="Next interior" onClick={() => move(1)}>
            <ArrowRight size={19} />
          </button>
          <span aria-live="polite">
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
