"use client";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";
export function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);
  useEffect(() => {
    const scroll = () => setSolid(window.scrollY > 30);
    scroll();
    window.addEventListener("scroll", scroll);
    return () => window.removeEventListener("scroll", scroll);
  }, []);
  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [open]);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            observer.unobserve(entry.target);
          }
        }),
      { rootMargin: "0px 0px -8% 0px" },
    );
    document.querySelectorAll(".rv").forEach((el) => observer.observe(el));
    document.documentElement.classList.add("js");
    return () => {
      observer.disconnect();
      document.documentElement.classList.remove("js");
    };
  }, [path]);
  return (
    <header
      className={["nav", solid && "solid", open && "open"]
        .filter(Boolean)
        .join(" ")}
    >
      <div className="wrap nav-in">
        <a className="brand" href="/" aria-label="Unique Estates home">
          <span className="logo"></span>
          <span>
            <b>Unique Estates</b>
            <small>Janakpuri, New Delhi</small>
          </span>
        </a>
        <nav onClick={() => setOpen(false)} className="menu" aria-label="Main">
          <a href="/" aria-current={path === "/" ? "page" : undefined}>
            Home
          </a>
          <a
            href="/about"
            aria-current={path === "/about" ? "page" : undefined}
          >
            About
          </a>
          <a
            href="/services"
            aria-current={path === "/services" ? "page" : undefined}
          >
            Services
          </a>
          <a
            href="/gallery"
            aria-current={path === "/gallery" ? "page" : undefined}
          >
            Gallery
          </a>
          <a
            href="/reviews"
            aria-current={path === "/reviews" ? "page" : undefined}
          >
            Reviews
          </a>
          <a
            href="/contact"
            aria-current={path === "/contact" ? "page" : undefined}
          >
            Contact
          </a>
          <Button asChild variant="default">
            <a href="tel:+919654137185">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                aria-hidden="true"
              >
                <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z" />
              </svg>
              96541 37185
            </a>
          </Button>
        </nav>
        <button
          className="burger"
          aria-label="Menu"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          <i></i>
          <i></i>
        </button>
      </div>
    </header>
  );
}
