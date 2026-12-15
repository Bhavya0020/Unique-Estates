"use client";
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
            entry.target.classList.add("in");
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
