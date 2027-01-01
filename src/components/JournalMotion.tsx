"use client";
import { useEffect } from "react";

export default function JournalMotion() {
  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const nodes = Array.from(document.querySelectorAll<HTMLElement>(".reveal"));
    if (prefersReduced || !("IntersectionObserver" in window)) {
      nodes.forEach((n) => n.classList.add("is-visible"));
      return;
    }

    // Opt-in animation ONLY for elements currently well below the viewport.
    // Nothing above or near the fold (or jumped to via anchor hash) ever hides.
    const revealVisible = () => {
      const vh = window.innerHeight || 900;
      nodes.forEach((n) => {
        const rect = n.getBoundingClientRect();
        if (rect.top < vh * 1.1) {
          n.classList.remove("will-reveal");
          n.classList.add("is-visible");
        }
      });
    };

    const vh = window.innerHeight || 900;
    nodes.forEach((n) => {
      const rect = n.getBoundingClientRect();
      if (rect.top >= vh * 1.1) {
        n.classList.add("will-reveal");
      } else {
        n.classList.add("is-visible");
      }
    });

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.remove("will-reveal");
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.02, rootMargin: "120px 0px 120px 0px" }
    );

    nodes.forEach((n) => {
      if (n.classList.contains("will-reveal")) io.observe(n);
    });

    window.addEventListener("scroll", revealVisible, { passive: true });
    window.addEventListener("hashchange", revealVisible);
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", revealVisible);
      window.removeEventListener("hashchange", revealVisible);
    };
  }, []);
  return null;
}
