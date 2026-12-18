"use client";

import Lenis from "lenis";
import { useEffect } from "react";

// Smooth scroll untuk halaman website (tidak aktif jika pengguna memilih reduced motion).
export function SmoothScroll() {
  useEffect(() => {
    // Penanda untuk header: solid setelah halaman di-scroll.
    const onScroll = () => document.documentElement.classList.toggle("hm-scrolled", window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({ lerp: 0.1, wheelMultiplier: 1, anchors: true });
    let raf = requestAnimationFrame(function tick(t) {
      lenis.raf(t);
      raf = requestAnimationFrame(tick);
    });
    return () => {
      cancelAnimationFrame(raf);
      lenis.destroy();
    };
  }, []);
  return null;
}
