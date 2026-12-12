"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export function MobileMenu({ links, waUrl }: { links: { label: string; href: string }[]; waUrl: string }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open]);

  return (
    <div className="hm-burger-wrap">
      <button
        type="button"
        className="hm-burger"
        aria-expanded={open}
        aria-controls="hm-mmenu"
        aria-label={open ? "Tutup menu" : "Buka menu"}
        onClick={() => setOpen((v) => !v)}
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          {open ? (
            <path d="M5 5l14 14M19 5L5 19" stroke="currentColor" strokeWidth="1.5" />
          ) : (
            <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="1.5" />
          )}
        </svg>
      </button>
      {open && (
        <nav id="hm-mmenu" className="hm-mmenu" data-lenis-prevent aria-label="Menu">
          {links.map((l) => (
            <Link key={l.label} href={l.href} onClick={() => setOpen(false)}>
              {l.label}
            </Link>
          ))}
          <a className="hm-btn hm-btn-light" href={waUrl} target="_blank" rel="noopener noreferrer">
            Chat WhatsApp
          </a>
        </nav>
      )}
    </div>
  );
}
