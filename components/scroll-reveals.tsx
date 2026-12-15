"use client";
import { animate } from "framer-motion";
import { useEffect } from "react";
import { usePathname } from "next/navigation";

declare global {
  interface Window {
    revealFallback?: number;
  }
}

export function ScrollReveals() {
  const path = usePathname();
  useEffect(() => {
    if (!document.documentElement.classList.contains("js")) return;
    const observer = new IntersectionObserver(
      (entries) =>
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const element = entry.target as HTMLElement;
            const delay =
              parseFloat(element.style.getPropertyValue("--d")) || 0;
            animate(
              element,
              { opacity: [0, 1], y: [22, 0] },
              {
                duration: 0.75,
                delay: delay / 1000,
                ease: [0.22, 1, 0.36, 1],
                onComplete: () => {
                  element.classList.add("in");
                  element.style.removeProperty("transform");
                  element.style.removeProperty("opacity");
                },
              },
            );
            observer.unobserve(entry.target);
          }
        }),
      { rootMargin: "0px 0px -8% 0px" },
    );
    document.querySelectorAll(".rv").forEach((el) => observer.observe(el));
    clearTimeout(window.revealFallback);
    return () => observer.disconnect();
  }, [path]);
  return null;
}
