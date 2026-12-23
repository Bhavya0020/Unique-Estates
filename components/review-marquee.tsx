"use client";
import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Pause, Play } from "lucide-react";
import styles from "./review-marquee.module.css";

const pixelsPerSecond = 32;

export type Review = {
  contributor: string;
  excerpt?: boolean;
  author: string;
  text: string;
  rating: number;
};
export function ReviewMarquee({ reviews }: { reviews: Review[] }) {
  const rail = useRef<HTMLDivElement>(null);
  const [playing, setPlaying] = useState(false);
  const [hover, setHover] = useState(false);
  const [reduced, setReduced] = useState(true);
  useEffect(() => {
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    function sync() {
      setReduced(media.matches);
      setPlaying(!media.matches);
    }
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);
  useEffect(() => {
    const node = rail.current;
    if (!node || !playing || hover) return;
    let frame = 0,
      last = performance.now(),
      position = node.scrollLeft;
    const tick = (now: number) => {
      const span = node.children[0].getBoundingClientRect().width;
      position += (Math.min(now - last, 50) * pixelsPerSecond) / 1000;
      if (span > 0) position %= span;
      node.scrollLeft = position;
      last = now;
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [playing, hover]);
  function step(direction: number) {
    const node = rail.current;
    if (!node) return;
    setPlaying(false);
    const group = node.children[0];
    const span = group.getBoundingClientRect().width;
    const stride = span / reviews.length;
    let start = (Math.round(node.scrollLeft / stride) * stride) % span;
    if (direction < 0 && start < stride) start += span;
    node.scrollLeft = start;
    node.scrollTo({
      left: start + direction * stride,
      behavior: reduced ? "instant" : "smooth",
    });
  }
  return (
    <section
      aria-label="Customer reviews"
      aria-roledescription="carousel"
      className={styles.root}
    >
      <div className={styles.controls}>
        <button onClick={() => step(-1)} aria-label="Previous review">
          <ArrowLeft size={18} />
        </button>
        <button
          onClick={() => setPlaying((v) => !v)}
          aria-label={playing ? "Pause reviews" : "Play reviews"}
        >
          {playing ? <Pause size={16} /> : <Play size={16} />}
        </button>
        <button onClick={() => step(1)} aria-label="Next review">
          <ArrowRight size={18} />
        </button>
      </div>
      <div
        className={styles.rail}
        ref={rail}
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => setHover(false)}
        onPointerDown={() => setPlaying(false)}
        onWheel={(e) => {
          if (e.deltaX) setPlaying(false);
        }}
        onFocus={() => setPlaying(false)}
        tabIndex={0}
        aria-label="Scroll through reviews"
      >
        {[0, 1].map((copy) => (
          <div key={copy} aria-hidden={copy === 1} className={styles.group}>
            {reviews.map(({ author, text, rating, contributor, excerpt }) => (
              <figure key={contributor} className={styles.card}>
                <div
                  aria-label={rating + " out of 5 stars"}
                  className={styles.rating}
                >
                  {"★".repeat(rating)}
                </div>
                <blockquote>{text}</blockquote>
                <figcaption>
                  <span aria-hidden="true">{author[0].toUpperCase()}</span>
                  <a
                    href={`https://www.google.com/maps/contrib/${contributor}/reviews?hl=en-IN`}
                    target="_blank"
                    rel="noopener"
                    tabIndex={copy ? -1 : 0}
                  >
                    {author}
                    {excerpt && <small>Review excerpt</small>}
                  </a>
                </figcaption>
              </figure>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
