"use client";

import { useState } from "react";

export function MenuTabs({ menus }: { menus: { id: string; harga?: string; cols: string[][] }[] }) {
  const [active, setActive] = useState(menus[0].id);
  const current = menus.find((m) => m.id === active) ?? menus[0];
  return (
    <div className="hm-menu">
      <div className="hm-tabs" role="tablist" aria-label="Pilihan menu prasmanan">
        {menus.map((m) => (
          <button
            key={m.id}
            role="tab"
            type="button"
            aria-selected={m.id === active}
            className={`hm-tab${m.id === active ? " is-on" : ""}`}
            onClick={() => setActive(m.id)}
          >
            Menu {m.id}
          </button>
        ))}
      </div>
      {current.harga && (
        <p className="hm-menu-harga">
          <span>{current.harga.replace(" / porsi", "")}</span> / porsi
        </p>
      )}
      <div className="hm-menu-cols" role="tabpanel">
        {current.cols.map((col, i) => (
          <ul key={i}>
            {col.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}

export function Faq({ items }: { items: { q: string; a: string }[] }) {
  const [open, setOpen] = useState(-1);
  return (
    <div className="hm-faq">
      {items.map((it, i) => {
        const isOpen = open === i;
        return (
          <div key={it.q} className={`hm-faq-row${isOpen ? " is-open" : ""}`}>
            <button
              type="button"
              className="hm-faq-q"
              aria-expanded={isOpen}
              aria-controls={`faq-${i}`}
              onClick={() => setOpen(isOpen ? -1 : i)}
            >
              <span>{it.q}</span>
              <span className={`hm-faq-ico${isOpen ? " is-open" : ""}`} aria-hidden="true" />
            </button>
            <div className="hm-faq-body" id={`faq-${i}`} role="region" aria-hidden={!isOpen}>
              <p className="hm-faq-a">
                <span>{it.a}</span>
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
